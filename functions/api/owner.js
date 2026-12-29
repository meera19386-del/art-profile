// Verifies the owner upload key. POST with header x-upload-key.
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

export async function onRequestPost({ request, env }) {
  if (!env.UPLOAD_KEY) {
    return json({ ok: false, error: "Upload key is not configured" }, 503);
  }
  const provided = request.headers.get("x-upload-key") || "";
  if (!safeEqual(provided, env.UPLOAD_KEY)) {
    return json({ ok: false, error: "Unauthorized" }, 401);
  }
  return json({ ok: true });
}
