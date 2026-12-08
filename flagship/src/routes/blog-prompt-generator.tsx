import { createFileRoute } from "@tanstack/react-router";
import { ToolScreen } from "@/components/site/tool-screen";
import { toolBySlug } from "@/data/catalog";
import { pageHead } from "@/lib/site";

const tool = toolBySlug("blog")!;

export const Route = createFileRoute("/blog-prompt-generator")({
  head: () => pageHead(`${tool.title} — DualGenAI`, tool.description, "/blog-prompt-generator"),
  component: function Page() {
    return <ToolScreen tool={tool} />;
  },
});
