import { createFileRoute } from "@tanstack/react-router";
import { InquiryForm } from "@/components/site/inquiry-form";
import { Page } from "@/components/site/shell";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/inquire")({
  head: () => pageHead("Inquiry — DualGenAI", "Assessment, service, product, and consultation requests. The server confirms when a request is not delivered.", "/inquire"),
  component: InquirePage,
});

function InquirePage() {
  return (
    <Page eyebrow="Inquiry" title="Tell us what you need." lede="One form covers the complimentary assessment, services, products, and consultations.">
      <div className="max-w-xl"><InquiryForm /></div>
    </Page>
  );
}
