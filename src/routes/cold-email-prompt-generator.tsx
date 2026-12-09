import { createFileRoute } from "@tanstack/react-router";
import { ToolScreen } from "@/components/site/tool-screen";
import { toolBySlug } from "@/data/catalog";
import { pageHead } from "@/lib/site";

const tool = toolBySlug("cold-email")!;

export const Route = createFileRoute("/cold-email-prompt-generator")({
  head: () => pageHead(`${tool.title} — DualGenAI`, tool.description, "/cold-email-prompt-generator"),
  component: function Page() {
    return <ToolScreen tool={tool} />;
  },
});
