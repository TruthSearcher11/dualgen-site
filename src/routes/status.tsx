import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/shell";
import { INTEGRATIONS, pageHead } from "@/lib/site";

export const Route = createFileRoute("/status")({
  head: () => pageHead("Integration status — DualGenAI", "Stripe, CRM, Gumroad, and inquiry delivery status. No integration is marked live unless it is.", "/status"),
  component: StatusPage,
});

const rows = [
  ["Stripe", INTEGRATIONS.stripe.status, INTEGRATIONS.stripe.label],
  ["CRM", INTEGRATIONS.crm.status, INTEGRATIONS.crm.label],
  ["Inquiry inbox", INTEGRATIONS.inquiryInbox.status, INTEGRATIONS.inquiryInbox.label],
  ["Newsletter", INTEGRATIONS.newsletter.status, INTEGRATIONS.newsletter.label],
  ["Gumroad", INTEGRATIONS.gumroad.status, INTEGRATIONS.gumroad.label],
  ["Founder Command Center", "not synchronized", "An export file is available on the register. It was not imported, and no financial records were created."],
];

function StatusPage() {
  return (
    <Page eyebrow="Status" title="What is connected." lede="If a row is not live, the website does not pretend a payment or a lead was received.">
      <table className="w-full text-left text-sm">
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              <th className="border-b border-line py-3 pr-3 font-medium text-fg">{row[0]}</th>
              <td className="border-b border-line py-3 pr-3 text-primary">{row[1]}</td>
              <td className="border-b border-line py-3 text-muted">{row[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Page>
  );
}
