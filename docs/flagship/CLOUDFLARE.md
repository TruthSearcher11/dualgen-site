# Cloudflare Pages

This file is the deploy contract for branch `cloudflare-commercial-v1`.

It does not change `main`, `commercial-release-v1`, or any other existing branch.
It does not attach `dualgenai.com`. The live domain stays on GitHub Pages from `main`.

Baseline: `commercial-release-v1` at `a55115e825b3b223ae9873708451cadf4f2138a0`.

The Pages project `dualgen-site` (`https://dualgen-site.pages.dev`) was serving the older Intelligence Vault static storefront. This branch replaces that output with the commercial TanStack Start app: website reconstruction, Intelligence OS, digital products, inquiry, and the original generators. Black `#070908`, fluorescent green `#c6f135`.

## Exact settings

Use the existing Pages project. Do not create a second project that claims the custom domain.

| Setting | Value |
| --- | --- |
| Git repository | `TruthSearcher11/dualgen-site` |
| Production branch | `cloudflare-commercial-v1` |
| Framework preset | None |
| Build command | `npm ci && npm run build:cloudflare` |
| Build output directory | `dist` |
| Root directory | `/` |
| Node | `22` (`.node-version`) |
| Deploy command | none — Pages publishes `dist` after the build |

`npm run build:cloudflare` sets `VITE_AUTH_ENABLED=false` and `NITRO_PRESET=cloudflare-pages`. Nitro writes `dist/_worker.js` (the SSR worker, including the inquiry server function and `GET /health`) plus the static assets. Do not set the output directory to `.output` or `public`.

Environment variables (Pages → Settings → Variables). Build and runtime.

| Name | Value | Required |
| --- | --- | --- |
| `NODE_VERSION` | `22` | Yes, if the dashboard ignores `.node-version` |
| `VITE_AUTH_ENABLED` | `false` | Yes |
| `NITRO_PRESET` | `cloudflare-pages` | No. The build script already sets it |
| `INQUIRY_WEBHOOK_URL` | `https://…` endpoint you control | No. Leave unset until an inbox exists |

Do not set `DATABASE_URL` on this project. Do not set Stripe, MailerLite, or CRM secrets in the repository.

Do not add a custom domain. Do not add a `CNAME` file. `dualgenai.com` stays where it is.

## What the worker serves

- `/` commercial ecosystem (not the old vault homepage)
- `/services/website-reconstruction` and `/services/website-quick-fix`
- `/os` Intelligence OS, `/industries/*`, `/software/*`, `/intelligence/*`
- `/marketplace/*` and `/books` digital products
- `/inquire` plus the inquiry form on service and product pages
- Original generators: `/generator`, `/tools/*`, and the legacy hook/prompt paths
- `GET /health` → `{"ok":true}`

Without `INQUIRY_WEBHOOK_URL`, a valid form is checked and then refused. Nothing is emailed or stored. With an `https://` webhook, the worker `POST`s JSON and only then shows that the channel accepted it.

## Rollback

In the Pages project, set the production branch back to the branch that produced the current `dualgen-site.pages.dev` storefront. Do not point `dualgenai.com` at this branch as part of that rollback.
