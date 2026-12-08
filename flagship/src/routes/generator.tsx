import { createFileRoute } from "@tanstack/react-router";
import { ToolScreen } from "@/components/site/tool-screen";
import { toolBySlug } from "@/data/catalog";
import { pageHead } from "@/lib/site";

const tool = toolBySlug("pair")!;

export const Route = createFileRoute("/generator")({
  head: () => pageHead(`${tool.title} — DualGenAI`, tool.description, "/generator"),
  component: function Page() {
    return <ToolScreen tool={tool} />;
  },
});
