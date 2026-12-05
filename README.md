# Nikhil Teltumbade · Portfolio

Personal portfolio site built with `godrix-ui` (Interceptor theme), React and Vite.

`godrix-ui` is private: it is installed from the sibling folder `../Component Library` (`file:` dependency; `.npmrc` sets `install-links=true` so it is copied, not linked). Run `npm install` again after changing the library.

**Deploying:** GitHub can't install the private library, so build here: `npm run build` copies the finished site to the repo root (`index.html`, `assets/`). Commit and push; Pages serves it as it is. The source page is `app.html` (dev server: http://localhost:5190).

```bash
npm install
npm run dev      # http://localhost:5190
npm run build    # static site in dist/ (works from any host or sub-folder)
```

- **Change words, projects, services or links:** `src/content.ts` (everything on the page comes from there).
- **Layout:** `src/App.tsx`. **Styles:** `src/site.css` (theme tokens only, no raw colours).
- **Switch theme:** change `interceptor` in `src/main.tsx`, `src/App.tsx` and `index.html`, and swap the `Ic*` kit components for the new theme's kit.

Deploy `dist/` to any static host (Netlify, Vercel, Cloudflare Pages, S3, nginx).

## On godrixmobility.com (`nikhil-teltumbade.html`)

```bash
npm run build:godrix     # writes into ../Godrix Website
```

This pre-renders the page to HTML (so search engines read every word) and writes:

- `Godrix Website/nikhil-teltumbade.html`: only the content between the site's header and footer markers (`<!--/ga-a:head-->` … `<!--ga-a:foot-->`) plus one stylesheet and one script tag. Title, meta, canonical and JSON-LD stay; GitHub and the engineering topics are added to the JSON-LD.
- `Godrix Website/assets/portfolio/`: `portfolio.js`, `portfolio.css` and the CV.

The Godrix version follows the site's rules: Godrix navy / steel-blue / coral and Mona Sans (`src/godrix.css`, plus a colour map in `scripts/build-godrix.mjs`), no prices, no SkillNova, "Book a free audit" instead of email buttons. Then deploy the site as usual (pull, then push to `main`).
