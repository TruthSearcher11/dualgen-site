import { createFileRoute } from "@tanstack/react-router";
import { ToolScreen } from "@/components/site/tool-screen";
import { toolBySlug } from "@/data/catalog";
import { pageHead } from "@/lib/site";

const tool = toolBySlug("pinterest")!;

export const Route = createFileRoute("/pinterest-video-pin-hooks")({
  head: () => pageHead(`${tool.title} — DualGenAI`, tool.description, "/pinterest-video-pin-hooks"),
  component: function Page() {
    return <ToolScreen tool={tool} />;
  },
});
