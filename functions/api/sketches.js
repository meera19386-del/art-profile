// Cloudflare Pages Functions API for sketch metadata (D1) + images (KV).
// Routes:
//   GET  /api/sketches  -> list sketch metadata from D1
//   POST /api/sketches  -> multipart/form-data (image file) stores the image in KV
//                          and metadata in D1; or JSON with { driveUrl } saves a
//                          Google Drive link's metadata in D1.

const JSON_HEADERS = { "content-type": "application/json; charset=utf-8" };

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
}

function safeEqual(a, b) {
  const enc = new TextEncoder();
  const ab = enc.encode(String(a));
  const bb = enc.encode(String(b));
  if (ab.length !== bb.length) return false;
  let diff = 0;
  for (let i = 0; i < ab.length; i++) diff |= ab[i] ^ bb[i];
  return diff === 0;
}

function parseDriveId(input) {
  if (!input) return null;
  const s = String(input).trim();
  if (/^[A-Za-z0-9_-]{20,}$/.test(s)) return s;
  const patterns = [
    /\/file\/d\/([A-Za-z0-9_-]{10,})/,
    /[?&]id=([A-Za-z0-9_-]{10,})/,
    /\/d\/([A-Za-z0-9_-]{10,})/,
  ];
  for (const re of patterns) {
    const m = s.match(re);
    if (m) return m[1];
  }
  return null;
}

function rowToSketch(row) {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    category: row.category,
    medium: row.medium,
    tags: row.tags,
    date: row.date,
    imageKey: row.image_key || null,
    driveFileId: row.drive_file_id || null,
    emoji: row.emoji || "🎨",
    featured: row.featured || "",
    likes: row.likes ?? 0,
    sizeClass: row.size_class || "",
    createdAt: row.created_at,
  };
}

function normalizeTags(tags) {
  if (Array.isArray(tags)) {
    return tags
      .map((t) => String(t).trim())
      .filter(Boolean)
      .join(",")
      .slice(0, 300);
  }
  return String(tags || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean)
    .join(",")
    .slice(0, 300);
}

const EXT_BY_TYPE = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/svg+xml": "svg",
};

async function storeInKV(env, file, title) {
  if (!env.IMAGES) {
    const err = new Error(
      "Image storage is not configured on the server. Bind the IMAGES KV namespace to the Pages project."
    );
    err.status = 503;
    throw err;
  }
  const type = file.type || "application/octet-stream";
  let ext = EXT_BY_TYPE[type];
  if (!ext) {
    const name = file.name || "";
    const m = name.match(/\.([A-Za-z0-9]{1,8})$/);
    ext = m ? m[1].toLowerCase() : "bin";
  }
  const key = `sketches/${crypto.randomUUID()}.${ext}`;
  await env.IMAGES.put(key, await file.arrayBuffer(), {
    metadata: {
      contentType: type,
      title: (title || "").slice(0, 120),
    },
  });
  return key;
}

export async function onRequestGet({ env }) {
  if (!env.DB) return json({ error: "D1 database is not bound" }, 500);
  try {
    const { results } = await env.DB.prepare(
      "SELECT id, title, description, category, medium, tags, date, image_key, drive_file_id, emoji, featured, likes, size_class, created_at FROM sketches ORDER BY id DESC"
    ).all();
    return json({ sketches: (results || []).map(rowToSketch) });
  } catch (e) {
    return json({ error: "Could not load sketches: " + e.message }, 500);
  }
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ error: "D1 database is not bound" }, 500);

  // Uploads are owner-only: require the secret key in the x-upload-key header
  const providedKey = request.headers.get("x-upload-key") || "";
  if (!env.UPLOAD_KEY) {
    return json(
      { error: "Upload access is not configured on the server (set the UPLOAD_KEY secret)." },
      503
    );
  }
  if (!safeEqual(providedKey, env.UPLOAD_KEY)) {
    return json({ error: "Unauthorized — owner login is required to upload." }, 401);
  }

  try {
    const contentType = request.headers.get("content-type") || "";
    let fields = {};
    let driveFileId = null;
    let imageKey = null;

    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      const file = form.get("file");
      for (const key of [
        "title",
        "description",
        "desc",
        "category",
        "cat",
        "medium",
        "date",
        "tags",
        "emoji",
        "featured",
      ]) {
        const v = form.get(key);
        if (v != null) fields[key] = String(v);
      }
      if (!file || typeof file === "string") {
        return json({ error: "No image file received" }, 400);
      }
      if (file.size > 25 * 1024 * 1024) {
        return json({ error: "Image is too large (max 25 MB)" }, 400);
      }
      const allowed = [
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/gif",
        "image/svg+xml",
      ];
      if (file.type && !allowed.includes(file.type)) {
        return json({ error: "Only JPG, PNG, WEBP, GIF or SVG images are allowed" }, 400);
      }
      imageKey = await storeInKV(env, file, fields.title);
    } else {
      const body = await request.json().catch(() => null);
      if (!body || typeof body !== "object") {
        return json({ error: "Invalid request body" }, 400);
      }
      fields = body;
      const link =
        body.driveUrl || body.driveLink || body.driveFileId || body.drive_file_id || "";
      driveFileId = parseDriveId(link);
      if (!driveFileId) {
        return json(
          {
            error:
              "Please provide a valid Google Drive link (or upload an image file). Make sure it is shared as “Anyone with the link”.",
          },
          400
        );
      }
    }

    const title = String(fields.title || "").trim().slice(0, 120);
    const category = String(fields.category || fields.cat || "other")
      .trim()
      .toLowerCase()
      .slice(0, 40) || "other";
    const description = String(fields.description ?? fields.desc ?? "")
      .trim()
      .slice(0, 1000);
    const medium = String(fields.medium || "").trim().slice(0, 60);
    const date = String(fields.date || new Date().toISOString().slice(0, 10))
      .trim()
      .slice(0, 40);
    const tags = normalizeTags(fields.tags);
    const emoji = String(fields.emoji || "🎨").slice(0, 8);
    const featured = String(fields.featured || "").slice(0, 40);

    if (!title) {
      if (imageKey && env.IMAGES) await env.IMAGES.delete(imageKey).catch(() => {});
      return json({ error: "Title is required" }, 400);
    }

    let inserted;
    try {
      inserted = await env.DB.prepare(
        "INSERT INTO sketches (title, description, category, medium, tags, date, image_key, drive_file_id, emoji, featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
      )
        .bind(
          title,
          description,
          category,
          medium,
          tags,
          date,
          imageKey,
          driveFileId,
          emoji,
          featured
        )
        .run();
    } catch (dbErr) {
      if (imageKey && env.IMAGES) await env.IMAGES.delete(imageKey).catch(() => {});
      throw dbErr;
    }

    const id = inserted.meta?.last_row_id;
    const row = await env.DB.prepare(
      "SELECT id, title, description, category, medium, tags, date, image_key, drive_file_id, emoji, featured, likes, size_class, created_at FROM sketches WHERE id = ?"
    )
      .bind(id)
      .first();

    return json({ sketch: rowToSketch(row) }, 201);
  } catch (e) {
    console.error("POST /api/sketches failed:", e);
    return json({ error: e.message || "Server error" }, e.status || 500);
  }
}
