// Serves sketch images stored in Cloudflare KV (binding IMAGES).
// URL: /api/images/<object key>   e.g. /api/images/sketches/abc123.jpg
const TYPES = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  svg: "image/svg+xml",
};

export async function onRequestGet({ params, env }) {
  if (!env.IMAGES) {
    return new Response("KV namespace is not bound", { status: 500 });
  }
  const rawKey = Array.isArray(params.key) ? params.key.join("/") : params.key;
  if (!rawKey) return new Response("Not found", { status: 404 });
  const key = decodeURIComponent(rawKey);

  const { value, metadata } = await env.IMAGES.getWithMetadata(key, {
    type: "arrayBuffer",
  });
  if (!value) return new Response("Image not found", { status: 404 });

  const ext = (key.split(".").pop() || "").toLowerCase();
  const headers = new Headers();
  headers.set(
    "content-type",
    (metadata && metadata.contentType) || TYPES[ext] || "application/octet-stream"
  );
  headers.set("cache-control", "public, max-age=604800, immutable");
  return new Response(value, { headers });
}
