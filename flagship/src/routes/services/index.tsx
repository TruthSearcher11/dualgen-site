import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SERVICES } from "@/data/catalog";
import { Page } from "@/components/site/shell";
import { formatMoney, useLocale } from "@/lib/i18n";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/services/")({
  head: () => pageHead("Business services — DualGenAI", "Website Conversion Quick Fix for $397, plus inquiry-based writing, UGC, automation, and marketing work.", "/services"),
  component: ServicesPage,
});

function ServicesPage() {
  const { locale } = useLocale();
  const [name, setName] = useState("North Station Electric");
  const [service, setService] = useState("Website development");
  const [goals, setGoals] = useState("A clearer estimate request on mobile.");
  const [brief, setBrief] = useState("");
  return (
    <Page eyebrow="Services" title="Work you can scope. One offer you can price." lede="The $397 website quick fix is the only service with an approved price. Everything else starts as a conversation.">
      <div className="grid gap-4">
        {SERVICES.map((s) =>
          s.slug === "website-quick-fix" ? (
            <Link key={s.slug} to="/services/website-quick-fix" className="border border-line p-5 hover:bg-surface">
              <p className="text-xs uppercase tracking-[0.14em] text-primary">{s.priced && s.priceCents ? formatMoney(s.priceCents, locale.intl) : "Inquiry"}</p>
              <h2 className="mt-2 text-3xl">{s.name}</h2>
              <p className="mt-2 text-sm text-muted">{s.summary}</p>
            </Link>
          ) : (
            <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="border border-line p-5 hover:bg-surface">
              <p className="text-xs uppercase tracking-[0.14em] text-primary">{s.priced && s.priceCents ? formatMoney(s.priceCents, locale.intl) : "Inquiry"}</p>
              <h2 className="mt-2 text-3xl">{s.name}</h2>
              <p className="mt-2 text-sm text-muted">{s.summary}</p>
            </Link>
          ),
        )}
      </div>
      <section className="mt-14 border border-line p-5" aria-labelledby="demo">
        <p className="text-xs uppercase tracking-[0.16em] text-primary">Synthetic example</p>
        <h2 id="demo" className="mt-2 text-3xl">Project brief, generated locally</h2>
        <p className="mt-2 text-sm text-muted">This demonstration does not transmit anything. The sample business is fictional. It is not a client.</p>
        <div className="mt-4 grid gap-3">
          <label className="text-sm">Business name<input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 h-11 w-full border border-line bg-bg px-3" /></label>
          <label className="text-sm">Service
            <select value={service} onChange={(e) => setService(e.target.value)} className="mt-1 h-11 w-full border border-line bg-bg px-3">
              <option>Website development</option>
              <option>UGC advertising</option>
              <option>Ghostwriting</option>
              <option>AI workflows</option>
            </select>
          </label>
          <label className="text-sm">Goals<textarea value={goals} onChange={(e) => setGoals(e.target.value)} rows={3} className="mt-1 w-full border border-line bg-bg px-3 py-2" /></label>
          <button type="button" className="h-11 bg-primary px-4 text-sm font-medium text-ink" onClick={() => setBrief(`${name}\nService: ${service}\nGoals: ${goals}\n\nThis brief stayed in the browser.`)}>Generate brief</button>
          {brief ? <pre className="whitespace-pre-wrap font-body text-sm text-muted">{brief}</pre> : null}
        </div>
      </section>
    </Page>
  );
}
