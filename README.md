# Mahnoor Umar · portfolio

Plain HTML + CSS + a small vanilla JS file. No build step.

```
index.html   hero, clients, badges, experience, stack, contact
styles.css   all styles; colours and fonts are tokens at the top (:root)
main.js      PROJECTS array at the top, layout code below (work grid, contour background, name block, lightbox)
assets/      photo, project screenshots, CV
```
## Project Status

This project is actively maintained.

## Features

- Easy to use
- Simple setup
- Clean and intuitive interface

## Common edits

**Replace the photo**
1. Remove the background from your new photo (transparent PNG, at least 900 px tall, cropped tight).
2. Save it as `assets/mahnoor-cutout.png`, plus a WebP copy `assets/mahnoor-cutout.webp` (about 1000 px wide).
3. If the size changes, update `width` and `height` on the hero `<img>` in `index.html`.
If the cutout is missing, the page falls back to `assets/mahnoor.jpg` in a plain circle.

**Add a project**
1. Put a screenshot in `assets/projects/` (WebP, about 1400 px wide).
2. In `main.js`, copy a block in `PROJECTS`, paste it where you want it, and edit the text. The comment above the array lists every field.
3. Set `imageSize` to the real pixel size: screenshots much taller than the 16:10 frame scroll on hover, very wide ones are shown whole, the rest zoom slightly.
4. The first two projects get the large cards. Projects without an image show a typographic panel with the title.

**Instagram reels**: video files live in `public/reels/` (see the README there for the ffmpeg commands). Titles, view counts, links and which cards show (`ready`) are in the `REELS` array in `main.js`.

**Background lines**: tune `contour()` in `main.js` (`LEVELS`, `SCALE`, `RADIUS`, colours `INK`/`GOLD`).

**Update your CV**: replace `assets/Mahnoor-Umar-CV.pdf`.

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Deploy

Vercel serves this folder as a static site (no framework, no build command). Push to `main` and Vercel redeploys.

The share image (`og:image`) points at https://mahnoor.cloudordinate.com/og.jpg. A copy is in `assets/og.jpg`.
