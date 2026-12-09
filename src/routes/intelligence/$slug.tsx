import { createFileRoute, notFound } from "@tanstack/react-router";
import { INTELLIGENCE } from "@/data/catalog";
import { InquiryForm } from "@/components/site/inquiry-form";
import { Page, Status } from "@/components/site/shell";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/intelligence/$slug")({
  loader: ({ params }) => {
    const item = INTELLIGENCE.find((entry) => entry.slug === params.slug);
    if (!item) throw notFound();
    return item;
  },
  head: ({ loaderData }) => pageHead(
    loaderData ? `${loaderData.name} — DualGenAI intelligence` : "Intelligence — DualGenAI",
    loaderData?.question ?? "Intelligence",
    loaderData ? `/intelligence/${loaderData.slug}` : "/intelligence",
  ),
  component: IntelPage,
});

function IntelPage() {
  const item = Route.useLoaderData();
  return (
    <Page eyebrow="Unpublished category" title={item.name} lede={item.question}>
      <Status>No report, calculator, or NotebookLM export is published for this category in this build.</Status>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="text-sm text-muted">
          <h2 className="text-2xl text-fg">What can land here later</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>A sourced brief with the date and the material it came from.</li>
            <li>A calculator that shows its formula.</li>
            <li>An implementation playbook that does not promise a revenue number.</li>
          </ul>
          <p className="mt-4">Until that file exists, the only action is a consultation request. It is not delivered until an inbox is connected.</p>
        </div>
        <InquiryForm intent="consultation" subject={item.name} compact />
      </div>
    </Page>
  );
}
