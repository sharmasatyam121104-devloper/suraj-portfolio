# Assets Guide — Suraj Rajbhar Portfolio

Everything visual lives in `public/assets/` (plus a few root-level files in `public/`).
All content references are centralised in **`src/data/portfolio.js`**.

## Status at a glance

| Asset | Location | Status |
| --- | --- | --- |
| Profile photo (WebP, 640 & 1280) | `public/assets/profile/` | Real photo supplied by Suraj (optimised) |
| Resume PDF | `public/assets/resume/Suraj_Rajbhar_Resume.pdf` | Real resume |
| Project thumbnails (2) | `public/assets/projects/project-01…02/thumbnail.webp` | Real — stills taken from the supplied Reels (720 × 720 WebP) |
| Project preview videos (2) | `public/assets/projects/project-01…02/preview.mp4` | Real — the two Instagram Reels supplied by Suraj (720 × 1280, 0:39 and 0:34) |
| Social share cover (OG) | `public/og-cover.png` | Generated from real photo + resume facts |
| Favicon / Apple touch icon | `public/favicon.svg`, `public/assets/icons/apple-touch-icon.png` | Brand mark (generated) |
| Fonts (Exo, Orbitron) | `public/fonts/` | Self-hosted, open-source (OFL) |

> Only real work is shown: the two Instagram Reels supplied by Suraj ("Yehi Sachchai Hai — Reel 01" and "Reel 02").
> No fake professional photos, fake client work, fake screenshots or invented project details were added.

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

## 3. Project thumbnails (real)

| Project | File | Details |
| --- | --- | --- |
| 01 — Yehi Sachchai Hai — Reel 01 | `public/assets/projects/project-01/thumbnail.webp` | 720 × 720, WebP, ~18 KB |
| 02 — Yehi Sachchai Hai — Reel 02 | `public/assets/projects/project-02/thumbnail.webp` | 720 × 720, WebP, ~27 KB |

- Both thumbnails are 1:1 square stills captured from the supplied videos themselves (including the on-screen title), so nothing is fabricated.
- **To replace one:** export a still frame from your edit, square **720 × 720** or **1080 × 1080**, as WebP (quality ~80), overwrite the same filename (or update that project's `thumbnail` path in `src/data/portfolio.js`).
- Keep the thumbnails square 1:1 — `src/components/ProjectCard.jsx` and `src/components/VideoModal.jsx` assume a square image.

## 4. Project preview videos (real)

| Project | File | Details |
| --- | --- | --- |
| 01 — Yehi Sachchai Hai — Reel 01 | `public/assets/projects/project-01/preview.mp4` | 720 × 1280 (9:16), 0:39, 7.5 MB, H.264 + AAC, fast start |
| 02 — Yehi Sachchai Hai — Reel 02 | `public/assets/projects/project-02/preview.mp4` | 720 × 1280 (9:16), 0:34, 6.9 MB, H.264 + AAC, fast start |

- Clicking a card opens the modal and plays the video inline: native controls, `autoPlay` with sound, `object-fit: contain` so the full vertical frame is visible, and the thumbnail is used as the poster.
- Videos load lazily — no `.mp4` is fetched on page load; each file is requested only when its modal opens.
- **To replace one:** overwrite `preview.mp4` (keep it vertical 9:16, **MP4 H.264 + AAC** with fast start, ideally under 8–10 MB), then update `duration` (e.g. `'0:39'`), `title`, `description` and `tools` in `src/data/portfolio.js`.
- **To add a 3rd project:** create `public/assets/projects/project-03/` with `thumbnail.webp` and `preview.mp4`, then append an object to `projects` in `src/data/portfolio.js` (same shape, `hasPreview: true`, real `duration`). The grid and mobile carousel extend automatically.
- The modal still supports a project without a video: set `video: null` and `hasPreview: false` and it shows the "Preview coming soon" state with an email link.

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
   │  ├─ project-01/
   │  │  ├─ thumbnail.webp          real still (720×720)
   │  │  └─ preview.mp4             real Reel 01 (0:39)
   │  └─ project-02/
   │     ├─ thumbnail.webp          real still (720×720)
   │     └─ preview.mp4             real Reel 02 (0:34)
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
