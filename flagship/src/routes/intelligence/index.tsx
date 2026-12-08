import { createFileRoute, Link } from "@tanstack/react-router";
import { INTELLIGENCE } from "@/data/catalog";
import { Page, Status } from "@/components/site/shell";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/intelligence/")({
  head: () => pageHead("Business intelligence — DualGenAI", "A shelf for acquisition, retention, revenue, competition, automation, and executive decisions. No unverified research is published.", "/intelligence"),
  component: IntelHome,
});

function IntelHome() {
  return (
    <Page eyebrow="Intelligence" title="Questions first. Reports when they are sourced." lede="This division is ready for NotebookLM research, toolkits, calculators, and playbooks. None of those files are attached in this launch, so none are sold as findings.">
      <Status>No customer counts, benchmarks, or partnerships are stated here. A future report needs a source note before it is called research.</Status>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {INTELLIGENCE.map((item) => (
          <Link key={item.slug} to="/intelligence/$slug" params={{ slug: item.slug }} className="border border-line p-5 hover:bg-surface">
            <h2 className="text-2xl">{item.name}</h2>
            <p className="mt-2 text-sm text-muted">{item.question}</p>
          </Link>
        ))}
      </div>
    </Page>
  );
}
