# Test results

Executed 2026-12-08 in the preview workspace. Proposed checks are listed separately and were not run.

## Executed

| Check | Result |
| --- | --- |
| Typecheck (`tsc --noEmit`) | Pass |
| Production build | Pass. TanStack Start 1.168.60. |
| Dev render, desktop 1280×800 | Pass. Visible headline, no console errors, no horizontal overflow. |
| Dev render, mobile 390×844 | Pass. Menu control, no overflow, no console errors. |
| Production render vs dev | Pass. Text hash matched. No console errors. |
| Generator | Pass. Topic “short-term rental permits” returned three hook and prompt pairs from the browser engine. |
| Quick-fix empty submit | Pass. Name, email, and consent errors shown. No thank-you or payment receipt. |
| Marketplace copy | Pass. Drafts say not for sale. Books with links say Buy on Gumroad. |
| Routes `/`, `/tools`, `/services/website-quick-fix` | HTTP 200 |

## Not executed

- Paid Stripe test or live charge.
- Real email delivery of an inquiry.
- Screen reader pass with a person.
- Lighthouse field scores on the public domain.
- Checkout on unpublished Gumroad drafts.
- Translation review by a speaker of Spanish, Portuguese, French, German, Arabic, Hindi, or Indonesian.

## Screenshots

- Homepage desktop and mobile from the smoke pass.
- `screenshots/quick-fix-desktop.png`
- `screenshots/mobile-quick-fix.png`
- `screenshots/mobile-marketplace.png`
- `screenshots/generator-result.png`
