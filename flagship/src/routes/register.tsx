import { createFileRoute, Link } from "@tanstack/react-router";
import { CAMPAIGNS, PRODUCTS, SERVICES, SOFTWARE } from "@/data/catalog";
import { buildCommercialExchange } from "@/data/fcc-export";
import { Page } from "@/components/site/shell";
import { formatMoney, useLocale } from "@/lib/i18n";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/register")({
  head: () => pageHead("Catalog and availability — DualGenAI", "Approved prices, purchase status, software readiness, services, and campaign identifiers. Not a sales ledger.", "/register"),
  component: RegisterPage,
});

function RegisterPage() {
  const { locale } = useLocale();
  const exchange = buildCommercialExchange();
  const blob = JSON.stringify(exchange, null, 2);
  return (
    <Page eyebrow="Register" title="What is approved, and what is blocked." lede="This is the commercial register for the flagship. It is not synchronized to Founder Command Center, and it contains no revenue.">
      <h2 className="text-2xl">Digital products</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
          <thead className="text-muted">
            <tr>
              <th className="border-b border-line py-2 pr-3 font-medium">Product</th>
              <th className="border-b border-line py-2 pr-3 font-medium">Price</th>
              <th className="border-b border-line py-2 pr-3 font-medium">Buy</th>
              <th className="border-b border-line py-2 font-medium">Blocker</th>
            </tr>
          </thead>
          <tbody>
            {PRODUCTS.filter((p) => p.group !== "vault").map((p) => (
              <tr key={p.id}>
                <td className="border-b border-line py-2 pr-3"><Link to="/marketplace/$slug" params={{ slug: p.slug }} className="text-fg">{p.name}</Link></td>
                <td className="border-b border-line py-2 pr-3">{p.priceCents === null ? "—" : formatMoney(p.priceCents, locale.intl)}</td>
                <td className="border-b border-line py-2 pr-3">{p.purchaseEnabled ? "Gumroad" : "No"}</td>
                <td className="border-b border-line py-2 text-muted">{p.blockers[0] || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-muted">Vault volumes are in the marketplace and are all checkout-held. They are omitted from this short table.</p>
      <h2 className="mt-10 text-2xl">Software</h2>
      <ul className="mt-3 space-y-2 text-sm">
        {SOFTWARE.map((s) => <li key={s.slug}><Link to="/software/$slug" params={{ slug: s.slug }} className="text-fg">{s.name}</Link> — {s.status}. {s.priceLabel}.</li>)}
      </ul>
      <h2 className="mt-10 text-2xl">Services</h2>
      <ul className="mt-3 space-y-2 text-sm">
        {SERVICES.map((s) => <li key={s.slug}>{s.name} — {s.priced && s.priceCents ? formatMoney(s.priceCents, locale.intl) : "Inquiry"}</li>)}
      </ul>
      <h2 className="mt-10 text-2xl">Campaign identifiers</h2>
      <ul className="mt-3 space-y-2 text-sm">
        {CAMPAIGNS.map((c) => (
          <li key={c.id}><Link to="/go/$id" params={{ id: c.id }} className="text-primary">/go/{c.id}</Link> <span className="text-muted">{c.channel} → {c.path}</span></li>
        ))}
      </ul>
      <h2 className="mt-10 text-2xl">Founder Command Center export</h2>
      <p className="mt-2 text-sm text-muted">Schema inspected in source as {exchange.schema.schemaVersionInSource}. README still says {exchange.schema.readmeSays}. Sync status: {exchange.syncStatus}. {exchange.financialRecords}.</p>
      <textarea readOnly value={blob} rows={12} className="mt-3 w-full border border-line bg-surface p-3 font-body text-xs" />
      <a className="mt-3 inline-flex h-11 items-center border border-line px-4 text-sm" href={`data:application/json,${encodeURIComponent(blob)}`} download="dualgenai-commercial-exchange.json">Download exchange JSON</a>
    </Page>
  );
}
