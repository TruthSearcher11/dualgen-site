# DualGenAI commercial release candidate

Branch `cloudflare-commercial-v1` is the Cloudflare Pages build of `commercial-release-v1`. Not the live domain. `main` and https://dualgenai.com are unchanged. Existing branches were not overwritten.

## Cloudflare Pages

See `docs/flagship/CLOUDFLARE.md`.

```bash
npm ci
npm run build:cloudflare
```

| Setting | Value |
| --- | --- |
| Production branch | `cloudflare-commercial-v1` |
| Build command | `npm ci && npm run build:cloudflare` |
| Output directory | `dist` |
| Node | 22 |
| Custom domain | Do not attach `dualgenai.com` |

## Railway

See `docs/flagship/RAILWAY.md` and `railway.toml`. The Railway path is unchanged on `commercial-release-v1`.

Do not enable GitHub Pages on this branch. Do not point the domain here until you authorize it.
