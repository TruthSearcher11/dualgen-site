# Rollback

Production https://dualgenai.com is GitHub Pages from branch `main` only.

## If the flagship was never pointed at the domain

Nothing to roll back. Leave `main` as it is. Delete or ignore branch `flagship-commercial-ecosystem`.

## If the domain was later pointed at this app

1. Point the domain back at GitHub Pages for `TruthSearcher11/dualgen-site` branch `main`.
2. Confirm `https://dualgenai.com/` serves the previous static homepage (prompt generator, books, vault links).
3. Do not delete `main`. Do not force-push `main`.

The flagship branch can stay for the next attempt. It does not publish itself.
