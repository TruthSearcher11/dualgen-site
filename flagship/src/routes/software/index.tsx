import { createFileRoute, Link } from "@tanstack/react-router";
import { SOFTWARE } from "@/data/catalog";
import { Page } from "@/components/site/shell";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/software/")({
  head: () => pageHead("Software — DualGenAI", "Upcoming and pre-release software. No product is described as cloud SaaS unless a release says so. None do.", "/software"),
  component: SoftwareIndex,
});

function SoftwareIndex() {
  return (
    <Page eyebrow="Software" title="Products with a release status, not a costume." lede="Each page lists the customer, the problem, and only the capabilities found in an inspected artifact.">
      <div className="grid gap-4">
        {SOFTWARE.map((item) => (
          <Link key={item.slug} to="/software/$slug" params={{ slug: item.slug }} className="border border-line p-5 hover:bg-surface">
            <p className="text-xs uppercase tracking-[0.14em] text-primary">{item.status}</p>
            <h2 className="mt-2 text-3xl">{item.name}</h2>
            <p className="mt-2 text-sm text-muted">{item.customer}</p>
            <p className="mt-3 text-sm text-fg">{item.priceLabel}</p>
          </Link>
        ))}
      </div>
    </Page>
  );
}
