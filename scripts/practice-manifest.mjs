// Lists every image in sketches/practice/ into sketches/practice/manifest.json
// so the (static) page can show whatever photos are in that folder.
import { readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dir = resolve(root, "sketches", "practice");
const IMG = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif", ".svg"]);

const prettify = (file) => {
  const t = file.slice(0, file.length - extname(file).length)
    .replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
  return t.charAt(0).toUpperCase() + t.slice(1).toLowerCase();
};

const items = readdirSync(dir)
  .filter((f) => !f.startsWith(".") && IMG.has(extname(f).toLowerCase()))
  .map((f) => ({ file: f, mtime: statSync(resolve(dir, f)).mtime }))
  .sort((a, b) => b.mtime - a.mtime)
  .map(({ file, mtime }) => ({
    file,
    title: prettify(file),
    date: mtime.toISOString().slice(0, 10),
  }));

writeFileSync(resolve(dir, "manifest.json"), JSON.stringify(items, null, 2) + "\n");
console.log(`Practice manifest: ${items.length} image(s)`);
