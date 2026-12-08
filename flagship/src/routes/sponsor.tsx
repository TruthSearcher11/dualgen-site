import { createFileRoute } from "@tanstack/react-router";
import { Page, Status } from "@/components/site/shell";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/sponsor")({
  head: () => pageHead("Sponsor DualGenAI", "The generator stays free. Sponsorship is not a checkout on this flagship until a payment path is approved.", "/sponsor"),
  component: SponsorPage,
});

function SponsorPage() {
  return (
    <Page eyebrow="Sponsor" title="The generator stays free." lede="The live site invites sponsorship of the free tool. This flagship does not add a new payment button for it.">
      <Status>Stripe is not activated. No sponsorship charge can be completed here, and none is simulated.</Status>
      <p className="mt-6 max-w-2xl text-sm text-muted">If you want to support the free hook and prompt generator, use the note on the inquiry form and keep the copy until an inbox is connected. Buying a book on Gumroad is a separate purchase, not a sponsorship receipt.</p>
    </Page>
  );
}
