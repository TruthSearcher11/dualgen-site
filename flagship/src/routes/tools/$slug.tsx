import { createFileRoute, notFound } from "@tanstack/react-router";
import { ToolScreen } from "@/components/site/tool-screen";
import { toolBySlug } from "@/data/catalog";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/tools/$slug")({
  loader: ({ params }) => {
    const tool = toolBySlug(params.slug);
    if (!tool) throw notFound();
    return tool;
  },
  head: ({ loaderData }) => pageHead(
    loaderData ? `${loaderData.title} — DualGenAI` : "AI tool — DualGenAI",
    loaderData?.description ?? "Free prompt and hook tool.",
    loaderData ? `/tools/${loaderData.slug}` : "/tools",
  ),
  component: function ToolRoute() {
    const tool = Route.useLoaderData();
    return <ToolScreen tool={tool} />;
  },
});
