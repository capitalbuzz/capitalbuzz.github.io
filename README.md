# CapitalBuzz

Landing page for https://capitalbuzz.github.io/ (static, no build step). Section pages live in their own repos, for example `capitalbuzz/stocks` at /stocks/.

## Layout
```
index.html              landing page: bolt hero + left section nav
404.html                themed not-found page
robots.txt  .nojekyll
assets/css/site.css     styles
assets/js/theme.js      light/dark theme (localStorage "cb-theme", shared with /stocks)
assets/js/nav.js        section list (SECTIONS) + mobile drawer
assets/js/redirect.js   sends old /#current and /#YYYY-MM-DD links to /stocks/
assets/img/favicon.svg  bolt icon, SVG with light/dark media query (Phosphor "lightning", MIT)
assets/img/favicon-32.png, apple-touch-icon.png (180), icon-192/512.png  raster fallbacks rendered from the SVG
favicon.ico             16/32/48 fallback for browsers that request /favicon.ico
site.webmanifest        minimal manifest (icons 192/512)
assets/fonts/           Inter (body) and Space Grotesk (titles), self-hosted
```

## Add a section
1. Publish the new page (for example a repo `capitalbuzz/<name>` served at /<name>/).
2. Add `{ label: "Name", href: "/<name>/" }` to `SECTIONS` in `assets/js/nav.js`. Also add it to the `<ul id="section-list">` fallback in `index.html`.
3. On every non-landing (section) page, make the header title and bolt link to the landing page, `href="/"` (https://capitalbuzz.github.io/).
4. Branch, PR, squash-merge. Never force-push or commit straight to `main`.
