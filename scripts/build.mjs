// Copies the static site files into dist/ for Cloudflare Pages deployment.
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");

// Refresh the list of practice sketches before copying
execFileSync(process.execPath, [resolve(root, "scripts", "practice-manifest.mjs")], { stdio: "inherit" });

// Clean output folder
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

// Files and folders that make up the site
const entries = ["index.html", "logo.svg", "sketches", "crochet", "yoshita.jpg"];

for (const entry of entries) {
  const src = resolve(root, entry);
  if (existsSync(src)) {
    cpSync(src, resolve(dist, entry), { recursive: true });
  } else {
    console.warn(`(skip) ${entry} not found`);
  }
}

// Cloudflare Pages headers: long-lived cache for images, basic security headers
writeFileSync(
  resolve(dist, "_headers"),
  [
    "/*",
    "  X-Content-Type-Options: nosniff",
    "  X-Frame-Options: SAMEORIGIN",
    "  Referrer-Policy: strict-origin-when-cross-origin",
    "",
    "/sketches/*",
    "  Cache-Control: public, max-age=604800",
    "",
    "/index.html",
    "  Cache-Control: public, max-age=0, must-revalidate",
    "",
  ].join("\n")
);

console.log(`Built site into ${dist}`);
