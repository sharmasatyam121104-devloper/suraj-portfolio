# Suraj Rajbhar — Video Editor Portfolio

A premium, modern and **extremely lightweight static portfolio website** for **Suraj Dharmraj Rajbhar**, Video Editor (Vasai, Maharashtra).

- **Stack:** React 19 + Vite 8 — static, no backend, no router, no animation library, no icon package, no CSS framework.
- **Content source of truth:** `Suraj_ressume.pdf` + the portrait supplied by Suraj. Nothing personal was invented.
- **Design direction:** dark premium black/purple theme, Orbitron labels + Exo body, purple glass cards, RGB tri-colour accent line, video-timeline details — adapted from the supplied Figma reference.
- **Folder:** `C:\Suraj\Suraj Portfolio`

---

## Run locally

Requires Node.js 18+ (developed and tested on Node 24).

```bash
cd "C:\Suraj\Suraj Portfolio"
npm install        # only needed the first time
npm run dev        # local dev server (http://localhost:5173)
```

Production check:

```bash
npm run build      # builds the static site into dist/
npm run preview    # serves dist/ at http://127.0.0.1:4173
```

### Deploying

`npm run build` produces a fully static `dist/` folder. Upload its contents to any static host, or deploy from GitHub on Vercel (recommended):

**GitHub → Vercel**

1. Create a new empty repository on GitHub (e.g. `suraj-portfolio`).
2. Push this folder (Git is already initialised locally, `.gitignore` keeps `node_modules/` and `dist/` out):
   ```bash
   cd "C:\Suraj\Suraj Portfolio"
   git remote add origin https://github.com/<your-username>/suraj-portfolio.git
   git push -u origin main
   ```
3. Go to `https://vercel.com/new`, sign in with GitHub, and **Import** the repository.
4. Vercel auto-detects **Vite** — keep defaults: Framework `Vite`, Build Command `npm run build`, Output Directory `dist`, Install Command `npm install`. No environment variables are needed. Click **Deploy**.
5. Every push to `main` will now auto-deploy. For manual deploys, `npx vercel --prod` also works.

No server or database is needed.

Two small post-deploy steps:

1. **Social preview:** in `index.html`, replace the relative `assets/og-cover.png` in `og:image` / `twitter:image` with your full domain URL (e.g. `https://yourdomain.com/og-cover.png`), and add `canonical` + `og:url`. See `ASSETS_GUIDE.md`.
2. **404 handling:** `public/404.html` (themed, standalone) is copied into `dist/`. Most hosts pick it up automatically for unknown URLs. For SPA-style rewrites, point unknown routes at `index.html` — the app also renders a React 404 page for any non-root path.

If you host under a sub-path (e.g. `username.github.io/portfolio/`), set `base: '/portfolio/'` in `vite.config.js` and update the absolute `/assets/...` paths in `src/data/portfolio.js` and `index.html`. (Vercel serves from the domain root, so no base change is needed there.)

---

## What was implemented

### Sections (all facts from the resume)

1. **Header** — fixed glass header, purple pill nav with scroll-spy active state, "Let's Talk" CTA, full-width slide-down mobile menu with backdrop, Escape-to-close, scroll lock-friendly layout.
2. **Hero** — "Video editor." headline, short-form tagline, intro, primary CTA ("View my edits") + resume download, fact chips, real portrait with floating timeline waveform card, "Reels + Shorts" badge and a SEQ_01 backdrop card.
3. **About** — lead + two resume-based paragraphs, highlight chips, toolkit cards (VN Video Editor, CapCut) and the 10 resume skills.
4. **Marquee** — lightweight CSS-only scrolling strip of editing services (pauses for reduced-motion users).
5. **My best edits (Work)** — 3 honest project **slots** in a responsive carousel on small screens (prev/next buttons, scroll-snap, disabled states) and a clean 3-column grid on desktop. Clicking a card opens an accessible preview modal.
6. **Strengths** — three purple cards translating resume soft skills (Creativity & Visual Thinking, Attention to Detail, Willingness to Learn / Adaptability) into portfolio language.
7. **Experience & Education** — Independent Video Editor card with resume bullets, Diploma in Mechanical Engineering (Viva Institute, 2025–2027 Expected), HSC Class XII (Maharashtra State Board, 2023), and languages (Hindi fluent, English basic).
8. **Contact** — "Have a video in mind? Let's edit it." with email / phone / location cards and a static contact form.
9. **Footer** — brand, nav links, contact details, copyright, back-to-top.
10. **404 page** — both a React route (`NotFound.jsx`) and a standalone `public/404.html`, matching the site's look.
11. **Floating WhatsApp button** — a single sticky green "WhatsApp" pill at the bottom-right on every screen. One click opens Suraj's WhatsApp chat (`wa.me/917796895759`, number taken from the resume) in a new tab with a pre-filled message. Change the number or message via `profile.whatsapp` in `src/data/portfolio.js`.

