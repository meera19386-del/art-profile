// Cloudflare Pages Functions API for sketch metadata (D1) + Google Drive images.
// Routes:
//   GET  /api/sketches  -> list sketch metadata from D1
//   POST /api/sketches  -> multipart/form-data (image file) uploads to Google Drive,
//                          or JSON with { driveUrl | driveFileId } saves a Drive link.

const JSON_HEADERS = { "content-type": "application/json; charset=utf-8" };

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
}

function b64url(bytes) {
  let str = "";
  for (const b of bytes) str += String.fromCharCode(b);
  return btoa(str).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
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

// ── Google Drive auth ──
// Preferred: OAuth refresh token (acts as the Drive owner, uses their storage).
// Fallback: service account JWT (needs a Workspace shared drive, personal Gmail has no quota).
async function getGoogleAccessToken(env) {
  if (env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET && env.GOOGLE_REFRESH_TOKEN) {
    const res = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: env.GOOGLE_CLIENT_ID,
        client_secret: env.GOOGLE_CLIENT_SECRET,
        refresh_token: env.GOOGLE_REFRESH_TOKEN,
        grant_type: "refresh_token",
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.access_token) {
      const err = new Error(
        "Google OAuth failed: " +
          (data.error_description || data.error || res.statusText)
      );
      err.status = 502;
      throw err;
    }
    return data.access_token;
  }

  const email = env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const rawKey = env.GOOGLE_PRIVATE_KEY;
  if (!email || !rawKey) {
    const err = new Error(
      "Google Drive uploads are not configured on the server. Add the GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET and GOOGLE_REFRESH_TOKEN secrets (see README), or paste a Google Drive share link instead."
    );
    err.status = 503;
    throw err;
  }
  const key = rawKey.replace(/\\n/g, "\n");
  const now = Math.floor(Date.now() / 1000);
  const enc = (obj) => b64url(new TextEncoder().encode(JSON.stringify(obj)));
  const unsigned =
    enc({ alg: "RS256", typ: "JWT" }) +
    "." +
    enc({
      iss: email,
      scope: "https://www.googleapis.com/auth/drive",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    });

  const pem = key
    .replace(/-----BEGIN PRIVATE KEY-----/, "")
    .replace(/-----END PRIVATE KEY-----/, "")
    .replace(/\s+/g, "");
  const der = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const cryptoKey = await crypto.subtle.importKey(
    "pkcs8",
    der,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    cryptoKey,
    new TextEncoder().encode(unsigned)
  );
  const jwt = unsigned + "." + b64url(new Uint8Array(sig));

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) {
    const err = new Error(
      "Google authentication failed: " +
        (data.error_description || data.error || res.statusText)
    );
    err.status = 502;
    throw err;
  }
  return data.access_token;
}

async function uploadToDrive(env, file, title) {
  const token = await getGoogleAccessToken(env);
  const boundary = "----yositha" + crypto.randomUUID().replace(/-/g, "");
  const meta = {
    name: (title || file.name || "sketch").replace(/[\\/:*?"<>|]/g, "_"),
  };
  if (env.GOOGLE_DRIVE_FOLDER_ID) meta.parents = [env.GOOGLE_DRIVE_FOLDER_ID];

  const enc = new TextEncoder();
  const head = enc.encode(
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(meta)}\r\n--${boundary}\r\nContent-Type: ${file.type || "application/octet-stream"}\r\n\r\n`
  );
  const body = new Uint8Array(await file.arrayBuffer());
  const tail = enc.encode(`\r\n--${boundary}--`);
  const payload = new Uint8Array(head.length + body.length + tail.length);
  payload.set(head, 0);
  payload.set(body, head.length);
  payload.set(tail, head.length + body.length);

  const uploadRes = await fetch(
    "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&supportsAllDrives=true&fields=id,name",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "content-type": `multipart/related; boundary=${boundary}`,
      },
      body: payload,
    }
  );
  const uploaded = await uploadRes.json().catch(() => ({}));
  if (!uploadRes.ok || !uploaded.id) {
    const err = new Error(
      "Google Drive upload failed: " +
        (uploaded.error?.message || uploadRes.statusText)
    );
    err.status = 502;
    throw err;
  }

  // Make the image readable by anyone with the link so the site can display it
  try {
    await fetch(
      `https://www.googleapis.com/drive/v3/files/${uploaded.id}/permissions?supportsAllDrives=true`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "content-type": "application/json",
        },
        body: JSON.stringify({ role: "reader", type: "anyone" }),
      }
    );
  } catch (e) {
    // Non-fatal: image may still load if the Drive/folder is already public
    console.warn("Could not make Drive file public:", e);
  }

  return uploaded.id;
}

export async function onRequestGet({ env }) {
  if (!env.DB) return json({ error: "D1 database is not bound" }, 500);
  try {
    const { results } = await env.DB.prepare(
      "SELECT id, title, description, category, medium, tags, date, drive_file_id, emoji, featured, likes, size_class, created_at FROM sketches ORDER BY id DESC"
    ).all();
    return json({ sketches: (results || []).map(rowToSketch) });
  } catch (e) {
    return json({ error: "Could not load sketches: " + e.message }, 500);
  }
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ error: "D1 database is not bound" }, 500);

  try {
    const contentType = request.headers.get("content-type") || "";
    let fields = {};
    let driveFileId = null;
    let file = null;

    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      file = form.get("file");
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
      driveFileId = await uploadToDrive(env, file, fields.title);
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
    const description = String(
      fields.description ?? fields.desc ?? ""
    )
      .trim()
      .slice(0, 1000);
    const medium = String(fields.medium || "").trim().slice(0, 60);
    const date = String(fields.date || new Date().toISOString().slice(0, 10))
      .trim()
      .slice(0, 40);
    const tags = normalizeTags(fields.tags);
    const emoji = String(fields.emoji || "🎨").slice(0, 8);
    const featured = String(fields.featured || "").slice(0, 40);

    if (!title) return json({ error: "Title is required" }, 400);

    const inserted = await env.DB.prepare(
      "INSERT INTO sketches (title, description, category, medium, tags, date, drive_file_id, emoji, featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
    )
      .bind(
        title,
        description,
        category,
        medium,
        tags,
        date,
        driveFileId,
        emoji,
        featured
      )
      .run();

    const id = inserted.meta?.last_row_id;
    const row = await env.DB.prepare(
      "SELECT id, title, description, category, medium, tags, date, drive_file_id, emoji, featured, likes, size_class, created_at FROM sketches WHERE id = ?"
    )
      .bind(id)
      .first();

    return json({ sketch: rowToSketch(row) }, 201);
  } catch (e) {
    console.error("POST /api/sketches failed:", e);
    return json({ error: e.message || "Server error" }, e.status || 500);
  }
}
