import { createFileRoute } from "@tanstack/react-router";
import { ToolScreen } from "@/components/site/tool-screen";
import { toolBySlug } from "@/data/catalog";
import { pageHead } from "@/lib/site";

const tool = toolBySlug("instagram-reels")!;

export const Route = createFileRoute("/instagram-reel-hooks")({
  head: () => pageHead(`${tool.title} — DualGenAI`, tool.description, "/instagram-reel-hooks"),
  component: function Page() {
    return <ToolScreen tool={tool} />;
  },
});
