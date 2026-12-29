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

## ☁️ Deploy Online (Free)

**Cloudflare Pages:**
1. Go to [dash.cloudflare.com](https://dash.cloudflare.com) → Workers & Pages → Create → Pages
2. Upload assets → drag this whole folder → Deploy
3. Get a free URL like `yoshita-art.pages.dev`

**GitHub Pages:**
1. Push this folder to a GitHub repo
2. Settings → Pages → Deploy from branch `main`
3. Get a free URL like `username.github.io/yoshita-profile`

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
