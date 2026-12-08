import { createFileRoute, notFound } from "@tanstack/react-router";
import { AVAILABILITY_LABEL, productBySlug } from "@/data/catalog";
import { InquiryForm } from "@/components/site/inquiry-form";
import { Page, Status } from "@/components/site/shell";
import { formatMoney, useLocale } from "@/lib/i18n";
import { pageHead, SITE } from "@/lib/site";

export const Route = createFileRoute("/marketplace/$slug")({
  loader: ({ params }) => {
    const product = productBySlug(params.slug);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) => pageHead(
    loaderData ? `${loaderData.name} — DualGenAI` : "Product — DualGenAI",
    loaderData?.summary ?? "Digital product",
    loaderData ? `/marketplace/${loaderData.slug}` : "/marketplace",
  ),
  component: ProductPage,
});

function ProductPage() {
  const product = Route.useLoaderData();
  const { locale } = useLocale();
  const offer = product.priceCents === null ? undefined : {
    "@type": "Offer",
    priceCurrency: "USD",
    price: (product.priceCents / 100).toFixed(2),
    availability: product.purchaseEnabled ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    url: product.purchaseEnabled && product.gumroadUrl ? product.gumroadUrl : `${SITE.url}/marketplace/${product.slug}`,
  };
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.summary,
    brand: { "@type": "Brand", name: "DualGenAI" },
    offers: offer,
  };
  return (
    <Page eyebrow={AVAILABILITY_LABEL[product.availability]} title={product.name} lede={product.summary}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
        <div>
          {product.cover ? <img src={product.cover} alt={`${product.name} cover`} className="mb-6 w-48" /> : null}
          <p className="font-display text-4xl">{product.priceCents === null ? "Price unset" : product.priceCents === 0 ? "Free when the listing is published" : formatMoney(product.priceCents, locale.intl)}</p>
          <p className="mt-2 text-sm text-muted">Version {product.version}. {product.readiness}</p>
          <h2 className="mt-8 text-2xl">Included</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">{product.includes.map((item) => <li key={item}>{item}</li>)}</ul>
          <h2 className="mt-8 text-2xl">Fulfillment</h2>
          <p className="mt-2 text-sm text-muted">{product.fulfillment}</p>
          <h2 className="mt-8 text-2xl">Dependencies</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">{product.dependencies.map((item) => <li key={item}>{item}</li>)}</ul>
          {product.blockers.length ? (
            <>
              <h2 className="mt-8 text-2xl">Blockers</h2>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">{product.blockers.map((item) => <li key={item}>{item}</li>)}</ul>
            </>
          ) : null}
          <p className="mt-6 text-sm text-muted">Educational material where it is a prompt pack or book. Not professional advice, and not a guarantee of income or identical AI output.</p>
        </div>
        <div className="space-y-4">
          {product.purchaseEnabled && product.gumroadUrl ? (
            <a className="inline-flex h-12 items-center bg-primary px-5 text-sm font-medium text-ink" href={product.gumroadUrl} rel="noreferrer">Buy on Gumroad</a>
          ) : (
            <Status>Purchasing is off. {product.gumroadUrl ? "A prepared Gumroad URL exists, and the live vault page says checkout is not available." : "No checkout URL is on file, so none is shown."}</Status>
          )}
          {product.gumroadUrl && !product.purchaseEnabled ? (
            <p className="text-sm"><a className="text-primary underline" href={product.gumroadUrl} rel="noreferrer">View prepared Gumroad URL</a></p>
          ) : null}
          <p className="text-sm text-muted">Campaign identifiers for the four drafts and the Prompt Bible are listed on the catalog register. They are not generic homepage links.</p>
          <InquiryForm intent="product" subject={product.name} compact />
        </div>
      </div>
    </Page>
  );
}
