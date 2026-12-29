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

## Data: Cloudflare D1 + Google Drive

- **Metadata** lives in Cloudflare D1 database `yositha-art-db` (binding `DB`), table `sketches` (schema `db/schema.sql`, seed `db/seed.sql` with the 8 original sketches, ids 1–8 ordered so `id DESC` = display order).
- **API:** Pages Functions in `functions/api/sketches.js` — `GET /api/sketches` lists rows; `POST /api/sketches` accepts either `multipart/form-data` (image file, uploaded to Google Drive via service-account JWT) or JSON `{driveUrl|driveFileId, ...}` (saves a public Drive link). Rows store `drive_file_id`; frontend displays `https://drive.google.com/thumbnail?id=<id>&sz=w1600`.
- **Google auth:** `getGoogleAccessToken()` prefers OAuth refresh-token secrets (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`, obtained via `scripts/google-oauth.mjs`), falling back to service-account JWT (`GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`). Service accounts have no Drive quota on personal Gmail, so OAuth is required for working file uploads. `GOOGLE_DRIVE_FOLDER_ID` points to the owner's Drive folder. Without OAuth secrets, file-upload POST returns 503; Drive-link POST still works.
- **Frontend:** `loadFromDatabase()` fetches `/api/sketches` and replaces the static fallback cards in `#sketch-grid`; `addSketchToGallery(sk, prepend)` renders cards (Drive `<img>` over an emoji fallback span, `onerror` hides broken images). Static HTML cards remain only as an offline/`file://` fallback when the API is unreachable.
- `size_class` preserves masonry variants (`sk-tall`, `sk-big`, `sk-wide`); `featured` holds badge text; `likes` is display-only.

## Assets

- `sketches/` is currently empty (only a placeholder `.txt`); `yoshita.jpg` referenced in `README.md` does not exist yet. The profile `<img>` is commented out in `index.html` until the photo is added.
- `README.md` holds the owner-facing "how to customize" guide (name/age/bio/skills/tools search terms) — keep it consistent if you rename classes or sections it references (`profile-bio`, `data-width`, `sketch-grid`, `tools-grid`).
