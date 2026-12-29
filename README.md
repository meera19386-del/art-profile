# 🎨 Yositha's Art Studio

Personal portfolio website for Yositha — 14-year-old sketch artist.

## 📁 Project Structure

```
yoshita-profile/
├── index.html          ← Main portfolio page (open this in browser)
├── yoshita.jpg         ← Profile photo (add your own photo here)
├── sketches/           ← Put real sketch images in here
│   ├── sakura-dreams.jpg
│   ├── sleeping-fox.jpg
│   └── ...
└── README.md
```

## 🚀 How to Use

1. **Open locally** — just double-click `index.html` in Finder
2. **Add profile photo** — save your photo as `yoshita.jpg` in this folder, then uncomment this line in `index.html`:
   ```html
   <!-- <img src="yoshita.jpg" alt="Yositha"/> -->
   ```
   Remove the `<!-- -->` to activate it.

3. **Add real sketches** — two options:

   **Option A — Local files:**
   - Save sketch images into the `sketches/` folder
   - In `index.html`, replace any sketch card's emoji `<div>` with:
     ```html
     <img src="sketches/your-sketch.jpg" alt="Sketch title"/>
     ```

   **Option B — Google Drive:**
   - Upload sketch to Google Drive, share publicly
   - Copy the File ID from the share link
   - Use this URL format in the `src`:
     ```
     https://drive.google.com/uc?export=view&id=YOUR_FILE_ID
     ```

4. **Upload from the page** — click **➕ Upload New Sketch** in the gallery.
   - Fills in: Title, Description, Tags, Date, Category, Medium
   - Saves to browser storage (localStorage)
   - Upgrade to Cloudflare R2 or Google Drive API for cloud storage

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

| What to change | Where in index.html |
|---|---|
| Name | Search `Yositha` |
| Age | Search `Age 14` |
| Bio | Search `profile-bio` |
| Skill levels | Search `data-width` |
| Gallery sketches | Inside `sketch-grid` div |
| Tools/mediums | Inside `tools-grid` div |
| Colour theme | CSS variables at top of `<style>` |

## 📦 Storage Options

| Option | Space | Setup |
|---|---|---|
| localStorage (current) | ~5 MB | None — works now |
| IndexedDB | 50–500 MB | 15 min |
| Google Drive | 15 GB | 30 min |
| Cloudflare R2 | 10 GB | 30 min |

---
Made with 💛 and lots of pencil shavings · © 2025 Yositha
