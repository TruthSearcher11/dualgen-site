import { createFileRoute, Link } from "@tanstack/react-router";
import { industrySystems } from "@/data/ecosystem";
import { Page } from "@/components/site/shell";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/industries/")({
  head: () => pageHead(
    "Industry Intelligence Systems — DualGenAI",
    "Landing pages for industry operating-system concepts. Each one is upcoming or pre-release. None is a cloud product you can buy today.",
    "/industries",
  ),
  component: IndustriesPage,
});

function IndustriesPage() {
  const items = industrySystems();
  return (
    <Page eyebrow="Pilot" title="Industry Intelligence Systems" lede="Same family, different buyer. The status on each card is the status of the inspected artifact, not a marketing label.">
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <Link key={item.slug} to="/industries/$slug" params={{ slug: item.slug }} className="rounded-lg border border-line p-5 hover:bg-surface">
            <p className="font-body text-xs uppercase tracking-[0.14em] text-primary">{item.status}</p>
            <h2 className="mt-2 text-2xl">{item.name}</h2>
            <p className="mt-2 text-sm text-muted">{item.customer}</p>
          </Link>
        ))}
      </div>
    </Page>
  );
}
