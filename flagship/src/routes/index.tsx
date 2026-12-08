import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Generator } from "@/components/site/generator";
import { InquiryForm } from "@/components/site/inquiry-form";
import { Newsletter } from "@/components/site/newsletter";
import { PRODUCTS, QUICK_FIX, SOFTWARE } from "@/data/catalog";
import { formatMoney, useLocale } from "@/lib/i18n";
import { pageHead, SITE } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => pageHead(
    "DualGenAI — Intelligence. Innovation. Execution.",
    "AI-powered tools, intelligent software, digital resources, and business solutions for entrepreneurs. Free prompt and hook generator. Website Conversion Quick Fix, $397.",
    "/",
  ),
  component: Home,
});

const divisions = [
  { href: "/tools", kicker: "01", title: "AI tools", text: "The live prompt and hook generator, plus a preset for each channel. It runs in the browser." },
  { href: "/software", kicker: "02", title: "Business software", text: "Studio and operating-system products. Each one is labeled upcoming or pre-release until a build is accepted." },
  { href: "/marketplace", kicker: "03", title: "Digital marketplace", text: "Books with verified Gumroad links, vault listings that are held, and four approved drafts that are not for sale yet." },
  { href: "/services", kicker: "04", title: "Business services", text: "Start with a $397 website conversion quick fix. Other work is scoped by inquiry." },
  { href: "/intelligence", kicker: "05", title: "Research and intelligence", text: "A shelf for future reports and playbooks. Nothing unverified is published as research." },
  { href: "/register", kicker: "06", title: "Availability register", text: "Prices, purchase state, campaign links, and blockers in one place. No invented orders." },
];

