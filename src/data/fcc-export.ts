import { CAMPAIGNS, PRODUCTS, QUICK_FIX, SERVICES, SOFTWARE } from "./catalog";

const businessId = "dualgen";

/**
 * Partial collections shaped to Founder Command Center `src/lib/fcc/types.ts`
 * as fetched 2026-12-08 (schemaVersion constant "3.2.0").
 * README in that repo still says application schema 2.4.0 / package V2.5.
 * This file is not an import. Nothing was written into the command center.
 */
export function buildCommercialExchange() {
  const products = PRODUCTS.filter((p) => p.group === "approved-draft" || p.group === "book").map((p) => ({
    id: `dg-${p.id}`,
    businessId,
    name: p.name,
    priceCents: p.priceCents,
    priceNote: [
      p.purchaseEnabled ? "Purchase link on the books page." : "Not for sale from the flagship until blockers clear.",
      p.readiness,
      p.fulfillment,
      p.version,
    ].join(" "),
    status: p.purchaseEnabled ? "listed" : "draft",
  }));

  products.push({
    id: "dg-website-quick-fix",
    businessId,
    name: QUICK_FIX.name,
    priceCents: QUICK_FIX.priceCents,
    priceNote: "Approved service price. Stripe live activation pending. No payment was collected.",
    status: "draft",
  });

  const blockers = [
    {
      id: "dg-block-inquiry",
      businessId,
      title: "Commercial inquiry delivery is not connected.",
      severity: "high" as const,
      status: "open" as const,
      notes: "Server confirms requests are not stored or emailed. Publish an inbox before treating leads as received.",
    },
    {
      id: "dg-block-stripe",
      businessId,
      title: "Stripe live payments are pending.",
      severity: "high" as const,
      status: "open" as const,
      notes: "Do not collect card numbers on the website.",
    },
    {
      id: "dg-block-drafts",
      businessId,
      title: "Four approved digital products are still Gumroad drafts.",
      severity: "high" as const,
      status: "open" as const,
      notes: "Attach files and publish before enabling purchase. No checkout URLs were invented.",
    },
    {
      id: "dg-block-deploy",
      businessId,
      title: "Flagship is not deployed over dualgenai.com.",
      severity: "medium" as const,
      status: "open" as const,
      notes: "GitHub Pages deploys main only. Promotion requires founder authorization.",
    },
  ];

  const tasks = [
    {
      id: "dg-task-inbox",
      businessId,
      title: "Approve a public inquiry address and connect it before paid outreach.",
      lane: "blocker" as const,
      status: "open" as const,
      due: "",
      source: "Flagship commercial build. Not completed.",
    },
    {
      id: "dg-task-gumroad",
      businessId,
      title: "Attach files and publish the four draft Gumroad products.",
      lane: "revenue" as const,
      status: "open" as const,
      due: "",
      source: "Approved prices only. Listings not published by this build.",
    },
    {
      id: "dg-task-stripe",
      businessId,
      title: "Activate Stripe for the $397 website offer after a test payment you approve.",
      lane: "revenue" as const,
      status: "open" as const,
      due: "",
      source: "Stripe architecture only. No live charge.",
    },
  ];

  const campaigns = CAMPAIGNS.map((c) => ({
    id: `dg-camp-${c.id}`,
    businessId,
    name: `${c.channel}: ${c.utm.campaign}`,
    status: "draft" as const,
    notes: `Share path /go/${c.id}. Destination ${c.path}. UTM ${c.utm.source}/${c.utm.medium}/${c.utm.campaign}. Not launched.`,
  }));

  return {
    document: "dualgenai-commercial-exchange",
    generatedFor: "Founder Command Center",
    syncStatus: "not-synchronized",
    financialRecords: "none — no orders, invoices, or ledger rows",
    schema: {
      inspectedFile: "TruthSearcher11/founder-command-center src/lib/fcc/types.ts",
      schemaVersionInSource: "3.2.0",
      readmeSays: "Application schema 2.4.0, package V2.5",
      action: "Confirm which build you run before importing collections.",
    },
    fccCollections: {
      products,
      campaigns,
      tasks,
      blockers,
      approvals: [
        {
          id: "dg-appr-publish-site",
          businessId,
          kind: "publish",
          title: "Replace dualgenai.com with the flagship branch",
          status: "pending",
          notes: "Do not deploy over production without authorization.",
        },
        {
          id: "dg-appr-draft-products",
          businessId,
          kind: "publish",
          title: "Publish four Gumroad drafts",
          status: "pending",
          notes: "Prices are approved. Files and public listings are not.",
        },
      ],
      records: [
        {
          id: "dg-rec-site",
          businessId,
          title: "Live DualGen site",
          url: "https://dualgenai.com",
          verification: "user-reported",
          notes: "Inspected during the flagship build. Generator and books page are live. Vault checkout was described as unavailable.",
        },
        {
          id: "dg-rec-studio",
          businessId,
          title: "DualGen Studio repository",
          url: "https://github.com/TruthSearcher11/Dualgen-Studio-",
          verification: "independently-verified",
          notes: "GitHub returned an empty repository on 2026-12-08.",
        },
      ],
    },
    register: {
      services: SERVICES.map((s) => ({
        id: s.slug,
        name: s.name,
        priceCents: s.priceCents,
        pricing: s.priced ? "approved" : "inquiry",
        purchaseOnSite: false,
      })),
      software: SOFTWARE.map((s) => ({
        slug: s.slug,
        name: s.name,
        status: s.status,
        price: s.priceLabel,
        evidence: s.evidence,
      })),
      leadSources: CAMPAIGNS.map((c) => ({ id: c.id, channel: c.channel, campaign: c.utm.campaign, path: `/go/${c.id}` })),
      catalogCount: PRODUCTS.length,
    },
  };
}