### Interactions & accessibility

- **Project modal:** `role="dialog"`, `aria-modal`, labelled title/description, focus moves to the close button, **Tab focus trap**, Escape / backdrop / close button all dismiss, body scroll locked, focus returns to the card that opened it.
  - Without a video, it shows a polished "Preview coming soon" state + "Email me for work samples" mailto link.
  - With `hasPreview: true` and a `video` path, it renders a native `<video controls playsInline autoPlay>` with the thumbnail as poster.
- **Contact form (static):** uses native HTML validation (required name/email/message + email format), a custom short-message check, and an `aria-live` status message. On valid submit it opens the visitor's email app via `mailto:` pre-filled with name, email and message — no server required.
- **Skip link** ("Skip to content"), semantic landmarks, one `<h1>`, logical H2/H3 order, `aria-current="location"` on the active nav link.
- **Meaningful alt text** on the portrait and thumbnails; decorative overlays/waveform/orbs hidden from assistive tech.
- **Reveal-on-scroll** with `IntersectionObserver` (CSS transform/opacity only); content is fully visible if JS or IO is unavailable.
- **`prefers-reduced-motion`:** animations/transitions disabled, all reveal elements shown, marquee and waveform stopped.
- **WhatsApp button:** `target="_blank"` + `rel="noopener noreferrer"`, descriptive `aria-label`, 44px+ target, sits below the mobile-menu backdrop and the modal, and the footer bottom row makes room for it so nothing is covered. Verified by clicking: opens a new tab at `https://api.whatsapp.com/send/?phone=917796895759&text=…`.
- **Keyboard focus** styles preserved; touch targets padded (nav links ≥ 44px, footer links 44px tall, logo 44px).

### Visual & responsive

- Fluid type and spacing with `clamp()`, layout container capped at 1272px, designed to hold from **320px to 1920px**.
- Breakpoints at 1280 / 1180 / 1024 / 960 / 900 / 640 / 480 / 360 px.
- Mobile below 1024px: desktop nav is replaced by the menu toggle + full-width dropdown; below 900px the work grid becomes a swipeable carousel; below 960/640 sections stack cleanly.
- Mobile-specific polish (≤ 640px / ≤ 480px): hero role + location eyebrow fits on one row down to 320px, tighter hero spacing, About copy switches to left-aligned reading text, contact inputs use 16px text (prevents iOS focus zoom), smaller form padding, horizontally contained carousel swiping, and a footer bottom row where "Back to top" and the WhatsApp button sit cleanly on opposite sides.
- No horizontal overflow anywhere — decorative orbs are clipped, long content wraps, images use `max-width: 100%`.

### Performance

- Static output, zero runtime dependencies beyond React.
- Self-hosted variable fonts (only 2 files, ~34 KB total) with `font-display: swap` and preload.
- Portrait served as responsive WebP (640w / 1280w, `srcSet` + `sizes`, 640w eager/high priority, desktop picks ~30–82 KB); thumbnails lazy-loaded; project videos never fetched until the modal opens.
- All icons are inline SVG; all imagery is compressed; single CSS file; no layout libraries.
- Animations are pure CSS (`transform`/`opacity`), no animation library, no heavy JS.

### SEO

- Descriptive `<title>`, meta description, author, robots, canonical-ready head.
- Open Graph + Twitter Card metadata with a generated 1200 × 630 cover image.
- JSON-LD `Person` schema built from real resume facts (name, job title, email, phone, location, skills, tools).
- `favicon.svg`, Apple touch icon (180 × 180), `site.webmanifest`, `robots.txt`.
- `noscript` fallback with direct email and phone.

---

## Assets you need to add manually

Real assets already in place: portrait (WebP, two sizes), resume PDF, favicon/apple icon, OG cover, fonts.

Still needed from Suraj (everything works without them using honest placeholders):