function Home() {
  const { locale } = useLocale();
  const drafts = PRODUCTS.filter((p) => p.group === "approved-draft");
  const books = PRODUCTS.filter((p) => p.group === "book" && p.purchaseEnabled && p.cover).slice(0, 4);
  const upcoming = SOFTWARE.filter((s) => s.status !== "pre-release").length;
  const pre = SOFTWARE.filter((s) => s.status === "pre-release").length;
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.legalName,
    url: SITE.url,
    founder: { "@type": "Person", name: SITE.operator },
    address: { "@type": "PostalAddress", addressLocality: "Quincy", addressRegion: "MA", addressCountry: "US" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      <section className="relative overflow-hidden border-b border-line">
        <div className="hero-wash" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-14 lg:grid-cols-12 lg:items-end lg:pb-20 lg:pt-24">
          <div className="lg:col-span-7">
            <p className="font-body text-xs font-medium uppercase tracking-[0.22em] text-primary">DualGenAI</p>
            <h1 className="mt-5 max-w-xl text-5xl text-fg sm:text-6xl lg:text-7xl">
              Intelligence.<br />Innovation.<br />Execution.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">{SITE.positioning}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link to="/services" className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-ink">Explore our solutions</Link>
              <Link to="/tools" className="inline-flex h-12 items-center justify-center rounded-md border border-line px-5 text-sm hover:bg-surface">Discover our AI tools</Link>
              <Link to="/services/website-quick-fix" className="inline-flex h-12 items-center justify-center rounded-md border border-line px-5 text-sm hover:bg-surface">Grow your business</Link>
            </div>
          </div>
          <aside className="rounded-lg border border-line bg-surface/80 p-5 lg:col-span-5" aria-label="What is available today">
            <p className="font-body text-xs font-medium uppercase tracking-[0.18em] text-muted">Open today</p>
            <ul className="mt-4 divide-y divide-line text-sm">
              <li className="flex items-start justify-between gap-4 py-3">
                <span>
                  <span className="block text-fg">Prompt and hook generator</span>
                  <span className="text-muted">Free. In the browser. No account.</span>
                </span>
                <span className="shrink-0 text-primary">Live</span>
              </li>
              <li className="flex items-start justify-between gap-4 py-3">
                <span>
                  <span className="block text-fg">Books on Gumroad</span>
                  <span className="text-muted">Existing purchase links only.</span>
                </span>
                <span className="shrink-0 text-primary">Buy</span>
              </li>
              <li className="flex items-start justify-between gap-4 py-3">
                <span>
                  <span className="block text-fg">{QUICK_FIX.name}</span>
                  <span className="text-muted">{formatMoney(QUICK_FIX.priceCents!, locale.intl)}. Stripe is not charging cards here.</span>
                </span>
                <span className="shrink-0 text-muted">Inquiry</span>
              </li>
              <li className="flex items-start justify-between gap-4 py-3">
                <span>
                  <span className="block text-fg">Four new digital products</span>
                  <span className="text-muted">Prices approved. Checkout stays off.</span>
                </span>
                <span className="shrink-0 text-muted">Draft</span>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16" aria-labelledby="divisions">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="divisions" className="text-3xl sm:text-4xl">Six parts of the business</h2>
          <p className="max-w-sm text-sm text-muted">Each division has its own page. Availability is stated on the page, not implied by the design.</p>
        </div>
        <div className="mt-8 border-t border-line">
          {divisions.map((d) => (
            <Link key={d.href} to={d.href} className="rail group grid gap-2 py-5 sm:grid-cols-[4rem_14rem_1fr_auto] sm:items-center sm:gap-6">
              <span className="font-body text-xs text-primary">{d.kicker}</span>
              <span className="text-2xl text-fg">{d.title}</span>
              <span className="text-sm text-muted">{d.text}</span>
              <ArrowUpRight className="hidden text-muted group-hover:text-primary sm:block" size={18} aria-hidden />
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-surface" aria-labelledby="offer">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <p className="font-body text-xs font-medium uppercase tracking-[0.18em] text-primary">Immediate offer</p>
            <h2 id="offer" className="mt-3 text-4xl sm:text-5xl">{QUICK_FIX.name}</h2>
            <p className="mt-4 max-w-xl text-lg text-muted">{QUICK_FIX.summary}</p>
            <p className="mt-6 font-display text-5xl text-fg">{formatMoney(QUICK_FIX.priceCents!, locale.intl)}</p>
            <p className="mt-3 max-w-md text-sm text-muted">Payment is not collected on this site. The complimentary assessment does not start the two-business-day clock.</p>
            <Link to="/services/website-quick-fix" className="mt-7 inline-flex h-12 items-center rounded-md bg-primary px-5 text-sm font-medium text-ink">Get your complimentary website assessment</Link>
          </div>
          <ol className="rounded-lg border border-line bg-bg">
            {QUICK_FIX.scope.map((item, i) => (
              <li key={item} className="flex gap-4 border-b border-line px-5 py-3.5 text-sm last:border-b-0">
                <span className="font-body text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-fg">{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16" aria-labelledby="featured">
        <h2 id="featured" className="text-3xl sm:text-4xl">Featured products</h2>
        <p className="mt-3 max-w-2xl text-sm text-muted">A card is purchasable only when it says Buy on Gumroad. Approved prices on drafts are not checkout links.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {drafts.map((p) => (
            <Link key={p.id} to="/marketplace/$slug" params={{ slug: p.slug }} className="rounded-lg border border-line p-5 transition-colors hover:bg-surface">
              <p className="font-body text-xs font-medium uppercase tracking-[0.14em] text-muted">Not for sale yet</p>
              <h3 className="mt-3 text-2xl">{p.name}</h3>
              <p className="mt-2 text-sm text-muted">{p.summary}</p>
              <p className="mt-5 text-fg">{formatMoney(p.priceCents!, locale.intl)}</p>
            </Link>
          ))}
        </div>
        <h3 className="mt-12 text-2xl">Available on Gumroad</h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {books.map((p) => (
            <Link key={p.id} to="/marketplace/$slug" params={{ slug: p.slug }} className="overflow-hidden rounded-lg border border-line hover:bg-surface">
              {p.cover ? <img src={p.cover} alt="" className="aspect-[3/4] w-full object-cover" /> : null}
              <div className="p-4">
                <p className="font-body text-xs font-medium uppercase tracking-[0.14em] text-primary">Purchase link</p>
                <h4 className="mt-2 text-xl">{p.name}</h4>
                <p className="mt-2 text-sm text-fg">{formatMoney(p.priceCents!, locale.intl)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5" aria-labelledby="demo">
        <h2 id="demo" className="sr-only">Interactive product demonstration</h2>
        <Generator />
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl">Customer inquiries</h2>
          <p className="mt-3 text-sm text-muted">Assessment, service, product, and consultation requests use one validated form. The server currently refuses delivery. Software still waiting on a build: {upcoming} upcoming, {pre} pre-release.</p>
          <div className="mt-6"><InquiryForm intent="consultation" /></div>
        </div>
        <div>
          <h2 className="text-3xl">Free weekly pack</h2>
          <p className="mt-3 text-sm text-muted">The existing MailerLite list. This is not a service inquiry and not a purchase.</p>
          <div className="mt-6"><Newsletter /></div>
        </div>
      </section>
    </>
  );
}
