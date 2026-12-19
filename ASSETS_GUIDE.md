# Assets Guide — Suraj Rajbhar Portfolio

Everything visual lives in `public/assets/` (plus a few root-level files in `public/`).
All content references are centralised in **`src/data/portfolio.js`**.

## Status at a glance

| Asset | Location | Status |
| --- | --- | --- |
| Profile photo (WebP, 640 & 1280) | `public/assets/profile/` | Real photo supplied by Suraj (optimised) |
| Resume PDF | `public/assets/resume/Suraj_Rajbhar_Resume.pdf` | Real resume |
| Project thumbnails (3) | `public/assets/projects/project-01…03/thumbnail.svg` | **Placeholders** — replace with real work |
| Project preview videos | `public/assets/projects/project-0X/` | **Not supplied yet** — cards show "Preview coming soon" |
| Social share cover (OG) | `public/og-cover.png` | Generated from real photo + resume facts |
| Favicon / Apple touch icon | `public/favicon.svg`, `public/assets/icons/apple-touch-icon.png` | Brand mark (generated) |
| Fonts (Exo, Orbitron) | `public/fonts/` | Self-hosted, open-source (OFL) |

> No fake professional photos, fake client work or fake project screenshots were generated.
> The three project cards are clearly labelled preview **slots** so they can be swapped with real edits.

---

## 1. Profile photo (real)

| File | Size | Format |
| --- | --- | --- |
| `public/assets/profile/suraj-profile-640.webp` | 640 × 640 | WebP, ~30 KB |
| `public/assets/profile/suraj-profile-1280.webp` | 1280 × 1280 | WebP, ~82 KB |

- Shown in the hero as a **4:5 portrait** (`object-fit: cover`), so keep the face centred with some headroom.
- To replace: overwrite both files (same names) with a square 1:1 photo exported as WebP (quality ~80). Keep 640 for mobile and 1280 for desktop.
- If the filename changes, update `profile.photo` (`src`, `srcSet`, `alt`) in `src/data/portfolio.js`. Also update the JSON-LD `image` in `index.html`.

## 2. Resume PDF (real)

- File: `public/assets/resume/Suraj_Rajbhar_Resume.pdf`
- Used by the **Download Resume** button (`profile.resumeUrl` in `src/data/portfolio.js`).
- To replace: overwrite the same filename, or change `profile.resumeUrl`. Keep the file reasonably small (under ~1 MB).

## 3. Project thumbnails (PLACEHOLDERS — replace)

| Slot | Placeholder file | Aspect ratio |
| --- | --- | --- |
| 01 — Reel Edit | `public/assets/projects/project-01/thumbnail.svg` | 1:1 (800 × 800) |
| 02 — Short-Form Story | `public/assets/projects/project-02/thumbnail.svg` | 1:1 (800 × 800) |
| 03 — Creative Cut | `public/assets/projects/project-03/thumbnail.svg` | 1:1 (800 × 800) |

The current `.svg` files are **abstract dark artwork only** (no fake screenshots, no text) so the layout looks finished while real work is added.

**To add a real thumbnail:**

1. Export a still frame from your edit, square **1080 × 1080** (or 800 × 800), as WebP (recommended, 80–150 KB) or JPG/PNG.
2. Save it as `public/assets/projects/project-01/thumbnail.webp` (repeat for `project-02`, `project-03`).
3. In `src/data/portfolio.js`, update that project's `thumbnail` path, e.g.
   `thumbnail: '/assets/projects/project-01/thumbnail.webp'`.
   You can delete the old `thumbnail.svg` afterwards.
4. Update `title`, `category`, `format`, `duration` (e.g. `'0:28'`), `description` and `tools` for that slot with real details. The duration badge/label only appears when `duration` is not `null`.
5. The `<img width="800" height="800">` attributes in `src/components/ProjectCard.jsx` and `src/components/VideoModal.jsx` assume a 1:1 image. If you use another aspect ratio, update those attributes too.

## 4. Project preview videos (MISSING — optional)

The modal is already built to play a real video. Until then, every card opens a clean "Preview coming soon" state with an email link for samples.

