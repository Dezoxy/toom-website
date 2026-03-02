toomhorvath-site
=================

Static Astro site for [toomhorvath.com](https://toomhorvath.com/). The current build is not a generic personal landing page anymore: the homepage is now a single-screen homelab control panel that mirrors the live topology, routing, and service layout from the separate homelab repo.

Current State
-------------
- `/` renders a custom "mission control" dashboard for the homelab.
- `/404` renders a custom not-found page with the same theme system and site chrome.
- The site is built with Astro and outputs static files only. There is no server runtime and no client framework bundle.

Homepage (`/`)
--------------
`src/pages/index.astro` contains the entire homepage as one Astro page with inline data and styling.

What it currently shows:
- `11` compute surfaces in the node register (host, VMs, and LXCs).
- `13` published routes exposed through Cloudflare + Traefik.
- `8` media-stack services presented as clickable cards.
- A host-owned storage model for `/srv/media`, `/srv/appdata`, and the torrent staging SSD.
- An operating flow that reflects the current provisioning model: Terraform, Ansible, and observability services.

Behavior:
- Theme mode cycles through `system`, `light`, and `dark`.
- Theme preference is stored in `localStorage` under `th-theme-mode`, with fallback support for the legacy `th-theme` key.
- `?theme=light` or `?theme=dark` forces the rendered theme from the URL.
- `?captureLabel=...` overrides the page title during design-capture flows.
- The page loads Figma's HTML-to-design capture script for capture/export workflows.

Custom 404 (`/404`)
-------------------
`src/pages/404.astro` is a separately maintained page, not a shared layout.

It currently includes:
- A custom animated welcome overlay.
- A theme toggle with the same `system` / `light` / `dark` behavior and storage keys as the homepage.
- `noindex`, `nofollow`, and `noarchive` robots directives.
- A Terms dialog and "Last updated" footer metadata.
- A small DOM cleanup script that removes injected vendor badge elements without hardcoding the vendor name directly.

Tech Stack
----------
- Astro `5.x`
- TypeScript for tooling only
- Plain Astro pages with inline HTML, CSS, and small client-side scripts
- Static output published from `dist`

Local Development
-----------------
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Build the production output:
   ```bash
   npm run build
   ```
4. Preview the built site locally:
   ```bash
   npm run preview
   ```

Deployment
----------
The site is configured with `site: 'https://toomhorvath.com'` in `astro.config.mjs` and builds to `dist/`.

Any static host will work:
- Cloudflare Pages
- GitHub Pages
- Netlify
- S3 or similar object storage + CDN

Maintenance Notes
-----------------
- Homepage content is hardcoded in `src/pages/index.astro` through inline arrays (`nodes`, `routedApps`, `mediaServices`, `storageZones`, `signalPath`).
- If the homelab topology changes, update those arrays and the explanatory copy in the same file.
- Theme logic exists in both `src/pages/index.astro` and `src/pages/404.astro`; keep them in sync when changing theme behavior, storage keys, or URL overrides.
- The homepage footer references the local homelab repo path as the concept source. That infrastructure repo is not included here.
- The 404 page keeps its own Terms copy and "Last updated" timestamp; update both together when revising that page.

License
-------
This repository is maintained privately for toomhorvath.com. No public license is granted.
