import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { industryBySlug } from "@/data/ecosystem";
import { InquiryForm } from "@/components/site/inquiry-form";
import { Page, Status } from "@/components/site/shell";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/industries/$slug")({
  loader: ({ params }) => {
    const item = industryBySlug(params.slug);
    if (!item) throw notFound();
    return item;
  },
  head: ({ loaderData }) => pageHead(
    loaderData ? `${loaderData.name} — industry — DualGenAI` : "Industry — DualGenAI",
    loaderData ? `${loaderData.name} is ${loaderData.status}. ${loaderData.customer} Pilot application only.` : "Industry",
    loaderData ? `/industries/${loaderData.slug}` : "/industries",
  ),
  component: IndustryPage,
});

function IndustryPage() {
  const item = Route.useLoaderData();
  return (
    <Page eyebrow={item.status} title={item.name} lede={item.customer}>
      <Status>{item.priceLabel}. {item.evidence}</Status>
      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl">The problem, as stated</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">{item.problems.map((p) => <li key={p}>{p}</li>)}</ul>
          <h2 className="mt-8 text-2xl">What was verified</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">{item.verified.map((p) => <li key={p}>{p}</li>)}</ul>
          <h2 className="mt-8 text-2xl">What is not claimed</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">{item.unavailableClaims.map((p) => <li key={p}>{p}</li>)}</ul>
          <p className="mt-6 text-sm text-muted">The software record for this name is <Link to="/software/$slug" params={{ slug: item.slug }} className="text-primary">the same product page</Link>. This landing page does not add capabilities.</p>
        </div>
        <div>
          <h2 className="text-2xl">Request a pilot conversation</h2>
          <p className="mt-2 text-sm text-muted">Qualified only by what you write. Nothing is delivered until an inbox is connected.</p>
          <div className="mt-4"><InquiryForm intent="pilot" subject={item.name} qualify /></div>
        </div>
      </div>
    </Page>
  );
}
