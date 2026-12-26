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

## Production and previews

This repository restores the source and assets of production Worker version
`6075d325-ee78-4d02-9037-1d055d8ba953`. Keep Node.js 22 and build with
`pnpm install --frozen-lockfile` followed by `pnpm build`.

Run `pnpm preview --host 127.0.0.1` for local inspection.

Cloudflare Workers Builds is connected to `main`: merging a PR automatically
builds the site and runs `npx wrangler deploy` against `dinxlabs-website`.
GitHub Actions validates the build but does not deploy. The package name and
default Wrangler target are production identities; do not run a default deploy
from an unapproved branch. Existing domain routes remain managed in Cloudflare.

Automatic branch builds use `npx wrangler preview` and the empty `previews`
block. They do not inherit production bindings or receive production traffic.

For the separate public review Worker, use
`pnpm dlx wrangler deploy --env review --dry-run` first, then
`pnpm dlx wrangler deploy --env review` only after verifying the target.
That environment targets `dinxlabs-website-preview-6075d325` and declares no
custom-domain routes or production bindings.

The existing `/dinxadm/` source is retained but its CMS authentication is not
configured. Those files were not part of the recovered production deployment.

## Routes

- `/` and `/pt-br/` — Português (Brasil)
- `/pt-pt/` — Português (Portugal)
- `/es/` — Español
- `/en-us/` — English (United States)
