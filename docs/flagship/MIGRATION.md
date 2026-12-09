# Migration

Production https://dualgenai.com is still GitHub Pages from `main`. Do not point the domain here until you authorize it.

## Route map

| Old static path | Flagship path | Notes |
| --- | --- | --- |
| `/` and `/index.html` | `/` | Homepage keeps the generator and adds the ecosystem map. |
| `/generator/` and hook `*.html` pages | `/generator` and the same clean paths | The formula engine stays. |
| `/books/` | `/books` and `/marketplace` | Buy buttons only where a Gumroad URL already existed. |
| `/vault/` | `/marketplace` | Checkout stays held. |
| none | `/services/website-quick-fix` | $397 offer. Stripe is not live. |
| none | `/ecosystem`, `/os`, `/industries`, `/studio`, `/enterprise`, `/compare`, `/demo`, `/services/website-reconstruction` | New commercial routes. Pilot and inquiry are not purchases. |

## When you authorize a cutover

1. Host this application. Do not enable GitHub Pages on a development branch.
2. Keep `main` until the new host answers on the domain.
3. Rollback is pointing the domain back at GitHub Pages `main`.
4. Connect an inquiry inbox before any campaign treats a form as received.
