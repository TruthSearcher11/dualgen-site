import { createFileRoute } from "@tanstack/react-router";
import { ToolScreen } from "@/components/site/tool-screen";
import { toolBySlug } from "@/data/catalog";
import { pageHead } from "@/lib/site";

const tool = toolBySlug("email-subject")!;

export const Route = createFileRoute("/email-subject-line-generator")({
  head: () => pageHead(`${tool.title} — DualGenAI`, tool.description, "/email-subject-line-generator"),
  component: function Page() {
    return <ToolScreen tool={tool} />;
  },
});
