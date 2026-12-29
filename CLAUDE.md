# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Static single-page portfolio site for Yositha (a young sketch artist). There is no application build step, linter, or test suite — the whole site is one hand-written file, `index.html` (~1,470 lines: inline `<style>` → HTML → inline `<script>`).

- **Run:** open `index.html` directly in a browser (or any static server).
- **Deploy:** hosted on Cloudflare Pages (project `yositha-art`). `scripts/build.mjs` copies `index.html`, `sketches/` and `yoshita.jpg` into `dist/` and writes `_headers`; deploy with `npm run deploy` (Wrangler) or automatically via `.github/workflows/deploy.yml` on push to `main`. Never edit `dist/` directly — it is generated and git-ignored.
- Only external dependency is Google Fonts (Fredoka, Nunito, Caveat) via `<link>`.

## Structure of `index.html`

- **CSS** (top of file): theme colors are set per-element via custom properties (`--sc`, `--skc`, `--tc`) in inline `style` attributes rather than a central `:root` palette, despite what README says about "CSS variables at top". Responsive breakpoints at 900px and 600px.
- **Sections** (anchor-nav targets): `#profile`, `#about`, `#gallery`, `#tools`, `#connect`. Nav links are intercepted and smooth-scrolled by a custom `scrollTo()` (note: it shadows `window.scrollTo`).
- **Gallery:** `#sketch-grid` holds `.sketch-card` elements. Each card carries its content in `data-title`, `data-desc`, `data-tags` (comma-separated), `data-date`, `data-cat` attributes; `openLightbox(card)` reads these, and `filterGallery(cat, btn)` filters on `data-cat`. When adding or editing a card, keep these data attributes in sync with the visible text. Placeholder art is an emoji in `.sk-img`; real images replace it with `<img src="sketches/...">`.
- **Reveal/skill animations:** `IntersectionObserver`s (`rObs`, `sbObs`) trigger on `[data-reveal]` elements and animate `.skill-fill` bars to their `data-width` (starting at inline `width:0%`).

## Upload feature (client-side only)

The "Upload New Sketch" modal (`#upload-overlay`, `submitUpload()`, `addSketchToGallery()`) converts files to data URLs and inserts new cards into `#sketch-grid`. Persistence is `localStorage` under key `yoshita-sketches` (`saveToStorage` / `loadFromStorage` / `clearUploads`); the write is wrapped in a silent `try/catch`, so large images can fail to save without any error (~5 MB quota). Uploads are per-browser — there is no backend, so they never reach other visitors. Category colors for uploaded cards come from `CAT_COLORS`; adding a new category means updating the filter buttons, the `#uf-cat` select, and `CAT_COLORS`.

## Assets

- `sketches/` is currently empty (only a placeholder `.txt`); `yoshita.jpg` referenced in `README.md` does not exist yet. The profile `<img>` is commented out in `index.html` until the photo is added.
- `README.md` holds the owner-facing "how to customize" guide (name/age/bio/skills/tools search terms) — keep it consistent if you rename classes or sections it references (`profile-bio`, `data-width`, `sketch-grid`, `tools-grid`).
