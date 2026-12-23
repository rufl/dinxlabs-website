# DINX Labs website

Astro static site for DINX Linux, written for a Brazilian Portuguese-first audience with PT-PT, Spanish and English routes.

## Local development

```sh
pnpm install
pnpm dev
```

## Build

```sh
pnpm build
```

Cloudflare Workers Builds settings:

- Connected repository: `rufl/dinxlabs-website`, branch `main`
- Build command: `pnpm build`
- Deploy command: `npx wrangler deploy`
- Node.js version: `22`

The site is static. `wrangler.toml` deploys `dist` as Worker static assets; it does not need a server adapter or a Pages project.

## Routes

- `/` — Português (Brasil)
- `/pt-pt/` — Português (Portugal)
- `/es/` — Español
- `/en/` — English
