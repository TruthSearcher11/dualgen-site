import { createFileRoute, Link } from "@tanstack/react-router";
import { Page, Status } from "@/components/site/shell";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/thank-you")({
  head: () => pageHead("Weekly pack — DualGenAI", "Shown after MailerLite confirms a newsletter signup. This page does not confirm a purchase or a service inquiry.", "/thank-you"),
  component: Thanks,
});

function Thanks() {
  return (
    <Page eyebrow="Weekly pack" title="Check your inbox for the hook pack." lede="This page is only for the free MailerLite list. It does not mean a product was purchased or that a service request was received.">
      <Status>If you opened this page directly, you are not confirmed on the list and no order exists.</Status>
      <p className="mt-6 text-sm"><Link to="/tools" className="text-primary">Back to the free tools</Link></p>
    </Page>
  );
}
