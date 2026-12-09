import { createFileRoute, Link } from "@tanstack/react-router";
import { ACCESS_LABEL, LINES } from "@/data/ecosystem";
import { Page } from "@/components/site/shell";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/compare")({
  head: () => pageHead(
    "Compare DualGenAI offers",
    "Which DualGenAI offers can be bought, which are drafts, and which only accept a pilot or an inquiry. No performance comparison is invented.",
    "/compare",
  ),
  component: ComparePage,
});

function ComparePage() {
  return (
    <Page eyebrow="Comparison" title="Buy, pilot, or ask." lede="This table compares availability. It does not compare speed, accuracy, or revenue, because those numbers are not on file.">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
          <thead className="text-muted">
            <tr>
              <th className="border-b border-line py-2 pr-3 font-medium">Offer</th>
              <th className="border-b border-line py-2 pr-3 font-medium">Availability</th>
              <th className="border-b border-line py-2 font-medium">Next step</th>
            </tr>
          </thead>
          <tbody>
            {LINES.map((line) => (
              <tr key={line.id}>
                <td className="border-b border-line py-3 pr-3 text-fg">{line.title}</td>
                <td className="border-b border-line py-3 pr-3 text-primary">{ACCESS_LABEL[line.access]}</td>
                <td className="border-b border-line py-3"><Link to={line.href} className="text-fg">{line.href}</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Page>
  );
}
