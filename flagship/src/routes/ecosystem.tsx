import { createFileRoute, Link } from "@tanstack/react-router";
import { ACCESS_LABEL, LINES } from "@/data/ecosystem";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/ecosystem")({
  head: () => pageHead(
    "Commercial ecosystem — DualGenAI",
    "One map of DualGenAI tools, operating systems, studio, website work, the Intelligence Vault, books, and enterprise licensing. Purchase is separate from pilot and demonstration.",
    "/ecosystem",
  ),
  component: EcosystemPage,
});

function EcosystemPage() {
  return (
    <article className="mx-auto max-w-6xl px-5 py-14">
      <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-primary">One company</p>
      <h1 className="mt-4 max-w-3xl text-4xl sm:text-6xl">The commercial ecosystem</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">Every offer on DualGenAI sits on this map. A purchase link is not a pilot, and a pilot is not a deployed product.</p>
      <div className="mt-10 border-t border-line">
        {LINES.map((line) => (
          <Link key={line.id} to={line.href} className="rail grid gap-2 py-5 sm:grid-cols-[4rem_1fr_auto] sm:items-center sm:gap-6">
            <span className="font-body text-xs text-primary">{line.kicker}</span>
            <span>
              <span className="block text-2xl text-fg">{line.title}</span>
              <span className="mt-1 block text-sm text-muted">{line.text}</span>
            </span>
            <span className="font-body text-xs uppercase tracking-[0.14em] text-primary">{ACCESS_LABEL[line.access]}</span>
          </Link>
        ))}
      </div>
      <p className="mt-8 text-sm text-muted">
        Compare them on one table at <Link to="/compare" className="text-primary">/compare</Link>. Watch a real generator and a labeled synthetic walkthrough at <Link to="/demo" className="text-primary">/demo</Link>.
      </p>
    </article>
  );
}
