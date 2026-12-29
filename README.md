# 🎨 Yositha's Art Studio

Personal portfolio website for Yositha — 14-year-old sketch artist.

## 📁 Project Structure

```
art-profile/
├── index.html              ← Main portfolio page
├── yoshita.jpg             ← Profile photo (add your own photo here)
├── sketches/               ← Local sketch assets
├── functions/api/sketches.js   ← Pages Functions API (D1 metadata + R2 uploads)
├── functions/api/images/[[key]].js ← Serves sketch images from R2
├── db/schema.sql               ← Cloudflare D1 table schema
├── db/seed.sql                 ← Original gallery metadata
├── scripts/build.mjs           ← Copies site into dist/ for Cloudflare Pages
├── wrangler.toml               ← Pages + D1 + R2 binding config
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

3. **Sketch files are stored in Cloudflare R2, metadata in Cloudflare D1**
   - The gallery loads metadata from `GET /api/sketches` (stored in D1).
   - Each uploaded sketch has an `image_key`; files are served from the R2 bucket `yositha-art-images` via `/api/images/<key>`.
   - Rows can still optionally store a Google Drive file ID (`drive_file_id`); those images use `https://drive.google.com/thumbnail?id=FILE_ID&sz=w1600`.

4. **Upload from the page** — click **➕ Upload New Sketch** in the gallery.
   - **Drop an image file**: the Function stores it in R2 (`sketches/<uuid>.<ext>`) and saves metadata in D1.
   - **Or paste a Google Drive share link**: metadata is saved in D1 and the Drive image is linked directly.
   - Fills in: Title, Description, Tags, Date, Category, Medium — saved to D1 (shared across all visitors).

### R2 storage

The R2 bucket is `yositha-art-images`, bound as `IMAGES` in `wrangler.toml`. R2 must be enabled on the Cloudflare account (Dashboard → R2 Object Storage). If the bucket is missing, uploading a file returns a clear 503 error; pasting a public Drive link still works.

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
| Sketch images | Cloudflare R2 bucket `yositha-art-images` (key stored in D1 `sketches.image_key`; optional Google Drive fallback via `drive_file_id`) |
| Sketch metadata | Cloudflare D1 database `yositha-art-db` |
| API | Cloudflare Pages Functions — `GET/POST /api/sketches`, `GET /api/images/<key>` |
| Frontend | `index.html` fetches `/api/sketches` on load |

---
Made with 💛 and lots of pencil shavings · © 2025 Yositha
