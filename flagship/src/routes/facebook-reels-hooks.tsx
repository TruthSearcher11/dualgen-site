import { createFileRoute } from "@tanstack/react-router";
import { ToolScreen } from "@/components/site/tool-screen";
import { toolBySlug } from "@/data/catalog";
import { pageHead } from "@/lib/site";

const tool = toolBySlug("facebook-reels")!;

export const Route = createFileRoute("/facebook-reels-hooks")({
  head: () => pageHead(`${tool.title} — DualGenAI`, tool.description, "/facebook-reels-hooks"),
  component: function Page() {
    return <ToolScreen tool={tool} />;
  },
});
