# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Static single-page portfolio site for Yositha (a young sketch artist). There is no application build step, linter, or test suite — the whole site is one hand-written file, `index.html` (~1,470 lines: inline `<style>` → HTML → inline `<script>`).

- **Run:** open `index.html` directly in a browser (or any static server).
- **Deploy:** hosted on Cloudflare Pages (project `yositha-art`). `scripts/build.mjs` copies `index.html`, `sketches/` and `yoshita.jpg` into `dist/` and writes `_headers`; `functions/` is bundled by Wrangler directly from the project root. Deploy with `npm run deploy` (Wrangler) or automatically via `.github/workflows/deploy.yml` on push to `main`. Never edit `dist/` directly — it is generated and git-ignored.
- **DB init:** `npm run db:init` applies `db/schema.sql` and `db/seed.sql` to remote D1.
- Only external dependency is Google Fonts (Fredoka, Nunito, Caveat) via `<link>`.

## Structure of `index.html`

- **CSS** (top of file): theme colors are set per-element via custom properties (`--sc`, `--skc`, `--tc`) in inline `style` attributes rather than a central `:root` palette, despite what README says about "CSS variables at top". Responsive breakpoints at 900px and 600px.
- **Sections** (anchor-nav targets): `#profile`, `#about`, `#gallery`, `#tools`, `#connect`. Nav links are intercepted and smooth-scrolled by a custom `scrollTo()` (note: it shadows `window.scrollTo`).
- **Gallery:** `#sketch-grid` holds `.sketch-card` elements. Each card carries its content in `data-title`, `data-desc`, `data-tags` (comma-separated), `data-date`, `data-cat` attributes; `openLightbox(card)` reads these, and `filterGallery(cat, btn)` filters on `data-cat`. When adding or editing a card, keep these data attributes in sync with the visible text. Placeholder art is an emoji in `.sk-img`; real images replace it with `<img src="sketches/...">`.
- **Reveal/skill animations:** `IntersectionObserver`s (`rObs`, `sbObs`) trigger on `[data-reveal]` elements and animate `.skill-fill` bars to their `data-width` (starting at inline `width:0%`).

## Data: Cloudflare D1 + KV (Google Drive links optional)

- **Metadata** lives in Cloudflare D1 database `yositha-art-db` (binding `DB`), table `sketches` (schema `db/schema.sql`, seed `db/seed.sql` with the 8 original sketches, ids 1–8 ordered so `id DESC` = display order).
- **Images** are stored in the Workers KV namespace `SKETCH_IMAGES` (binding `IMAGES`, id `66405ceed7344ef1868ad5b9ffba8878`) under keys `sketches/<uuid>.<ext>`; the D1 row stores `image_key`. `functions/api/images/[[key]].js` serves values from KV at `/api/images/<key>`. KV works on the free plan with no credit card (1 GB storage, 25 MB max per value, 1k writes/day). Google Drive uploads were abandoned (personal Gmail service accounts have 0 Drive quota; OAuth consent kept failing), but pasting a public Drive share link is still supported via `drive_file_id`.
- **API:** Pages Functions in `functions/api/sketches.js` — `GET /api/sketches` lists rows; `POST /api/sketches` accepts either `multipart/form-data` (image file → KV + metadata in D1) or JSON `{driveUrl|driveFileId, ...}` (saves a public Google Drive link in `drive_file_id`). Frontend uses `imageKey` (KV via `/api/images/...`) first, then `driveFileId` (`https://drive.google.com/thumbnail?id=<id>&sz=w1600`), then emoji fallback.
- **Owner-only uploads:** `POST /api/sketches` and `functions/api/owner.js` require header `x-upload-key` matching the `UPLOAD_KEY` Pages secret (401 otherwise; 503 if secret not set). Frontend hides `.owner-only` buttons unless `body.owner-mode`; footer **🔒 Owner** button prompts for the key, verifies via `/api/owner`, stores it in localStorage (`yositha-upload-key`), and `initOwnerMode()` restores the session.
- **Frontend:** `loadFromDatabase()` fetches `/api/sketches` and replaces the static fallback cards in `#sketch-grid`; `addSketchToGallery(sk, prepend)` renders cards (KV/Drive image `<img>` over an emoji fallback span, `onerror` hides broken images). Static HTML cards remain only as an offline/`file://` fallback when the API is unreachable.
- `size_class` preserves masonry variants (`sk-tall`, `sk-big`, `sk-wide`); `featured` holds badge text; `likes` is display-only.

## Assets

- `sketches/` is currently empty (only a placeholder `.txt`); `yoshita.jpg` referenced in `README.md` does not exist yet. The profile `<img>` is commented out in `index.html` until the photo is added.
- `README.md` holds the owner-facing "how to customize" guide (name/age/bio/skills/tools search terms) — keep it consistent if you rename classes or sections it references (`profile-bio`, `data-width`, `sketch-grid`, `tools-grid`).
