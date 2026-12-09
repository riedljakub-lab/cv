# Jakub Riedl · portfolio and CV

A bilingual (English by default, Czech on switch) one-page portfolio.
Plain HTML, CSS and JavaScript. No framework, no build step, no trackers.

Live at **https://riedljakub-lab.github.io/** once GitHub Pages is on (see below).

## Files

```
index.html          the page (English copy is baked in for crawlers and no-JS)
404.html            branded "page not found"
assets/content.js   ALL visible text, in `en` and `cs`
assets/main.js      rendering, language switch, menu, copy e-mail, print
assets/styles.css   design system, layout, print stylesheet
assets/fonts/       Bricolage Grotesque, Geist, Geist Mono (self-hosted woff2)
assets/photo.jpg    your portrait (square, about 640×640 or larger)
assets/og-en.png    social preview images, 1200×630
assets/og-cs.png
assets/favicon.svg
cv/Jakub_Riedl_CV_EN.pdf
cv/Jakub_Riedl_CV_CZ.pdf
tools/              optional helper scripts (Node 18+)
```

## Editing text

1. Open `assets/content.js`. English is under `en`, Czech under `cs`, with the same keys.
2. Change the text and save. The site renders from this file, so the change is live after you push.
3. Optional but recommended, if you have Node installed:

   ```bash
   node tools/check-content.mjs   # checks en and cs have the same keys
   node tools/prerender.mjs       # refreshes the static English copy in index.html
   ```

   The second command keeps the version that search engines and no-JS visitors see in sync.
   Skipping it doesn't break anything. Those visitors just see the older English copy.

Tips:

- **Removing things:** delete a whole object from both languages, for example one case study from `work`. To drop the "At a glance" strip, empty `glance` in both languages (`glance: []`) and delete `glance,` from the list in `renderMain` in `main.js`.
- **Czech numbers:** put a non-breaking space between a number and `%`, and in thousands. In `content.js` write it as `\u00a0`, for example `"+28\u00a0%"` or `"1\u00a0800"`. The "At a glance" numbers format themselves.
- **Fact flags:** `verify: true` on an item adds an `<!-- VERIFY -->` comment in the HTML. Remove the flag once you've checked the fact.
- **Last updated:** change `meta.updated` (format `YYYY-MM`) in both languages.
- **Meta tags:** the English title, description and OG tags in the `<head>` of `index.html` are static. If you change them in `content.js`, change them there too.

## Swapping the CV PDFs

Replace the files in `cv/` and keep the same names:

- `cv/Jakub_Riedl_CV_EN.pdf`
- `cv/Jakub_Riedl_CV_CZ.pdf`

If you rename them, update `meta.cv` in both languages in `content.js` and the `href` of the nav button in `index.html`.

## Photo

Put a square JPEG at `assets/photo.jpg`. Until it exists, the circle shows a "JR" monogram.

## Turning on GitHub Pages

1. Push this folder to a repository named `riedljakub-lab.github.io`.
2. On GitHub go to **Settings → Pages**.
3. Under "Build and deployment" choose **Deploy from a branch**, branch **`main`**, folder **`/ (root)`**, and save.
4. After a minute the site is at https://riedljakub-lab.github.io/.

The `.nojekyll` file tells GitHub to serve the files as they are.

If you use a different repository name, the site lives at `https://riedljakub-lab.github.io/<repo>/`. Then update the absolute URLs (canonical, hreflang, `og:image`, JSON-LD) in `index.html`, `robots.txt` and `sitemap.xml`, and the `/assets/...` paths in `404.html`.

## Links

- Czech version: `https://riedljakub-lab.github.io/?lang=cs`
- The language choice is remembered only after a visitor clicks the toggle. The browser language is never used.
