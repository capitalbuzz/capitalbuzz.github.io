# CapitalBuzz

Landing page for https://capitalbuzz.github.io/ (static, no build step). Section pages live in their own repos, for example `capitalbuzz/stocks` at /stocks/.

## Layout
```
index.html              landing page: bolt hero + left sidebar of section links (desktop: collapsible to a slim rail, the bolt in the rail expands it; phones: drawer)
404.html                themed not-found page
robots.txt  .nojekyll
assets/css/site.css     styles. Red theme: one red scale (OKLCH hue 24.1, --red-50..--red-900); accent red-600 #d00025 (light) / red-500 #ff2b3c (dark); light theme is soft grey (#f3f4f6 page, #fafbfc surfaces); only the top bar and sidebar edges glow (lightsaber), see the saber-* tokens: hairline core (0.5px on 2x screens) and a smooth one-sided gradient halo reaching 26px (--saber-reach)
assets/js/theme.js      light/dark theme (localStorage "cb-theme", shared with /stocks)
assets/js/nav.js        section list (SECTIONS) in the sidebar/drawer + desktop sidebar collapse (localStorage "cb-sidebar")
assets/js/redirect.js   sends old /#current and /#YYYY-MM-DD links to /stocks/
assets/img/favicon-{dark,light}-bolt.svg  tab favicons: the C/B monogram bolt (hinted small-size path), transparent background.
                        Red in both themes, each matching that theme's accent: favicon-dark-bolt (shown in light theme) = red-600 #d00025, favicon-light-bolt (shown in dark theme) = red-500 #ff2b3c.
                        OS media-query link pair before JS; theme.js pins them to the chosen cb-theme
assets/img/favicon-{dark,light}-bolt-32.png/.ico  matching transparent 32px PNG and ICO (16/32/48) fallbacks; the 16px ICO frame is the solid bolt silhouette (letters are illegible at 16px)
apple-touch-icon.png (180), icon-192/512.png  home-screen icons: red-600 monogram on an opaque soft-grey tile (#f3f4f6)
In-page bolt (navbar brand, hero): same Phosphor lightning silhouette with inner negative cutouts,
                        the C and B are inset copies of the bolt's own outline (even stroke with optical correction on the flatter edges), built on a keyline grid: margin = 3/4 stroke, C/B gap = 4/3 stroke, corner radii proportional to the stroke, every terminal cut parallel to the long edges on shared keylines, whole mark optically centred (ink centroid at 128,128). The navbar bolt uses a hinted small-size path (same silhouette, heavier inset) and the hero uses the full-detail path. Every letter edge is parallel to a bolt edge. Tab favicons use the same monogram bolt, in red.
site.webmanifest        minimal manifest (icons 192/512)
assets/fonts/           Inter (body) and Oxanium (titles), self-hosted
```

## Add a section
1. Publish the new page (for example a repo `capitalbuzz/<name>` served at /<name>/).
2. Add `{ label: "Name", href: "/<name>/" }` to `SECTIONS` in `assets/js/nav.js`. Also add it to the `<ul id="section-list">` fallback in `index.html` (the sidebar on desktop, the drawer on phones).
3. On every non-landing (section) page, make the header title and bolt link to the landing page, `href="/"` (https://capitalbuzz.github.io/).
4. Branch, PR, squash-merge. Never force-push or commit straight to `main`.

## Collapsible sidebar (desktop)
On desktop (768px and wider) the left sidebar can collapse to a slim 60px rail that keeps the vertical saber edge. The chevron button at the top of the expanded sidebar (`.side-collapse`, "Collapse sidebar") collapses it. The C/B bolt at the top of the rail (`.rail-expand`, "Expand sidebar") expands it. The rail shows only the bolt, no section links. The state is saved in localStorage `cb-sidebar` and applied before first paint by the inline script in `<head>`. The hero re-centers in the space beside the sidebar or rail. Phones keep the menu button and drawer; the rail is desktop only.

## Shared nav buttons (standing rule)
Nav buttons share one style across sites; change both together. Navbar links are text links with a red underline, not pills. The stocks report/date links and the landing sidebar section links use the `.nav-btn` class; the theme toggle on both sites and the landing menu button use `.nav-icon-btn`. Both classes and the `--nav-*` tokens live in the `SHARED NAV BUTTONS` block of `assets/css/site.css`, which is identical in `capitalbuzz/capitalbuzz.github.io` and `capitalbuzz/stocks`. Rest: muted text, no underline. Hover: ink text and a softer, shorter red underline. Focus (keyboard): 2px `--focus` outline. Current (`aria-current="page"`): ink text and a full red underline in the accent (`--nav-line`, #d00025 light / #ff2b3c dark) with a tiny red radiant (`--nav-line-glow`). Size: 32px on desktop, 44px on phones and touch screens.
