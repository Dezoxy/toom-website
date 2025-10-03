toomhorvath-site
=================

Lightweight personal landing page for [toomhorvath.com](https://toomhorvath.com/). The site is a static HTML build with a Vite dev workflow and focuses on a polished first impression while keeping the footprint minimal.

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
3. Open the printed `http://localhost:5173` URL to preview changes.

Static Preview
--------------
If you prefer not to run Vite, open `index.html` directly in a browser or serve the folder via a simple HTTP server (e.g. `npx serve .`).

Deploying
---------
The project outputs static files only (`index.html`, `404.html`). Deploy by copying these files to any static host (GitHub Pages, Vercel static export, S3, etc.). The welcome overlay and terms bubble do not require server-side support.

Housekeeping
------------
- Terms copy and last-updated stamp live inline in both HTML files; update both when content changes.
- The watermark removal script targets dynamically assembled selectors to avoid leaking vendor names—keep that pattern if extending.

License
-------
This repository is maintained privately for toomhorvath.com. No explicit license is provided.
