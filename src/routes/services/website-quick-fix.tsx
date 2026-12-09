import { createFileRoute, Link } from "@tanstack/react-router";
import { QUICK_FIX } from "@/data/catalog";
import { InquiryForm } from "@/components/site/inquiry-form";
import { Status } from "@/components/site/shell";
import { formatMoney, useLocale } from "@/lib/i18n";
import { INTEGRATIONS, pageHead, SITE } from "@/lib/site";

export const Route = createFileRoute("/services/website-quick-fix")({
  head: () => pageHead(
    "Website Conversion Quick Fix — $397 — DualGenAI",
    "A targeted assessment and up to five agreed improvements on your existing website. $397. Delivery starts after payment, scope, and access. Stripe is not live on this page.",
    "/services/website-quick-fix",
  ),
  component: QuickFix,
});

function QuickFix() {
  const { locale } = useLocale();
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: QUICK_FIX.name,
    serviceType: "Website improvement",
    provider: { "@type": "Organization", name: SITE.legalName, url: SITE.url },
    areaServed: "US",
    offers: {
      "@type": "Offer",
      price: "397.00",
      priceCurrency: "USD",
      availability: "https://schema.org/PreOrder",
      url: `${SITE.url}/services/website-quick-fix`,
    },
    description: QUICK_FIX.summary,
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: QUICK_FIX.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <section className="relative overflow-hidden border-b border-line">
        <div className="hero-wash" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div>
            <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-primary">Approved price · not a redesign</p>
            <h1 className="mt-4 max-w-xl text-4xl text-fg sm:text-6xl">{QUICK_FIX.name}</h1>
            <p className="mt-5 max-w-lg text-lg text-muted">{QUICK_FIX.summary}</p>
            <p className="mt-6 font-display text-5xl">{formatMoney(QUICK_FIX.priceCents!, locale.intl)}</p>
            <div className="mt-5 max-w-lg"><Status>{INTEGRATIONS.stripe.label}</Status></div>
            <a href="#assessment" className="mt-6 inline-flex h-12 items-center rounded-md bg-primary px-5 text-sm font-medium text-ink">Get your complimentary website assessment</a>
            <p className="mt-4 max-w-md text-sm text-muted">The assessment is the conversation before the five improvements. It does not charge a card and it does not start the two-day clock.</p>
          </div>
          <div id="assessment" className="scroll-mt-24">
            <h2 className="text-2xl">Request the assessment</h2>
            <div className="mt-4"><InquiryForm intent="assessment" subject={QUICK_FIX.name} compact /></div>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl">Approved scope</h2>
          <ol className="mt-5 rounded-lg border border-line">
            {QUICK_FIX.scope.map((s, i) => (
              <li key={s} className="flex gap-4 border-b border-line px-4 py-3 text-sm last:border-b-0">
                <span className="font-body text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
          <h2 className="mt-10 text-3xl">Not included</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {QUICK_FIX.notIncluded.map((s) => <li key={s} className="border-b border-line py-2">{s}</li>)}
          </ul>
        </div>
        <div>
          <h2 className="text-3xl">Questions</h2>
          {QUICK_FIX.faqs.map((f) => (
            <details key={f.q} className="mt-3 rounded-lg border border-line p-4">
              <summary className="cursor-pointer text-fg">{f.q}</summary>
              <p className="mt-2 text-sm text-muted">{f.a}</p>
            </details>
          ))}
          <p className="mt-6 text-sm text-muted">
            Campaign links for TikTok, Instagram, Facebook, LinkedIn, YouTube, Pinterest, Reddit, email, and search land on this offer, not the homepage. They are listed on the <Link to="/register" className="text-primary">register</Link>.
          </p>
          <p className="mt-3 text-sm text-muted">
            Shareable path: <Link to="/go/$id" params={{ id: "website-quick-fix" }} className="text-primary">/go/website-quick-fix</Link>
          </p>
        </div>
      </section>
    </>
  );
}
