# Railway

This host is not live. Nothing here changes dualgenai.com, DNS, or `main`.

## What the release candidate expects

Railway sets `RAILWAY_ENVIRONMENT`. The Vite build then uses the Nitro `node` preset instead of the Grok preview's Vercel preset. `NITRO_PRESET` overrides that if you set it.

| Setting | Value |
| --- | --- |
| Build | `npm ci && npm run build` |
| Start | `npm start` |
| Health check | `GET /health` |
| Port | `PORT` from Railway. The process binds `0.0.0.0`. |
| Node | 22 or newer |

`railway.toml` records the same commands. The Grok preview build is unchanged when those Railway variables are absent: it still uses the Vercel preset.

## Environment

Copy `.env.example`. Do not commit real values.

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | For a persistent Postgres | node-postgres. `npm start` runs `scripts/migrate.mjs` first. There is no application table yet, so this does not store inquiries. |
| `PGLITE_DATA_DIR` | Only if you are not using Postgres | Directory for the embedded database. Mount a Railway volume on that path. Without it, PGLite stays in memory and is wiped on restart. |
| `VITE_AUTH_ENABLED` | No | Leave unset or `false`. Do not turn auth on for this launch. |
| Stripe, MailerLite, CRM | No | Do not add them until you authorize payments and an inbox. |

`/health` does not query the database. A ready process is not proof that mail or payments work. They are still not connected.

## Remaining before a real deploy

1. Create the Railway service from branch `commercial-release-v1`. Do not connect the domain.
2. Add Postgres only if you want a durable database. Inquiries are still not saved.
3. Confirm `GET /health` returns `{"ok":true}` on the Railway URL.
4. Leave dualgenai.com on GitHub Pages `main` until you explicitly cut over.
