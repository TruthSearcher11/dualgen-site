import { createFileRoute, notFound } from "@tanstack/react-router";
import { useEffect } from "react";
import { campaignById } from "@/data/catalog";
import { Page } from "@/components/site/shell";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/go/$id")({
  loader: ({ params }) => {
    const campaign = campaignById(params.id);
    if (!campaign) throw notFound();
    return campaign;
  },
  head: ({ loaderData }) => pageHead(
    loaderData ? `${loaderData.channel} — ${loaderData.utm.campaign} — DualGenAI` : "Campaign — DualGenAI",
    "A campaign entry that keeps the visitor on the relevant offer.",
    loaderData ? `/go/${loaderData.id}` : "/go",
  ),
  component: GoPage,
});

function GoPage() {
  const campaign = Route.useLoaderData();
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const source = q.get("utm_source") || campaign.utm.source;
    const medium = q.get("utm_medium") || campaign.utm.medium;
    const name = q.get("utm_campaign") || campaign.utm.campaign;
    sessionStorage.setItem("utm_source", source);
    sessionStorage.setItem("utm_medium", medium);
    sessionStorage.setItem("utm_campaign", name);
  }, [campaign]);
  const href = `${campaign.path}?utm_source=${encodeURIComponent(campaign.utm.source)}&utm_medium=${encodeURIComponent(campaign.utm.medium)}&utm_campaign=${encodeURIComponent(campaign.utm.campaign)}`;
  return (
    <Page eyebrow={campaign.channel} title="This link goes to one offer." lede={`Campaign ${campaign.utm.campaign}. Source ${campaign.utm.source}. Medium ${campaign.utm.medium}. Nothing is purchased on this hop.`}>
      <p className="text-sm text-muted">The identifiers stay in this browser so a later inquiry form can show them. They are not sent to an ad network from this page.</p>
      <a href={href} className="mt-6 inline-flex h-12 items-center bg-primary px-5 text-sm font-medium text-ink">Continue to the offer</a>
    </Page>
  );
}
