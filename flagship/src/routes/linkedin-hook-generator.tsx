import { createFileRoute } from "@tanstack/react-router";
import { ToolScreen } from "@/components/site/tool-screen";
import { toolBySlug } from "@/data/catalog";
import { pageHead } from "@/lib/site";

const tool = toolBySlug("linkedin")!;

export const Route = createFileRoute("/linkedin-hook-generator")({
  head: () => pageHead(`${tool.title} — DualGenAI`, tool.description, "/linkedin-hook-generator"),
  component: function Page() {
    return <ToolScreen tool={tool} />;
  },
});
