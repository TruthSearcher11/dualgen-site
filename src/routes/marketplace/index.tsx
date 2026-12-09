import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AVAILABILITY_LABEL, CATEGORIES, PRODUCTS, type CategoryId } from "@/data/catalog";
import { Page } from "@/components/site/shell";
import { formatMoney, useLocale } from "@/lib/i18n";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/marketplace/")({
  head: () => pageHead(
    "Digital marketplace — DualGenAI",
    "Prompt packs, books, and approved drafts. Buy buttons appear only for Gumroad links already used on the live books page.",
    "/marketplace",
  ),
  component: Market,
});

function Market() {
  const { locale } = useLocale();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [sale, setSale] = useState<"all" | "buy" | "held">("all");
  const items = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (cat !== "all" && p.category !== cat) return false;
      if (sale === "buy" && !p.purchaseEnabled) return false;
      if (sale === "held" && p.purchaseEnabled) return false;
      const blob = `${p.name} ${p.summary}`.toLowerCase();
      return blob.includes(q.trim().toLowerCase());
    });
  }, [q, cat, sale]);
  return (
    <Page eyebrow="Marketplace" title="Digital products, with the checkout state visible." lede="Search the catalog from the live vault and books pages, plus four approved products that stay drafts.">
      <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <label className="text-sm">Search
          <input value={q} onChange={(e) => setQ(e.target.value)} className="mt-1 h-11 w-full border border-line bg-bg px-3" placeholder="hooks, vault, book" />
        </label>
        <label className="text-sm">Category
          <select value={cat} onChange={(e) => setCat(e.target.value as CategoryId | "all")} className="mt-1 h-11 w-full border border-line bg-bg px-3">
            <option value="all">All</option>
            {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
        </label>
        <label className="text-sm">Availability
          <select value={sale} onChange={(e) => setSale(e.target.value as "all" | "buy" | "held")} className="mt-1 h-11 w-full border border-line bg-bg px-3">
            <option value="all">All</option>
            <option value="buy">Purchase link</option>
            <option value="held">Not for sale</option>
          </select>
        </label>
      </div>
      <p className="mt-4 text-sm text-muted">{items.length} products</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {items.map((p) => (
          <Link key={p.id} to="/marketplace/$slug" params={{ slug: p.slug }} className="flex flex-col border border-line p-4 hover:bg-surface">
            {p.cover ? <img src={p.cover} alt={`${p.name} cover`} className="mb-4 h-40 w-28 object-cover" /> : null}
            <p className="text-xs uppercase tracking-[0.14em] text-primary">{AVAILABILITY_LABEL[p.availability]}</p>
            <h2 className="mt-2 text-2xl">{p.name}</h2>
            <p className="mt-2 flex-1 text-sm text-muted">{p.summary}</p>
            <p className="mt-3 text-fg">{p.priceCents === null ? "—" : p.priceCents === 0 ? "Free when listed" : formatMoney(p.priceCents, locale.intl)}</p>
          </Link>
        ))}
      </div>
    </Page>
  );
}
