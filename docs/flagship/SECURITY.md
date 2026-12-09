# Security report

Date: 2026-12-08. Scope: flagship commercial site in this workspace. Not a third-party penetration test.

## What was checked

- No Stripe secret, MailerLite API key, or CRM token is referenced in frontend source.
- Inquiry handler does not persist submissions and does not return a success receipt.
- Honeypot field `companyWebsite` short-circuits automated posts.
- Submissions under 800ms after render are rejected as invalid.
- Consent is required before the server is asked.
- Client validation rejects short names, malformed emails, and short messages.
- Purchase buttons are ordinary links to existing Gumroad URLs. Card numbers are not collected.
- `robots.txt` allows crawling of `/` so answer engines can read the public pages. No secrets sit in public files.
- TanStack Start package is pinned at or above 1.168.60 (CVE-2026-102989).

## What was not done

- No live payment in Stripe test or live mode.
- No external vulnerability scan.
- No claim that GitHub Pages `main` was modified.

## Founder actions

Do not paste payment or inbox credentials into the repository. Connect them only in the host's secret store when you authorize launch.
