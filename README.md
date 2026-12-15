line1
  indented {
}
# Telugu Community Hamburg e.V. – static website

Lightweight rebuild of telugucommunityhamburg.de with **Vite + React + React Router**.
Builds to plain static files (`dist/`) — ready for Netlify.

## 1. Run locally

```bash
npm install
npm run fetch-assets   # one-time: copies all photos/videos from the old site into public/media
npm run dev            # http://localhost:5173
```

> Images that are missing show a warm placeholder, so the site still looks fine before you fetch assets.

## 2. Deploy to Netlify

**Option A – Git (recommended)**
1. Push this folder to a GitHub/GitLab repo.
   Netlify runs `npm run fetch-assets` before every build, so photos/videos are pulled from the
   old site (or, once the domain has moved, from the previous Netlify deploy). For full independence,
   commit the files in `public/media` to the repo at some point.
2. Netlify → *Add new site → Import an existing project* → pick the repo.
3. Settings are read from `netlify.toml` (build `npm run build`, publish `dist`). Click **Deploy**.

**Option B – Drag & drop**
```bash
npm run build
```
Drag the `dist/` folder onto https://app.netlify.com/drop.

Then in Netlify → *Domain management*, add `telugucommunityhamburg.de` and update your DNS.

## 3. Membership form
The membership form uses **Netlify Forms** — no backend needed. Submissions appear in
Netlify → *Forms → membership*. Turn on email notifications under *Forms → Settings & usage → Form notifications*.
(The form only submits on Netlify, not on `npm run dev`.)

## 4. Editing content
Almost everything lives in **`src/data/site.js`**:

| What | Where |
|---|---|
| Contact details, social links | `ORG` |
| Home slideshow | `HERO_SLIDES` |
| Ticket / promo banner (set `null` to hide) | `PROMO` |
| Events | `EVENTS` |
| Year-by-year calendar | `CALENDAR` |
| Board members | `LEADERSHIP` |
| Gallery photos & videos | `GALLERY_IMAGES`, `GALLERY_VIDEOS` |

Add new images/videos to `public/media/` and reference them as `/media/filename.jpg`.
Longer page text is in `src/pages/*.jsx`. Colours are CSS variables at the top of `src/styles.css`.

## Structure
```
src/
  data/site.js        ← content
  components/         Header, Footer, Carousel, Media (Img, Lightbox, PageHeader), Contact
  pages/              Home, About, Membership, Gallery, Events, Calendar, Leadership, Temple, Contact
  styles.css
public/media/        images & videos
netlify.toml          build + SPA redirect
scripts/fetch-assets.mjs
```
