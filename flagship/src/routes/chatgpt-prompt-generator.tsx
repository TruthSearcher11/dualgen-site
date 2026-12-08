import { createFileRoute } from "@tanstack/react-router";
import { ToolScreen } from "@/components/site/tool-screen";
import { toolBySlug } from "@/data/catalog";
import { pageHead } from "@/lib/site";

const tool = toolBySlug("chatgpt")!;

export const Route = createFileRoute("/chatgpt-prompt-generator")({
  head: () => pageHead(`${tool.title} — DualGenAI`, tool.description, "/chatgpt-prompt-generator"),
  component: function Page() {
    return <ToolScreen tool={tool} />;
  },
});
