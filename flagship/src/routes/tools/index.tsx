import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import library from "@/data/library-prompts.json";
import { Page } from "@/components/site/shell";
import { TOOLS } from "@/data/catalog";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/tools/")({
  head: () => pageHead("AI tools — DualGenAI", "Free prompt and hook generator and twelve copy-ready prompts. The tools run in the browser. They are not a live model.", "/tools"),
  component: ToolsPage,
});

function ToolsPage() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...Array.from(new Set(library.map((item) => item.category)))];
  const shown = useMemo(() => library.filter((item) => filter === "All" || item.category === filter), [filter]);
  return (
    <Page eyebrow="AI tools" title="The generator is free. The model is yours." lede="Every tool on this page uses the formula engine already running on dualgenai.com. Nothing here is a simulated chatbot.">
      <div className="grid gap-3 sm:grid-cols-2">
        {TOOLS.map((tool) => (
          <Link key={tool.slug} to="/tools/$slug" params={{ slug: tool.slug }} className="rounded-lg border border-line p-5 transition-colors hover:bg-surface">
            <p className="font-body text-xs font-medium uppercase tracking-[0.14em] text-primary">Live in the browser</p>
            <h2 className="mt-2 text-2xl">{tool.title}</h2>
            <p className="mt-2 text-sm text-muted">{tool.description}</p>
          </Link>
        ))}
      </div>
      <section className="mt-14" aria-labelledby="library">
        <h2 id="library" className="text-3xl">Copy a proven prompt</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">Twelve ready-to-paste prompts from the homepage library. Swap in your topic and audience.</p>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter prompts">
          {categories.map((cat) => (
            <button key={cat} type="button" aria-pressed={filter === cat} className={`h-11 border px-3 text-sm ${filter === cat ? "border-primary bg-primary text-ink" : "border-line text-fg"}`} onClick={() => setFilter(cat)}>{cat}</button>
          ))}
        </div>
        <div className="mt-6 grid gap-4">
          {shown.map((item) => (
            <article key={item.title} className="border border-line p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-muted">{item.category}</p>
              <h3 className="mt-2 text-2xl">{item.title}</h3>
              <pre className="mt-3 whitespace-pre-wrap font-body text-sm text-muted">{item.prompt}</pre>
              <button type="button" className="mt-3 h-11 border border-line px-3 text-sm" onClick={() => navigator.clipboard.writeText(item.prompt)}>Copy prompt</button>
            </article>
          ))}
        </div>
      </section>
    </Page>
  );
}