**To enable a preview video for a slot:**

1. Export the edit in **vertical 9:16**:
   - Resolution: 720 × 1280 or 1080 × 1920
   - Format: **MP4 (H.264 + AAC)** with "fast start" enabled (or WebM)
   - Length: 10–45 seconds, file size ideally **under 8–10 MB**
   - Note: the modal uses `autoPlay`, so keep audio quiet or export a music-light cut; viewers can mute/unmute with the native controls.
2. Save it under the project folder, e.g. `public/assets/projects/project-01/preview.mp4`.
3. In `src/data/portfolio.js`, set for that project:
   ```js
   video: '/assets/projects/project-01/preview.mp4',
   hasPreview: true,
   ```
4. The thumbnail automatically becomes the video `poster`, and the card status changes from "Preview coming soon" to **"Play preview"**.
5. Files load lazily — the video is only fetched when a visitor opens the modal (not on page load).

## 5. Social share cover (Open Graph)

- File: `public/og-cover.png` — **1200 × 630**, PNG, ~365 KB (only fetched by social scrapers, never loaded on the page itself).
- Generated from the real portrait + resume facts (name, role, location, tagline, tools, contact).
- To replace: overwrite with a 1200 × 630 image (JPG/PNG/WebP).
- **After deploying**, edit `index.html` and:
  - replace `assets/og-cover.png` in `og:image` and `twitter:image` with your **full URL**, e.g. `https://yourdomain.com/og-cover.png`;
  - add `<link rel="canonical" href="https://yourdomain.com/" />` and `<meta property="og:url" content="https://yourdomain.com/" />`;
  - optionally update the JSON-LD `image` to the full URL as well.

## 6. Favicon & icons

- `public/favicon.svg` — purple rounded square with white play mark (browser tab).
- `public/assets/icons/apple-touch-icon.png` — 180 × 180 PNG (iOS home screen).
- `public/site.webmanifest` — PWA metadata referencing both icons.
- Icons inside the UI are **inline SVG** from `src/components/Icons.jsx` — no icon font or external requests.

## 7. Fonts

- `public/fonts/exo-latin-var.woff2` (variable 400–800, ~22 KB) — headings and body.
- `public/fonts/orbitron-latin-var.woff2` (variable 500–800, ~12 KB) — labels, buttons, badges.
- Both are self-hosted and preloaded in `index.html`. Changing fonts means editing `@font-face` in `src/styles/global.css` and the preload links.

---

## Folder map

```
public/
├─ 404.html                         static fallback 404 page
├─ favicon.svg
├─ og-cover.png                     social share image (1200×630)
├─ robots.txt
├─ site.webmanifest
├─ fonts/
│  ├─ exo-latin-var.woff2
│  └─ orbitron-latin-var.woff2
└─ assets/
   ├─ icons/
   │  ├─ apple-touch-icon.png       180×180
   │  └─ README.md
   ├─ profile/
   │  ├─ suraj-profile-640.webp     real photo
   │  └─ suraj-profile-1280.webp    real photo
   ├─ projects/
   │  ├─ project-01/thumbnail.svg   placeholder → replace
   │  ├─ project-02/thumbnail.svg   placeholder → replace
   │  └─ project-03/thumbnail.svg   placeholder → replace
   └─ resume/
      └─ Suraj_Rajbhar_Resume.pdf   real resume
```

## Content quick-edit map (`src/data/portfolio.js`)

| What you want to change | Key in `src/data/portfolio.js` |
| --- | --- |
| Name, role, location, phone, email, WhatsApp link, resume, photo | `profile` |
| Navigation items | `navLinks` |
| Hero tagline, intro, facts | `hero` |
| About paragraphs and chips | `about` |
| Tools / skills chips / marquee strip | `tools`, `skills`, `marqueeItems` |
| Project cards, thumbnails, videos | `projects` |
| Three "What I bring" cards | `strengths` |
| Experience | `experience` |
| Education | `education` |
| Languages | `languages` |

Meta tags / title / JSON-LD live in `index.html`. The static 404 page is `public/404.html`.
