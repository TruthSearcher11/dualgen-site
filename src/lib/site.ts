export const SITE = {
  name: "DualGenAI",
  legalName: "DualGen AI",
  operator: "Patrick Totten",
  locality: "Quincy, Massachusetts, United States",
  url: "https://dualgenai.com",
  tagline: "Intelligence. Innovation. Execution.",
  positioning:
    "AI-powered tools, intelligent software, digital resources and business solutions built for the next generation of entrepreneurs.",
  gumroad: "https://ptotten.gumroad.com",
  mailerLiteAction:
    "https://assets.mailerlite.com/jsonp/2811041/forms/204630322453678049/subscribe",
  repo: "https://github.com/TruthSearcher11/dualgen-site",
  branch: "cloudflare-commercial-v1",
} as const;

export const INTEGRATIONS = {
  stripe: {
    status: "pending" as const,
    label: "Stripe live payments are not activated. Card details are not collected on this site.",
  },
  crm: {
    status: "unconfigured" as const,
    provider: null as string | null,
    label:
      "No CRM endpoint is configured. Inquiry forms validate locally and ask the server, which confirms nothing was stored or emailed.",
  },
  inquiryInbox: {
    status: "unpublished" as const,
    label:
      "No inbox is published. If INQUIRY_WEBHOOK_URL is an https address on the host, the form posts there. Otherwise the server refuses delivery and nothing is stored.",
  },
  newsletter: {
    status: "mailerlite" as const,
    label:
      "The free weekly hook pack uses the existing MailerLite form. A success state is shown only when MailerLite returns success.",
  },
  gumroad: {
    status: "selective" as const,
    label:
      "Purchase buttons are limited to book links already used on dualgenai.com. Vault listings stay held. The four new products have no checkout URL.",
  },
} as const;

export function pageHead(title: string, description: string, path: string) {
  const canonical = `${SITE.url}${path === "/" ? "/" : path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: canonical }],
  };
}
