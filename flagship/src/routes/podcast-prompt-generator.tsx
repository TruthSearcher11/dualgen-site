import { createFileRoute } from "@tanstack/react-router";
import { ToolScreen } from "@/components/site/tool-screen";
import { toolBySlug } from "@/data/catalog";
import { pageHead } from "@/lib/site";

const tool = toolBySlug("podcast")!;

export const Route = createFileRoute("/podcast-prompt-generator")({
  head: () => pageHead(`${tool.title} — DualGenAI`, tool.description, "/podcast-prompt-generator"),
  component: function Page() {
    return <ToolScreen tool={tool} />;
  },
});
