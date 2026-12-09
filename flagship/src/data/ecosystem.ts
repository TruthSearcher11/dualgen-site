import { SOFTWARE } from "./catalog";

export type Access = "free" | "purchase" | "draft" | "pilot" | "demo" | "inquiry";

export const ACCESS_LABEL: Record<Access, string> = {
  free: "Free in the browser",
  purchase: "Purchase link",
  draft: "Not for sale yet",
  pilot: "Pilot application",
  demo: "Demonstration request",
  inquiry: "Inquiry only",
};

export type Line = {
  id: string;
  href: "/os" | "/industries" | "/studio" | "/services/website-reconstruction" | "/marketplace" | "/books" | "/enterprise" | "/tools" | "/services/website-quick-fix";
  kicker: string;
  title: string;
  text: string;
  access: Access;
};

/** One map for the homepage, the ecosystem page, and the comparison table. */
export const LINES: Line[] = [
  {
    id: "tools",
    href: "/tools",
    kicker: "01",
    title: "AI tools",
    text: "The live prompt and hook generator. It runs in the browser. It is not a mock chat.",
    access: "free",
  },
  {
    id: "os",
    href: "/os",
    kicker: "02",
    title: "DualGenAI Intelligence OS",
    text: "The family name for the operating-system products. No umbrella release has been accepted.",
    access: "pilot",
  },
  {
    id: "industries",
    href: "/industries",
    kicker: "03",
    title: "Industry Intelligence Systems",
    text: "Contractor, real estate, agency, professional services, fitness, and small business. Each page states what was actually inspected.",
    access: "pilot",
  },
  {
    id: "studio",
    href: "/studio",
    kicker: "04",
    title: "DualGen Studio",
    text: "Content clipping and repurposing. The inspected repository has no release, so this is a demonstration request, not a checkout.",
    access: "demo",
  },
  {
    id: "reconstruction",
    href: "/services/website-reconstruction",
    kicker: "05",
    title: "Website reconstruction",
    text: "A larger rebuild than the $397 quick fix. Price is not set on this page.",
    access: "inquiry",
  },
  {
    id: "quick-fix",
    href: "/services/website-quick-fix",
    kicker: "06",
    title: "Website Conversion Quick Fix",
    text: "Approved price $397. Up to five improvements on the site you already have. Stripe is not charging cards here.",
    access: "inquiry",
  },
  {
    id: "vault",
    href: "/marketplace",
    kicker: "07",
    title: "Intelligence Vault",
    text: "Prompt volumes and collections. Checkout stays held until a listing is published with a file attached.",
    access: "draft",
  },
  {
    id: "knowledge",
    href: "/books",
    kicker: "08",
    title: "Premium AI knowledge products",
    text: "Books that already have a Gumroad purchase link. This website does not take the payment.",
    access: "purchase",
  },
  {
    id: "enterprise",
    href: "/enterprise",
    kicker: "09",
    title: "Enterprise customization and licensing",
    text: "A written scope for a private prompt system or a future software license. No license is for sale today.",
    access: "inquiry",
  },
];

export function industrySystems() {
  return SOFTWARE.filter((item) => item.slug.endsWith("-intelligence-os"));
}

export function industryBySlug(slug: string) {
  return industrySystems().find((item) => item.slug === slug);
}
