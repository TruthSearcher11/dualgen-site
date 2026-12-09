import { createFileRoute } from "@tanstack/react-router";
import { ToolScreen } from "@/components/site/tool-screen";
import { toolBySlug } from "@/data/catalog";
import { pageHead } from "@/lib/site";

const tool = toolBySlug("faceless-youtube")!;

export const Route = createFileRoute("/faceless-youtube-channel-hooks")({
  head: () => pageHead(`${tool.title} — DualGenAI`, tool.description, "/faceless-youtube-channel-hooks"),
  component: function Page() {
    return <ToolScreen tool={tool} />;
  },
});
