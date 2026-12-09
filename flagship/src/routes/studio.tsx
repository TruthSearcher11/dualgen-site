import { createFileRoute, Link } from "@tanstack/react-router";
import { softwareBySlug } from "@/data/catalog";
import { InquiryForm } from "@/components/site/inquiry-form";
import { Page, Status } from "@/components/site/shell";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/studio")({
  head: () => pageHead(
    "DualGen Studio — demonstration — DualGenAI",
    "DualGen Studio is planned for clipping and repurposing long video. No release artifact was found. Request a demonstration. Do not treat this as a purchase.",
    "/studio",
  ),
  component: StudioPage,
});

function StudioPage() {
  const item = softwareBySlug("dualgen-studio");
  if (!item) return null;
  return (
    <Page eyebrow="Demonstration request" title={item.name} lede={item.customer}>
      <Status>{item.status}. {item.priceLabel}. {item.evidence}</Status>
      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl">The job it is meant to do</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">{item.problems.map((p) => <li key={p}>{p}</li>)}</ul>
          <h2 className="mt-8 text-2xl">Verified</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">{item.verified.map((p) => <li key={p}>{p}</li>)}</ul>
          <h2 className="mt-8 text-2xl">Not claimed</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">{item.unavailableClaims.map((p) => <li key={p}>{p}</li>)}</ul>
          <p className="mt-6 text-sm"><Link to="/software/$slug" params={{ slug: item.slug }} className="text-primary">Full software record</Link></p>
          <p className="mt-3 text-sm text-muted">There is no product video. The live demonstration on this website is the <Link to="/demo" className="text-primary">prompt and hook generator</Link>, which is a different tool.</p>
        </div>
        <div>
          <h2 className="text-2xl">Ask for a demonstration</h2>
          <p className="mt-2 text-sm text-muted">This does not reserve a license and does not start a build.</p>
          <div className="mt-4"><InquiryForm intent="pilot" subject="DualGen Studio demonstration" qualify /></div>
        </div>
      </div>
    </Page>
  );
}
