# Deployment

Production website https://dualgenai.com is GitHub Pages from branch `main` only (`.github/workflows/pages.yml` in that repository). This flagship was not merged and was not deployed over that site.

## Cloudflare Pages

`cloudflare-commercial-v1` is the Pages build of this baseline. Settings, output directory, and the explicit ban on attaching `dualgenai.com` are in `CLOUDFLARE.md`. Do not switch the live domain as part of that branch.

## What is running

The flagship is a TanStack Start application. It is not a drop-in replacement for the static HTML site. Publishing it means hosting this app and only then pointing the domain at it, after you authorize that cutover.

## Branch

Release candidate: `commercial-release-v1`.

It contains the runnable application from `unified-storefront-v1` and the commercial static pages from `flagship-commercial-ecosystem` (`static-commercial/`). Railway instructions are in `RAILWAY.md`. Cloudflare instructions are in `CLOUDFLARE.md`.

Do not enable GitHub Pages on this branch. Do not push it to `main`. Do not point dualgenai.com at it.

## Do not

- Do not push this work to `main`.
- Do not paste Stripe keys, MailerLite secrets, or CRM tokens into the repository.

## When you authorize a launch

1. Confirm the commit SHA on `cloudflare-commercial-v1` or `commercial-release-v1`.
2. Map the old `.html` URLs to the new paths. Clean paths already exist without `.html`.
3. Connect an inquiry inbox (`INQUIRY_WEBHOOK_URL`) before any campaign that asks people to write in.
4. Publish Gumroad files before any ad that says a draft product is for sale.
5. Activate Stripe only after a payment you personally complete in test, then live.
6. Keep `main` until the new host answers on the real domain. Rollback is switching the domain back to GitHub Pages `main`. See `ROLLBACK.md`.

## Preview

The working preview is the in-chat live preview of this workspace. It is not `https://dualgenai.com`.