| Item | Where to put it | Recommended spec |
| --- | --- | --- |
| **Project thumbnails (3)** | `public/assets/projects/project-01…03/` | Square 1:1 (800–1080px), WebP/JPG/PNG, real still frames from his edits. Update `thumbnail` in `src/data/portfolio.js`. |
| **Project preview videos (3, optional)** | `public/assets/projects/project-01…03/preview.mp4` | Vertical 9:16, 720×1280 or 1080×1920, MP4 H.264/AAC (fast start) or WebM, 10–45 s, ideally under 8–10 MB. Set `video` and `hasPreview: true` in `src/data/portfolio.js`. |
| **Project details** | `src/data/portfolio.js` → `projects` | Replace slot titles/categories/descriptions with the real edits, and add `duration` (e.g. `'0:28'`) — hidden while `null`. |

Full step-by-step instructions, folder map and a content quick-edit table are in **`ASSETS_GUIDE.md`**.

No real social media links were present in the resume, so none were added (no invented URLs). Add them to the footer/contact in `src/data/portfolio.js` if desired.

---

## Testing report

Verified against the production build (`npm run build` → `npm run preview` at `http://127.0.0.1:4173`) using headless system Chrome (Playwright) at desktop and mobile viewports, plus manual screenshot review. Only checks that were actually run are listed.

### Build output

| File | Raw | Gzip |
| --- | --- | --- |
| `dist/index.html` | 3.78 kB | 1.33 kB |
| `dist/assets/style-*.css` | 45.91 kB | 10.26 kB |
| `dist/assets/index-*.js` | 253.78 kB | 78.36 kB |

Plus static assets: fonts 33.6 KB total, portrait 29.7 KB (640w) / 81.5 KB (1280w, only one is downloaded), resume PDF 107 KB (on demand), thumbnails lazy-loaded (~3–4 KB SVG placeholders).

### Responsive checks — 16 viewports: 320, 360, 375, 390, 430, 600, 768, 900, 960, 1024, 1025, 1100, 1180, 1280, 1440, 1920 px

- `document.scrollWidth === window.innerWidth` at **every** viewport → **no horizontal overflow**.
- No non-decorative element extends past the viewport (only the clipped hero orbs sit outside, and they are masked/clipped).
- Header items never overlap (logo / nav / CTA / toggle): 0 overlaps at every width.
- Hero floating cards never overlap the photo caption: 0 overlaps at every width, including 320px.
- Project cards: 250 / 281 / 293 / 304 / 330px wide on mobile/tablet, 257 → 407px on desktop (3-up); carousel is scrollable ≤ 900px, static 3-column grid ≥ 960px.
- Verified capture at 320, 390, 768, 1024, 1440 and 1920; screenshots reviewed for hero, full page, work, strengths, experience, contact, footer, modal, 404.

### Functional checks

- **Skip link:** first Tab focuses "Skip to content" at top of viewport.
- **Desktop nav:** clicking "Work" updates hash to `#work`, scrolls section under the header (`sectionTop 116`, `headerBottom 104`), sets active nav + `aria-current="location"`, adds scrolled header style. Mobile anchor scroll lands at `aboutTop 84` below `headerBottom 72`.
- **Mobile menu (390px):** opens to full width (`x 0, y 71, w 390, h 432`), all links ≥ 44px tall, closes via Escape, link click and backdrop; link click scrolls to the section.
- **Mobile carousel (390px):** track `scrollWidth 945` vs `clientWidth 328`; next button scrolls by one card (`scrollLeft 0 → 320`), prev becomes enabled, controls update dynamically.
- **Project modal:** opens as `role="dialog"` with `aria-modal="true"`, focus on close button, body scroll locked; Tab cycles between modal controls only (focus trap verified over 8 presses); Escape, backdrop click and close button each close it, focus returns to the originating card; titles/mailto correct for all three slots; fits the 390px viewport (`370 × 632` at `x 10, y 106`) without internal scrolling. The "Length" row stays hidden while a slot has no real `duration`.
- **Contact form:** empty submit blocked by native validation (name flagged invalid, focused); short message → error status "Please add your name, email and a short project note."; valid input → success status "Your email app should open now…" and mailto navigation is attempted. (Expected `net::ERR_ABORTED` in headless Chrome for the `mailto:` hand-off; no server involved.)
- **Resume:** link points to `/assets/resume/Suraj_Rajbhar_Resume.pdf`, `fetch()` returns HTTP 200, `application/pdf`, 107,401 bytes, `download` attribute set.
- **404:** unknown SPA path renders NotFound (`title "Page not found — Suraj Rajbhar"`, `h1 "This frame doesn't exist."`, back link `/`, no header, no overflow, no console errors); static `/404.html` renders the same design with no overflow.
- **Reduced motion:** with `prefers-reduced-motion: reduce`, all 21 reveal elements are visible (`opacity 1`), marquee and waveform animations compute to `none`.
- **WhatsApp button (13 widths, 320–1920px):** always inside the viewport (`132 × 46` at ≤ 360px, `148 × 50` above), 0 overlap with the footer links/email/phone/back-to-top at every width, 0 horizontal overflow added, hidden under the mobile-menu backdrop while the menu is open (backdrop receives the click instead), and clicking it in Chrome opened a new tab at `https://api.whatsapp.com/send/?phone=917796895759&text=Hi+Suraj…` (expected WhatsApp redirect from `wa.me`). Link has `target="_blank"`, `rel="noopener noreferrer"` and an `aria-label`.
- **Mobile layout details:** hero eyebrow (role pill + location) renders on a single row at 320–600px; About paragraphs left-aligned at ≤ 640px; form fields compute to 16px on mobile. Screenshots reviewed at 320, 390 and 1440 (top, contact, footer).
- **Console / network:** 0 console errors, 0 page errors, 0 bad HTTP responses. All images decoded (`naturalWidth > 0`) with non-empty `alt`; internal anchors all resolve to existing IDs; fonts Exo + Orbitron confirmed loaded.

