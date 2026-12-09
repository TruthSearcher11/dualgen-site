import { createFileRoute, Link } from "@tanstack/react-router";
import { serviceBySlug } from "@/data/catalog";
import { InquiryForm } from "@/components/site/inquiry-form";
import { Page, Status } from "@/components/site/shell";
import { pageHead, SITE } from "@/lib/site";

export const Route = createFileRoute("/services/website-reconstruction")({
  head: () => pageHead(
    "Website reconstruction — DualGenAI",
    "A larger website rebuild than the $397 quick fix. No price is approved. The inquiry does not start work.",
    "/services/website-reconstruction",
  ),
  component: ReconstructionPage,
});

function ReconstructionPage() {
  const service = serviceBySlug("website-reconstruction");
  if (!service) return null;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.summary,
    provider: { "@type": "Organization", name: SITE.legalName, url: SITE.url },
  };
  return (
    <Page eyebrow="Inquiry only" title={service.name} lede={service.summary}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Status>No approved price. This is not the $397 Website Conversion Quick Fix.</Status>
      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl">What a scope can cover</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">{service.scope.map((s) => <li key={s}>{s}</li>)}</ul>
          <h2 className="mt-8 text-2xl">Not assumed</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">{service.notIncluded.map((s) => <li key={s}>{s}</li>)}</ul>
          <p className="mt-6 text-sm text-muted">If the site only needs a few fixes, use the <Link to="/services/website-quick-fix" className="text-primary">$397 quick fix</Link>.</p>
          {service.faqs.map((f) => (
            <details key={f.q} className="mt-4 rounded-lg border border-line p-4">
              <summary className="cursor-pointer">{f.q}</summary>
              <p className="mt-2 text-sm text-muted">{f.a}</p>
            </details>
          ))}
        </div>
        <InquiryForm intent="service" subject={service.name} qualify />
      </div>
    </Page>
  );
}
