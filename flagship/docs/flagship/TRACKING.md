# Conversion tracking specification

No third-party pixel is installed. No ad account is connected.

## What the site does now

- Campaign links under `/go/:id` write `utm_source`, `utm_medium`, and `utm_campaign` into this browser's session.
- The inquiry form copies those values into the note it prepares.
- After a form passes validation, `lead_prepared` is appended to `sessionStorage` key `dg-events` with intent, path, and time.
- That event is not uploaded. A held submission is not a conversion.

## Event names for a later approved endpoint

| Event | When | Do not treat as |
| --- | --- | --- |
| `lead_prepared` | Validation passed | A received lead |
| `purchase_click` | A Gumroad book link is clicked | Revenue |
| `pilot_view` | `/os`, `/studio`, or an industry page | A pilot agreement |

Do not add a vendor until the founder names one and supplies the identifier outside the repository.
