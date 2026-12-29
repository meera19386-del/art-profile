// Serves sketch images stored in the Cloudflare R2 bucket (binding IMAGES).
// URL: /api/images/<object key>   e.g. /api/images/sketches/abc123.jpg
export async function onRequestGet({ params, env }) {
  if (!env.IMAGES) {
    return new Response("R2 bucket is not bound", { status: 500 });
  }
  const key = Array.isArray(params.key) ? params.key.join("/") : params.key;
  if (!key) return new Response("Not found", { status: 404 });

  const object = await env.IMAGES.get(decodeURIComponent(key));
  if (!object) return new Response("Image not found", { status: 404 });

  const headers = new Headers();
  object.writeHttpMetadata(headers);
  if (!headers.get("content-type")) headers.set("content-type", "application/octet-stream");
  headers.set("etag", object.httpEtag);
  headers.set("cache-control", "public, max-age=604800, immutable");
  return new Response(object.body, { headers });
}
