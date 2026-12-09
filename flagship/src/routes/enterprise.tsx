import { createFileRoute } from "@tanstack/react-router";
import { InquiryForm } from "@/components/site/inquiry-form";
import { Page, Status } from "@/components/site/shell";
import { pageHead, SITE } from "@/lib/site";

export const Route = createFileRoute("/enterprise")({
  head: () => pageHead(
    "Enterprise customization and licensing — DualGenAI",
    "Ask about a private prompt system or a future software license. No enterprise price, seat count, or signed customer is published.",
    "/enterprise",
  ),
  component: EnterprisePage,
});

function EnterprisePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Enterprise customization and licensing",
    provider: { "@type": "Organization", name: SITE.legalName, url: SITE.url },
    description: "Inquiry for a private prompt system or a future license. No price is set.",
  };
  return (
    <Page eyebrow="Inquiry only" title="Enterprise customization and licensing" lede="A private prompt library, a scoped workflow, or a license for software that does not exist as a release yet. The conversation starts here. The contract does not.">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Status>No license SKU. No seat price. No customer logo. No integration is claimed.</Status>
      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl">What can be discussed</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">
            <li>A prompt system written for one company, delivered as files, not as a hosted model.</li>
            <li>A future license, only after a release exists and a price is approved.</li>
            <li>Limits: what the work will not do, written before anyone starts.</li>
          </ul>
          <h2 className="mt-8 text-2xl">What this page will not do</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">
            <li>It will not take a purchase order.</li>
            <li>It will not connect your accounts.</li>
            <li>It will not imply a security review, an SLA, or a deployment that has not happened.</li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl">Start a qualified inquiry</h2>
          <div className="mt-4"><InquiryForm intent="consultation" subject="Enterprise customization and licensing" qualify /></div>
        </div>
      </div>
    </Page>
  );
}
