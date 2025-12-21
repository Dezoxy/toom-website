toomhorvath-site
=================

Lightweight personal landing page for [toomhorvath.com](https://toomhorvath.com/). The site is an Astro build that outputs static HTML while keeping the footprint minimal.

Features
--------
- Animated welcome overlay that fades after two seconds and respects reduced-motion preferences.
- Atmospheric gradient background with adaptive light/dark palettes and responsive typography.
- Inline terms bubble and metadata block anchored with mobile safe-area support.
- Bolt watermark scrubber rewritten without explicit vendor references.

Local Development
-----------------
1. Install dependencies once:
   ```bash
   npm install
   ```
2. Start the dev server with hot reload:
   ```bash
   npm run dev
   ```
3. Open the printed `http://localhost:4321` URL to preview changes.

Deploying
---------
The project outputs static files to `dist`. Deploy by running `npm run build` and publishing the `dist` folder (Cloudflare Pages, GitHub Pages, S3, etc.).

Housekeeping
------------
- Terms copy and last-updated stamp live inline in `src/pages/index.astro` and `src/pages/404.astro`; update both when content changes.
- The watermark removal script targets dynamically assembled selectors to avoid leaking vendor names—keep that pattern if extending.

License
-------
This repository is maintained privately for toomhorvath.com. No explicit license is provided.
