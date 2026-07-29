# toomhorvath Website

Minimal under-construction landing page using a hosted Spline scene.

Live: https://toomhorvath.com

## Development

```sh
npm install
npm run vite:dev
```

## Build

```sh
npm run build
```

## Cloudflare Deploy

```sh
npm run deploy
```

Validate the Cloudflare deployment without publishing:

```sh
npm run check
```

The page embeds the Spline scene from `prod.spline.design` and loads the Spline viewer from `unpkg.com`, so those services must be reachable at runtime.

## Previous site

The earlier Next.js "premium dark" landing page is preserved in git history before this commit and can be recovered with `git log` / `git revert` if needed.
