# 🎨 Yositha's Art Studio

Personal portfolio website for Yositha — 14-year-old sketch artist.

## 📁 Project Structure

```
art-profile/
├── index.html              ← Main portfolio page
├── yoshita.jpg             ← Profile photo (add your own photo here)
├── sketches/               ← Local sketch assets
├── functions/api/sketches.js   ← Pages Functions API (D1 metadata + KV uploads)
├── functions/api/images/[[key]].js ← Serves sketch images from Cloudflare KV
├── db/schema.sql               ← Cloudflare D1 table schema
├── db/seed.sql                 ← Original gallery metadata
├── scripts/build.mjs           ← Copies site into dist/ for Cloudflare Pages
├── scripts/google-oauth.mjs    ← Optional helper for Google OAuth tokens
├── wrangler.toml               ← Pages + D1 + KV binding config
├── package.json
└── README.md
```

## 🚀 How to Use

1. **Open locally** — just double-click `index.html` in Finder
2. **Add profile photo** — save your photo as `yoshita.jpg` in this folder, then uncomment this line in `index.html`:
   ```html
   <!-- <img src="yoshita.jpg" alt="Yositha"/> -->
   ```
   Remove the `<!-- -->` to activate it.

3. **Sketch files are stored in Cloudflare KV, metadata in Cloudflare D1**
   - The gallery loads metadata from `GET /api/sketches` (stored in D1).
   - Each uploaded sketch has an `image_key`; files are served from the Workers KV namespace `SKETCH_IMAGES` (binding `IMAGES`) via `/api/images/<key>`.
   - Rows can still optionally store a Google Drive file ID (`drive_file_id`); pasting a public Drive share link works as an alternative.

4. **Upload from the page** — click **➕ Upload New Sketch** in the gallery.
   - **Drop an image file**: the Function stores it in Cloudflare KV (`sketches/<uuid>.<ext>`) and saves metadata in D1 (max 25 MB per image).
   - **Or paste a Google Drive share link**: metadata is saved in D1 and the Drive image is linked directly.
   - Fills in: Title, Description, Tags, Date, Category, Medium — saved to D1 (shared across all visitors).

### Owner-only uploads

Upload buttons are hidden from visitors. To upload, click **🔒 Owner** in the footer and enter the upload key (stored in the Cloudflare Pages secret `UPLOAD_KEY`), or set it with:
```bash
npx wrangler pages secret put UPLOAD_KEY --project-name=yositha-art
npm run deploy
```
Owner mode is remembered in that browser's localStorage. The API also rejects uploads without the key (`POST /api/sketches` and `POST /api/owner` require the `x-upload-key` header), so the restriction isn't just visual.

### Image storage (Cloudflare KV)

Images are stored in the Workers KV namespace `SKETCH_IMAGES`, bound as `IMAGES` in `wrangler.toml`. KV works on the Cloudflare free plan with no credit card (1 GB storage, 100k reads/day, 1k writes/day; max 25 MB per image). KV namespace id: `66405ceed7344ef1868ad5b9ffba8878`.

### Database (Cloudflare D1)

The database is `yositha-art-db`, bound as `DB` in `wrangler.toml`. To (re)create the table / seed the original sketches:
```bash
npm run db:init
```

## ☁️ Deploy Online (Cloudflare Pages)

The site is deployed to Cloudflare Pages as project **`yositha-art`** → https://yositha-art.pages.dev

**Manual deploy (from this folder):**
```bash
npm install        # first time only
npm run deploy     # builds dist/ and uploads it with Wrangler
```
`npm run deploy` requires a one-time login: `npx wrangler login`.

**Automatic deploy on push (GitHub Actions):**
`.github/workflows/deploy.yml` builds and deploys on every push to `main`. Add two repository secrets under Settings → Secrets and variables → Actions:
- `CLOUDFLARE_API_TOKEN` — API token with **Cloudflare Pages: Edit** permission
- `CLOUDFLARE_ACCOUNT_ID` — your Cloudflare account ID

**How it works:** `scripts/build.mjs` copies `index.html`, `sketches/` and `yoshita.jpg` (if present) into `dist/` and writes Cloudflare `_headers`. `dist/` is generated and git-ignored — edit files in the project root only.

## 🎨 Customise

| What to change | Where |
|---|---|
| Name | Search `Yositha` in `index.html` |
| Age | Search `Age 14` in `index.html` |
| Bio | Search `profile-bio` in `index.html` |
| Skill levels | Search `data-width` in `index.html` |
| Gallery sketches | Cloudflare D1 `sketches` table (editable via `db/` or `wrangler d1 execute`) |
| Tools/mediums | Inside `tools-grid` div in `index.html` |
| Colour theme | Inline custom properties in `index.html` |

## 🗄️ Data Architecture

| Piece | Where |
|---|---|
| Sketch images | Cloudflare Workers KV namespace `SKETCH_IMAGES` (key stored in D1 `sketches.image_key`; optional Google Drive fallback via `drive_file_id`) |
| Sketch metadata | Cloudflare D1 database `yositha-art-db` |
| API | Cloudflare Pages Functions — `GET/POST /api/sketches`, `GET /api/images/<key>` |
| Frontend | `index.html` fetches `/api/sketches` on load |

---
Made with 💛 and lots of pencil shavings · © 2025 Yositha
