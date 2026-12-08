import { createFileRoute } from "@tanstack/react-router";
import { ToolScreen } from "@/components/site/tool-screen";
import { toolBySlug } from "@/data/catalog";
import { pageHead } from "@/lib/site";

const tool = toolBySlug("x")!;

export const Route = createFileRoute("/x-hook-generator")({
  head: () => pageHead(`${tool.title} — DualGenAI`, tool.description, "/x-hook-generator"),
  component: function Page() {
    return <ToolScreen tool={tool} />;
  },
});
