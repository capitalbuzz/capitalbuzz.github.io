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
assets/img/favicon-{dark,light}-bolt.svg  tab favicon bolts (Phosphor "lightning", MIT), transparent background.
                        Opposite of the site theme: dark (black) bolt on light, light (white) bolt on dark.
                        OS media-query link pair before JS; theme.js pins them to the chosen cb-theme
assets/img/favicon-{dark,light}-bolt-32.png/.ico  matching transparent 32px PNG and ICO fallbacks
apple-touch-icon.png (180), icon-192/512.png  home-screen icons (unchanged, opaque)
In-page bolt (navbar brand, hero): same Phosphor lightning silhouette with inner negative cutouts,
                        the C and B are inset copies of the bolt's own outline (8-unit margin, 11-unit stroke, fill-rule evenodd): the C runs along the upper half's short edge, long edge and step edge and is open toward the waist, the B is a closed inset loop of the lower half with a short tick that splits it into two bowls. Every letter edge is parallel to a bolt edge (-43.0, -11.3 or +69.4 deg from vertical). Tab favicons stay plain.
site.webmanifest        minimal manifest (icons 192/512)
assets/fonts/           Inter (body) and Oxanium (titles), self-hosted
```

## Add a section
1. Publish the new page (for example a repo `capitalbuzz/<name>` served at /<name>/).
2. Add `{ label: "Name", href: "/<name>/" }` to `SECTIONS` in `assets/js/nav.js`. Also add it to the `<ul id="section-list">` fallback in `index.html`.
3. On every non-landing (section) page, make the header title and bolt link to the landing page, `href="/"` (https://capitalbuzz.github.io/).
4. Branch, PR, squash-merge. Never force-push or commit straight to `main`.
