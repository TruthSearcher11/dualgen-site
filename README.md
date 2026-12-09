# DualGenAI unified storefront

This branch is the application source. It is not production.

`main` is unchanged and is still the GitHub Pages site.

## Run

```bash
npm ci
npm run dev
```

Production build:

```bash
npm run build
```

Deployment, rollback, and what is not connected yet: `docs/flagship/DEPLOYMENT.md`.

## Preserved site

The previous static site, including the working generator, is in `legacy-site/`. The storefront includes that generator in the application. Do not enable GitHub Pages on this branch.
