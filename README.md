# 🎨 Yositha's Art Studio

Personal portfolio website for Yositha — 14-year-old sketch artist.

## 📁 Project Structure

```
art-profile/
├── index.html              ← Main portfolio page
├── yoshita.jpg             ← Profile photo (add your own photo here)
├── sketches/               ← Local sketch assets
├── functions/api/sketches.js ← Cloudflare Pages Functions API (D1 + Google Drive)
├── db/schema.sql           ← Cloudflare D1 table schema
├── db/seed.sql             ← Original gallery metadata
├── scripts/build.mjs       ← Copies site into dist/ for Cloudflare Pages
├── wrangler.toml           ← Pages + D1 binding config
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

3. **Sketch images live on Google Drive, metadata lives in Cloudflare D1**
   - The gallery loads metadata from `GET /api/sketches` (stored in D1).
   - Each sketch has a Google Drive file ID; images are shown via `https://drive.google.com/thumbnail?id=FILE_ID&sz=w1600`.
   - The sketch image must be shared in Google Drive as **“Anyone with the link”**.

4. **Upload from the page** — click **➕ Upload New Sketch** in the gallery.
   - **Drop an image file**: the Function uploads it to Google Drive and saves its metadata in D1.
   - **Or paste a Google Drive share link**: metadata is saved in D1 and the Drive image is linked directly.
   - Fills in: Title, Description, Tags, Date, Category, Medium — saved to D1 (shared across all visitors).

### Google Drive uploads (file drop)

**Use OAuth with the Drive owner's Google account** (personal Gmail service accounts have 0 Drive storage quota and fail with “Service Accounts do not have storage quota”):

1. In [Google Cloud Console](https://console.cloud.google.com/) (signed in as the Drive owner):
   - Enable **Google Drive API**.
   - APIs & Services → Credentials → **Create Credentials → OAuth client ID** → application type **Desktop app**. Copy the client ID and client secret.
   - OAuth consent screen: set publishing status to **In production** (or add your own email as a test user; test-mode refresh tokens expire after 7 days).
2. Run the helper to get a refresh token:
   ```bash
   GOOGLE_CLIENT_ID="..." GOOGLE_CLIENT_SECRET="..." node scripts/google-oauth.mjs
   ```
   Open the printed URL, sign in as the Drive owner, approve access, copy the refresh token.
3. Set these secrets on the Pages project (`yositha-art`):
   ```bash
   npx wrangler pages secret put GOOGLE_CLIENT_ID --project-name=yositha-art
   npx wrangler pages secret put GOOGLE_CLIENT_SECRET --project-name=yositha-art
   npx wrangler pages secret put GOOGLE_REFRESH_TOKEN --project-name=yositha-art
   ```
   Redeploy (`npm run deploy`) after changing secrets.

`GOOGLE_DRIVE_FOLDER_ID` must point to a folder in the Drive owner's account. Uploaded files are made readable by anyone with the link automatically.

A service-account setup (`GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`) is also supported in code but requires a Google Workspace shared drive; it does not work with a personal Gmail account. Pasting a public Google Drive share link works without any of this setup.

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
| Sketch images | Google Drive (file ID stored in D1 `sketches.drive_file_id`) |
| Sketch metadata | Cloudflare D1 database `yositha-art-db` |
| API | Cloudflare Pages Functions — `GET/POST /api/sketches` |
| Frontend | `index.html` fetches `/api/sketches` on load |

---
Made with 💛 and lots of pencil shavings · © 2025 Yositha
