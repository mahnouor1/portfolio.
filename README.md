# Mahnoor Umar · portfolio

Plain HTML + CSS + a small vanilla JS file. No build step.

```
index.html   page structure, hero text, services, stack, testimonial, contact
styles.css   all styles; colours and fonts are tokens at the top (:root)
main.js      PROJECTS and EXPERIENCE arrays at the top, layout code below
assets/      photo, project screenshots, CV
```

## Common edits

**Replace the photo**
1. Save a portrait at 4:5 (for example 800 × 1000 px).
2. Export it as `assets/mahnoor.jpg` and `assets/mahnoor.webp`. Keep each under 200 KB.
3. If the size is not 579 × 724, update `width` and `height` on the `<img>` in the hero in `index.html` (and the `og:image:width/height` tags).

**Add a project**
1. Put a screenshot in `assets/projects/` (WebP, about 1400 px wide).
2. In `main.js`, copy a block in `PROJECTS`, paste it where you want it, and edit the text. The comment above the array lists every field.
3. Projects without an image show a typographic placeholder automatically.

**Add your CV**: save it as `assets/Mahnoor-Umar-CV.pdf`.

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Deploy

Vercel serves this folder as a static site (no framework, no build command). Push to `main` and Vercel redeploys.

After the first deploy, put the full site URL into the `og:image` tag in `index.html` (for example `https://your-site.vercel.app/assets/mahnoor.jpg`) so LinkedIn and WhatsApp previews show the photo.