### Known notes / limitations (honest)

- **No real project screenshots or videos exist yet** — the three work cards are intentionally labelled placeholder slots with abstract SVG artwork and a "Preview coming soon" modal. Nothing was fabricated.
- **Contact form is mailto-based** (static site, no backend). It opens the visitor's email client; it does not send or store messages server-side. A real form endpoint (Formspree/Web3Forms/Netlify Forms) can be added later if needed.
- **OG image URL is relative** until deployed; update it to the full domain (and add `canonical`/`og:url`) after going live. No canonical or `og:url` is set yet because no domain is known.
- **Sitemap** was not added because there is no production domain yet; add `sitemap.xml` after deployment if desired.
- The **404 React view** shows for any unknown path in-app, but a static host must be configured to serve the app (rewrite to `index.html`) for deep links; `public/404.html` covers default static-host 404 behavior.
- Browser support: modern evergreen browsers (uses CSS `clamp()`, `backdrop-filter` with fallback backgrounds, `overflow-x: clip`, `dvh` with px-compatible header). Very old browsers may lose blur/clip effects but content remains usable.
- Automated checks were run in Chrome (desktop + emulated mobile viewport). Safari, Firefox and real-device testing were not performed.

---

## Project structure

```
C:\Suraj\Suraj Portfolio
├─ index.html                  SEO head, JSON-LD, font preloads, noscript
├─ package.json                react, react-dom, vite, @vitejs/plugin-react
├─ vite.config.js              static build config (es2020, single CSS file)
├─ ASSETS_GUIDE.md             what to replace/add + how
├─ README.md                   this file
├─ public/
│  ├─ 404.html                 static 404 page
│  ├─ favicon.svg, site.webmanifest, robots.txt, og-cover.png
│  ├─ fonts/                   Exo + Orbitron variable woff2
│  └─ assets/                  profile, resume, projects, icons
└─ src/
   ├─ main.jsx                 React entry
   ├─ App.jsx                  layout, 404 route, reveal observer
   ├─ data/portfolio.js        ALL editable content (single source of truth)
   ├─ pages/NotFound.jsx       React 404
   ├─ components/
   │  ├─ Header.jsx, Hero.jsx, About.jsx, Marquee.jsx
   │  ├─ Work.jsx, ProjectCard.jsx, VideoModal.jsx
   │  ├─ Strengths.jsx, Experience.jsx, Contact.jsx, Footer.jsx
   │  ├─ WhatsAppButton.jsx     floating WhatsApp CTA (profile.whatsapp)
   │  └─ Logo.jsx, SectionHeading.jsx, Icons.jsx
   └─ styles/global.css        full design system + responsive rules
```

## Dependencies

- Runtime: `react`, `react-dom` only.
- Dev/build: `vite`, `@vitejs/plugin-react`.
- Nothing else. No Express, no router, no animation/icon/UI libraries.
