# toomhorvath.com

Personal landing page for **toomhorvath** — an independent IT systems builder.
A single, premium dark page built with Next.js and deployed as a static site to
Cloudflare Pages.

## Stack

- **Next.js 16** (App Router), exported as a static site (`output: 'export'`)
- **React 19**
- **Tailwind CSS v4** — theme is CSS-based in `app/globals.css` (no `tailwind.config`)
- A handful of **shadcn/ui** primitives (`components/ui/`)
- Fonts: **Instrument Serif** (display), **Instrument Sans** (body), **JetBrains Mono** (labels)
- Package manager: **pnpm**

No backend, no database, no third-party services. The contact form composes a
`mailto:` to `me@toomhorvath.com` and opens the visitor's own mail client.

## Structure

- `app/page.tsx` — English route (`/`); `app/hu/page.tsx` — Hungarian route (`/hu`).
  Both render the shared `components/site/landing.tsx` with a locale + dictionary.
- `app/layout.tsx` — fonts, base metadata, dark theme wrapper (`<html class="dark">`)
- `app/globals.css` — theme tokens (near-black + restrained copper accent) and utilities
- `components/site/*` — the sections: `header`, `hero`, `pipeline`, `what-i-build`,
  `architecture`, `good-fit`, `contact`, `footer`, plus the `background` grid layer
- `components/site/i18n.ts` — **all page copy lives here**, for both locales (`en`, `hu`).
  Edit content here, not in the JSX.
- `components/site/site-data.ts` — locale-independent constants (contact email).
- `components/ui/*` — shadcn primitives in use (button, input, textarea, label, separator)

## Languages

The site ships in English (default, at `/`) and Hungarian (at `/hu`). The header
language selector links between the two routes. To add or edit copy, update the
`en` / `hu` dictionaries in `components/site/i18n.ts`. To add a third language,
add a locale to that file and create `app/<locale>/page.tsx` mirroring `app/hu`.

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # static export -> ./out
```

## Deploy (Cloudflare Pages)

Connected to GitHub `Dezoxy/toom-website`, branch `main`. Every push to `main`
triggers a build and deploy.

Build settings (Cloudflare dashboard → the Pages project → Settings → Build):

| Setting                | Value                          |
| ---------------------- | ------------------------------ |
| Framework preset       | Next.js (Static HTML Export)   |
| Build command          | `npx next build`               |
| Build output directory | `out`                          |
| Production branch       | `main`                         |

Node version is pinned to `22` via `.node-version`. No environment variables required.

## Previous site

The earlier Astro "homelab mission control" site is preserved at the git tag
`astro-archive` and can be recovered with `git checkout astro-archive`.
