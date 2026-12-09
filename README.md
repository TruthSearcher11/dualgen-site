# DualGenAI commercial release candidate

Branch `commercial-release-v1`. Not production. `main` and https://dualgenai.com are unchanged.

This branch reconciles:

- `unified-storefront-v1` (`9176d9cdcdbe405dbf30e066821dab769f2949f4`) — the runnable application, with the previous static site kept in `legacy-site/`.
- `flagship-commercial-ecosystem` (`202d4440f12c7859225c218decdb2438178b4d9c`) — the commercial static homepage and the $397 page, kept in `static-commercial/`. The application source on that branch matched this app.

## Run

```bash
npm ci
npm run dev
```

## Railway

See `docs/flagship/RAILWAY.md` and `railway.toml`.

```bash
npm ci
npm run build
npm start
```

On Railway, `RAILWAY_ENVIRONMENT` selects the Node server. The Grok preview build still uses the Vercel preset when that variable is absent.

Do not enable GitHub Pages on this branch. Do not point the domain here until you authorize it.
