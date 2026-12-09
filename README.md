# dualgen-site
DualGen — free prompt and hook generator at dualgenai.com

## Cloudflare Pages Deployment

This branch is configured for Cloudflare Pages.

**Build command:** `npm run build`

**Build output directory:** `.`

**Root directory:** `/`

The build script (`decode-assets.sh`) decodes all `*.b64` binary assets into their original formats before deployment.

### Wrangler configuration
See `wrangler.toml` for Cloudflare Pages settings.
