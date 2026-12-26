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

## Production-equivalent preview

This branch restores the source and assets of production Worker version
`6075d325-ee78-4d02-9037-1d055d8ba953`. Keep Node.js 22 and build with
`pnpm install --frozen-lockfile` followed by `pnpm build`.

Run `pnpm preview --host 127.0.0.1` for local inspection.

`wrangler.toml` targets the separate Worker
`dinxlabs-website-preview-6075d325`, with no custom-domain routes or production
bindings. Do not change its name to `dinxlabs-website` or add `dinxlabs.org`
routes. The package name also uses this preview identity because the Cloudflare
CLI can infer its target from `package.json` instead of `wrangler.toml`.
GitHub Actions only validates the build; production must not be replaced by
publishing this branch.

The empty `previews` block enables Cloudflare Workers Builds' branch-preview
command without adding production bindings or domain routes.

The existing `/dinxadm/` source is retained but its CMS authentication is not
configured. Those files were not part of the recovered production deployment.

## Routes

- `/` and `/pt-br/` — Português (Brasil)
- `/pt-pt/` — Português (Portugal)
- `/es/` — Español
- `/en-us/` — English (United States)
