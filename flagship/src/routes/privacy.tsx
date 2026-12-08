import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/shell";
import { pageHead, SITE } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  head: () => pageHead("Privacy — DualGenAI", "How the generator, the weekly list, and unsent inquiries are handled. Not formal legal advice.", "/privacy"),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <Page eyebrow="Legal" title="Privacy note" lede="Last updated December 8, 2026. This extends the November 19, 2026 policy on the live site. It is not formal legal advice.">
      <div className="max-w-3xl space-y-4 text-sm text-muted">
        <p>{SITE.legalName} is operated by {SITE.operator} in {SITE.locality}. The website is {SITE.url}.</p>
        <p>The prompt and hook generator runs in the browser. Topic, audience, platform, tone, and generated pairs are not sent to a DualGen server. Share links put those details in the URL. Recent formula ids and a generation count may be stored in localStorage.</p>
        <p>The free weekly pack uses the existing MailerLite form. If MailerLite confirms success, the email address is on that list until you unsubscribe or ask for deletion by replying to a DualGen email. MailerLite’s own policy also applies.</p>
        <p>Commercial inquiry forms are validated in the browser and checked by the server. Today the server is configured to refuse delivery. It does not write the name, email, or message to a database and it does not send email. A “not delivered” state is the confirmation. Do not treat a copied note as proof we received it.</p>
        <p>Campaign identifiers (UTM parameters) can be kept in sessionStorage on this browser so a later form can display them. They are not forwarded to an advertising network by this site.</p>
        <p>Book purchases happen on Gumroad, not here. This site does not see card numbers. Stripe is not activated and no card field is shown.</p>
        <p>The site is not directed at children under 13. There is no marketing cookie set by this application. Hosting logs may exist at the platform that serves the pages.</p>
        <p>A public inbox is not published, matching the live policy: questions about the list go by reply to a DualGen email. A founder still needs to approve an address before commercial inquiries can be received.</p>
      </div>
    </Page>
  );
}
