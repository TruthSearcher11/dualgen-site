import { createFileRoute, Link } from "@tanstack/react-router";
import { Generator } from "@/components/site/generator";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/demo")({
  head: () => pageHead(
    "Demonstrations — DualGenAI",
    "Use the live prompt and hook generator. Operating-system and Studio demonstrations are labeled synthetic because those products have no release recording.",
    "/demo",
  ),
  component: DemoPage,
});

function DemoPage() {
  return (
    <article className="mx-auto max-w-6xl px-5 py-14">
      <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-primary">Two kinds of demonstration</p>
      <h1 className="mt-4 max-w-3xl text-4xl sm:text-5xl">One tool you can run. The rest are labeled examples.</h1>
      <p className="mt-4 max-w-2xl text-muted">The generator below is the same engine as the free tools. It is not a stand-in for DualGen Studio or the Intelligence OS.</p>
      <ul className="mt-6 space-y-2 text-sm text-muted">
        <li><Link to="/os" className="text-primary">Intelligence OS</Link> — synthetic steps, pilot application.</li>
        <li><Link to="/studio" className="text-primary">DualGen Studio</Link> — no product recording. Demonstration request only.</li>
      </ul>
      <div className="mt-10">
        <Generator heading="Live generator" />
      </div>
    </article>
  );
}
