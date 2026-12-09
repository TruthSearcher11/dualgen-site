import { createFileRoute, notFound } from "@tanstack/react-router";
import { serviceBySlug } from "@/data/catalog";
import { InquiryForm } from "@/components/site/inquiry-form";
import { Page } from "@/components/site/shell";
import { pageHead, SITE } from "@/lib/site";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    if (params.slug === "website-quick-fix") throw notFound();
    const service = serviceBySlug(params.slug);
    if (!service || service.priced) throw notFound();
    return service;
  },
  head: ({ loaderData }) => pageHead(
    loaderData ? `${loaderData.name} — DualGenAI` : "Service — DualGenAI",
    loaderData?.summary ?? "Service",
    loaderData ? `/services/${loaderData.slug}` : "/services",
  ),
  component: ServicePage,
});

function ServicePage() {
  const service = Route.useLoaderData();
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.summary,
    provider: { "@type": "Organization", name: SITE.legalName, url: SITE.url },
  };
  return (
    <Page eyebrow="Inquiry" title={service.name} lede={service.summary}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl">What a scope can cover</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">{service.scope.map((s) => <li key={s}>{s}</li>)}</ul>
          <h2 className="mt-8 text-2xl">Not assumed</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">{service.notIncluded.map((s) => <li key={s}>{s}</li>)}</ul>
          {service.faqs.map((f) => (
            <details key={f.q} className="mt-4 border border-line p-4">
              <summary className="cursor-pointer">{f.q}</summary>
              <p className="mt-2 text-sm text-muted">{f.a}</p>
            </details>
          ))}
        </div>
        <InquiryForm intent="service" subject={service.name} />
      </div>
    </Page>
  );
}
