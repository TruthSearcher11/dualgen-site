import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { industrySystems } from "@/data/ecosystem";
import { InquiryForm } from "@/components/site/inquiry-form";
import { Page, Status } from "@/components/site/shell";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/os")({
  head: () => pageHead(
    "DualGenAI Intelligence OS — pilot — DualGenAI",
    "The Intelligence OS is a product family, not a shipped cloud platform. Apply for a pilot or request a labeled demonstration. No license is for sale.",
    "/os",
  ),
  component: OsPage,
});

const steps = [
  "A founder names one offer, one follow-up, and one number they already track.",
  "The walkthrough lists the decisions that number does not answer.",
  "Nothing is saved. This is not a recording of software.",
];

function OsPage() {
  const [step, setStep] = useState(0);
  const industries = industrySystems();
  return (
    <Page eyebrow="Pilot application" title="DualGenAI Intelligence OS" lede="A family name for operating-system products aimed at owners who want offers, follow-up, and numbers in one place. No umbrella release has been accepted.">
      <Status>Not for sale. Not deployed as cloud software. No customer count is stated because none has been verified.</Status>
      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl">What this name covers</h2>
          <ul className="mt-4 border-t border-line">
            {industries.map((item) => (
              <li key={item.slug} className="border-b border-line py-3">
                <Link to="/industries/$slug" params={{ slug: item.slug }} className="text-fg">{item.name}</Link>
                <p className="text-sm text-muted">{item.status}. {item.priceLabel}.</p>
              </li>
            ))}
          </ul>
          <h2 className="mt-8 text-2xl">Not claimed</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">
            <li>No shared login, sync, or uptime.</li>
            <li>No integration with accounting, ads, or a CRM.</li>
            <li>No screenshot, because none is on file. A fake screen is not shown.</li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl">Labeled demonstration</h2>
          <p className="mt-2 text-sm text-muted">Synthetic example. It is not the product.</p>
          <div className="mt-3 rounded-lg border border-line bg-surface p-4">
            <p className="font-body text-xs uppercase tracking-[0.14em] text-primary">Step {step + 1} of {steps.length}</p>
            <p className="mt-2">{steps[step]}</p>
            <button type="button" className="mt-4 h-11 rounded-md border border-line px-3 text-sm" onClick={() => setStep((n) => (n + 1) % steps.length)}>Next step</button>
          </div>
          <h2 className="mt-8 text-2xl">Apply for a pilot</h2>
          <p className="mt-2 text-sm text-muted">A pilot is a conversation. It is not a seat in a live product, and the form does not confirm delivery.</p>
          <div className="mt-4"><InquiryForm intent="pilot" subject="DualGenAI Intelligence OS" qualify /></div>
        </div>
      </div>
    </Page>
  );
}
