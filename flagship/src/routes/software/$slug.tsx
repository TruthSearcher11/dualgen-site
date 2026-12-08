import { createFileRoute, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { softwareBySlug } from "@/data/catalog";
import { InquiryForm } from "@/components/site/inquiry-form";
import { Page, Status } from "@/components/site/shell";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/software/$slug")({
  loader: ({ params }) => {
    const item = softwareBySlug(params.slug);
    if (!item) throw notFound();
    return item;
  },
  head: ({ loaderData }) => pageHead(
    loaderData ? `${loaderData.name} — DualGenAI` : "Software — DualGenAI",
    loaderData ? `${loaderData.name} is ${loaderData.status}. ${loaderData.customer}` : "Software",
    loaderData ? `/software/${loaderData.slug}` : "/software",
  ),
  component: SoftwarePage,
});

function SoftwarePage() {
  const item = Route.useLoaderData();
  const [step, setStep] = useState(0);
  const steps = [
    "A fictional owner writes the job in one sentence.",
    "The walkthrough lists what would need a decision.",
    "Nothing is saved. This is not a recording of the product.",
  ];
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: item.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <Page eyebrow={item.status} title={item.name} lede={item.customer}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <Status>{item.priceLabel}. {item.evidence}</Status>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section>
          <h2 className="text-2xl">Problems this product is meant to address</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">{item.problems.map((p) => <li key={p}>{p}</li>)}</ul>
          <h2 className="mt-8 text-2xl">Verified capabilities</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">{item.verified.map((p) => <li key={p}>{p}</li>)}</ul>
          <h2 className="mt-8 text-2xl">Not claimed</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">{item.unavailableClaims.map((p) => <li key={p}>{p}</li>)}</ul>
          <h2 className="mt-8 text-2xl">Technical requirements</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">{item.requirements.map((p) => <li key={p}>{p}</li>)}</ul>
        </section>
        <section>
          <h2 className="text-2xl">Screenshot</h2>
          <div className="mt-3 border border-dashed border-line p-6 text-sm text-muted" role="img" aria-label="No product screenshot is on file">
            No product screenshot is on file. A fake interface is not shown.
          </div>
          <h2 className="mt-8 text-2xl">Demonstration</h2>
          <p className="mt-2 text-sm text-muted">{item.demoNote} Synthetic example.</p>
          <div className="mt-3 border border-line bg-surface p-4">
            <p className="text-xs uppercase tracking-[0.14em] text-primary">Step {step + 1} of {steps.length}</p>
            <p className="mt-2 text-fg">{steps[step]}</p>
            <button type="button" className="mt-4 h-11 border border-line px-3 text-sm" onClick={() => setStep((n) => (n + 1) % steps.length)}>Next step</button>
          </div>
          <div className="mt-6">
            <InquiryForm intent="product" subject={item.name} compact />
          </div>
        </section>
      </div>
      <h2 className="mt-10 text-2xl">Questions</h2>
      <div className="mt-4 space-y-4">
        {item.faqs.map((f) => (
          <details key={f.q} className="border border-line p-4">
            <summary className="cursor-pointer text-fg">{f.q}</summary>
            <p className="mt-2 text-sm text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </Page>
  );
}
