export type Availability =
  | "live-free"
  | "purchase-link"
  | "listing-prepared"
  | "draft"
  | "upcoming"
  | "inquiry";

export type CategoryId =
  | "ai-prompt-packs"
  | "business-toolkits"
  | "marketing-resources"
  | "intelligence-reports"
  | "entrepreneurial-education"
  | "productivity-systems"
  | "automation-resources";

export const CATEGORIES: { id: CategoryId; label: string; blurb: string }[] = [
  { id: "ai-prompt-packs", label: "AI prompt packs", blurb: "Copy-ready prompt systems for real work." },
  { id: "business-toolkits", label: "Business toolkits", blurb: "Operating kits for offers, delivery, and trades." },
  { id: "marketing-resources", label: "Marketing resources", blurb: "Hooks, prompts, and campaign starting points." },
  { id: "intelligence-reports", label: "Intelligence reports", blurb: "Dossiers and research products with sources attached." },
  { id: "entrepreneurial-education", label: "Entrepreneurial education", blurb: "Ebooks and playbooks. Guides, not income promises." },
  { id: "productivity-systems", label: "Productivity systems", blurb: "Personal operating prompts for focus and decisions." },
  { id: "automation-resources", label: "Automation resources", blurb: "Workflow maps that still require a human to approve." },
];

export type DigitalProduct = {
  id: string;
  slug: string;
  name: string;
  priceCents: number | null;
  category: CategoryId;
  summary: string;
  includes: string[];
  availability: Availability;
  gumroadUrl: string | null;
  purchaseEnabled: boolean;
  version: string;
  fulfillment: string;
  readiness: string;
  dependencies: string[];
  blockers: string[];
  cover: string | null;
  group: "book" | "vault" | "approved-draft" | "collection";
};

const held = {
  purchaseEnabled: false,
  fulfillment: "Digital file on Gumroad after the listing is published and the file is attached. Not delivered from this website.",
  readiness: "Listing prepared on the existing site. Checkout is not treated as live.",
  dependencies: ["Gumroad file attached", "Listing published by the founder"],
  blockers: ["Live dualgenai.com states these Gumroad offers are unpublished."],
};

function vaultVolume(
  num: string,
  name: string,
  category: CategoryId,
  priceCents: number,
  gumroadUrl: string | null,
  note: string,
): DigitalProduct {
  return {
    id: `vol-${num}`,
    slug: `vol-${num}-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`,
    name: `Vol. ${num} — ${name}`,
    priceCents,
    category,
    summary: `100 prompts. ${note} Planned price from the Intelligence Vault page. Educational resource; outcomes are not guaranteed.`,
    includes: ["100 prompts in this volume", "Part of the 20-volume Intelligence Vault"],
    availability: "listing-prepared",
    gumroadUrl,
    version: "vault-page-2026-11",
    group: "vault",
    cover: null,
    ...held,
    blockers: [
      ...held.blockers,
      gumroadUrl
        ? "Link is the listing or related collection already published in the vault HTML. Purchase is still disabled here."
        : "No individual Gumroad URL was in the vault page.",
    ],
  };
}

const volumes: DigitalProduct[] = [
  vaultVolume("001", "The AI Boardroom", "ai-prompt-packs", 3999, "https://ptotten.gumroad.com/l/vyudyr", "Business."),
  vaultVolume("002", "The One-Person Empire", "business-toolkits", 3499, "https://ptotten.gumroad.com/l/xreevh", "Business."),
  vaultVolume("003", "The ADHD Life Operating System", "productivity-systems", 2499, "https://ptotten.gumroad.com/l/zrwmgt", "Productivity."),
  vaultVolume("004", "The Financial Comeback", "entrepreneurial-education", 1999, "https://ptotten.gumroad.com/l/tqskae", "Money. Not financial advice."),
  vaultVolume("005", "The AI Chief of Staff", "productivity-systems", 2999, "https://ptotten.gumroad.com/l/uulkvs", "Productivity."),
  vaultVolume("006", "The Subconscious Rewiring Blueprint", "productivity-systems", 2499, "https://ptotten.gumroad.com/l/ueuvcs", "Personal growth. Not therapy."),
  vaultVolume("007", "The Digital Product Empire", "business-toolkits", 2999, "https://ptotten.gumroad.com/l/dmali", "Business. Individual listing was marked coming soon; link is the Founder's Collection."),
  vaultVolume("008", "The Social Media Command Center", "marketing-resources", 2999, "https://ptotten.gumroad.com/l/dmali", "Marketing. Link is the Founder's Collection."),
  vaultVolume("009", "The High-Conflict Survival Kit", "entrepreneurial-education", 2499, "https://ptotten.gumroad.com/l/dmali", "Communication. Not legal advice. Link is the Founder's Collection."),
  vaultVolume("010", "The Decision-Making Supercomputer", "productivity-systems", 1999, "https://ptotten.gumroad.com/l/dmali", "Productivity. Link is the Founder's Collection."),
  vaultVolume("011", "The AI Income Machine", "business-toolkits", 2999, "https://ptotten.gumroad.com/l/frrith", "Business. Link is Collection II. No income is promised."),
  vaultVolume("012", "The Identity Reconstruction System", "productivity-systems", 1999, "https://ptotten.gumroad.com/l/frrith", "Personal growth. Link is Collection II."),
  vaultVolume("013", "The Side Hustle Architect", "business-toolkits", 1999, "https://ptotten.gumroad.com/l/frrith", "Business. Link is Collection II."),
  vaultVolume("014", "The Customer Acquisition Machine", "marketing-resources", 2499, "https://ptotten.gumroad.com/l/frrith", "Marketing. Link is Collection II."),
  vaultVolume("015", "The Divorce Survival Command Center", "entrepreneurial-education", 2999, "https://ptotten.gumroad.com/l/frrith", "Communication. Not legal advice. Link is Collection II."),
  vaultVolume("016", "The Unbreakable Mind", "productivity-systems", 1999, "https://ptotten.gumroad.com/l/frrith", "Personal growth. Link is Collection II."),
  vaultVolume("017", "The Accelerated Learning Engine", "entrepreneurial-education", 1999, "https://ptotten.gumroad.com/l/frrith", "Learning. Link is Collection II."),
  vaultVolume("018", "The Negotiation Advantage", "business-toolkits", 1499, "https://ptotten.gumroad.com/l/frrith", "Communication. Link is Collection II."),
  vaultVolume("019", "The Personal Reinvention Blueprint", "productivity-systems", 2499, "https://ptotten.gumroad.com/l/frrith", "Personal growth. Link is Collection II."),
  vaultVolume("020", "The Irresistible Offer Architect", "marketing-resources", 2499, "https://ptotten.gumroad.com/l/frrith", "Marketing. Link is Collection II."),
];

const collections: DigitalProduct[] = [
  {
    id: "starter-kit",
    slug: "starter-kit",
    name: "Starter Kit",
    priceCents: 0,
    category: "ai-prompt-packs",
    summary: "25 prompts. The vault page lists this as free and still unpublished.",
    includes: ["25 prompts"],
    availability: "listing-prepared",
    gumroadUrl: "https://ptotten.gumroad.com/l/cvqcx",
    purchaseEnabled: false,
    version: "vault-page-2026-11",
    fulfillment: "Not delivered from this website.",
    readiness: "Prepared listing. Checkout not enabled here.",
    dependencies: ["Published Gumroad file"],
    blockers: ["Vault page: coming soon. Checkout is not available yet."],
    cover: null,
    group: "collection",
  },
  {
    id: "founders-collection",
    slug: "founders-collection",
    name: "Founder's Collection",
    priceCents: 7999,
    category: "ai-prompt-packs",
    summary: "Volumes 001–010. Business, productivity, financial organization, and personal growth. Planned launch price.",
    includes: ["1,000 prompts", "Volumes 001–010"],
    availability: "listing-prepared",
    gumroadUrl: "https://ptotten.gumroad.com/l/dmali",
    purchaseEnabled: false,
    version: "vault-page-2026-11",
    fulfillment: "Gumroad download after publish. Not from this website.",
    readiness: "Prepared listing.",
    dependencies: ["Published Gumroad file"],
    blockers: ["Vault page says checkout is not available yet."],
    cover: null,
    group: "collection",
  },
  {
    id: "collection-ii",
    slug: "collection-ii",
    name: "Collection II",
    priceCents: 7999,
    category: "ai-prompt-packs",
    summary: "Volumes 011–020. Entrepreneurship, learning, negotiation, and personal reinvention. Planned launch price.",
    includes: ["1,000 prompts", "Volumes 011–020"],
    availability: "listing-prepared",
    gumroadUrl: "https://ptotten.gumroad.com/l/frrith",
    purchaseEnabled: false,
    version: "vault-page-2026-11",
    fulfillment: "Gumroad download after publish.",
    readiness: "Prepared listing.",
    dependencies: ["Published Gumroad file"],
    blockers: ["Vault page says checkout is not available yet."],
    cover: null,
    group: "collection",
  },
  {
    id: "complete-vault",
    slug: "complete-intelligence-vault",
    name: "Complete Intelligence Vault",
    priceCents: 12999,
    category: "ai-prompt-packs",
    summary: "The entire current library described on the vault page: 2,000 prompts, 20 volumes. Planned launch price.",
    includes: ["2,000 prompts", "20 volumes"],
    availability: "listing-prepared",
    gumroadUrl: "https://ptotten.gumroad.com/l/rxdsm",
    purchaseEnabled: false,
    version: "vault-page-2026-11",
    fulfillment: "Gumroad download after publish.",
    readiness: "Prepared listing.",
    dependencies: ["Published Gumroad file"],
    blockers: ["Vault page says checkout is not available yet."],
    cover: null,
    group: "collection",
  },
];

const books: DigitalProduct[] = [
  {
    id: "prompt-bible",
    slug: "prompt-bible",
    name: "The Prompt Bible: 400 AI Prompts",
    priceCents: 1999,
    category: "ai-prompt-packs",
    summary: "400 organized prompt templates across 40 categories — PDF, EPUB, and plain text, plus the prompt library as JSON.",
    includes: ["PDF", "EPUB", "Plain text", "JSON library"],
    availability: "purchase-link",
    gumroadUrl: "https://ptotten.gumroad.com/l/mbntbq",
    purchaseEnabled: true,
    version: "books-page",
    fulfillment: "Instant Gumroad download. This website does not process the payment.",
    readiness: "Linked as a buy button on the live books page.",
    dependencies: ["Gumroad checkout"],
    blockers: [],
    cover: "/books/prompt-bible.jpg",
    group: "book",
  },
  {
    id: "cheat-code",
    slug: "ai-entrepreneur-cheat-code",
    name: "The AI Entrepreneur Cheat Code",
    priceCents: 999,
    category: "entrepreneurial-education",
    summary: "107 opportunity cards, 36 working prompts, and 12 business playbooks. Find the problem, sell the repair, build the system.",
    includes: ["Ebook"],
    availability: "purchase-link",
    gumroadUrl: "https://ptotten.gumroad.com/l/geavvg",
    purchaseEnabled: true,
    version: "books-page",
    fulfillment: "Instant Gumroad download.",
    readiness: "Linked as a buy button on the live books page.",
    dependencies: ["Gumroad checkout"],
    blockers: [],
    cover: "/books/entrepreneur-cheat-code.jpg",
    group: "book",
  },
  {
    id: "maxing-out",
    slug: "maxing-out-claude-pro",
    name: "Maxing Out the Claude Pro Plan",
    priceCents: 999,
    category: "productivity-systems",
    summary: "A practical guide to getting more from the Claude Pro plan. The plan itself is not included.",
    includes: ["Ebook"],
    availability: "purchase-link",
    gumroadUrl: "https://ptotten.gumroad.com/l/ynulvq",
    purchaseEnabled: true,
    version: "books-page",
    fulfillment: "Instant Gumroad download.",
    readiness: "Linked as a buy button on the live books page.",
    dependencies: ["Gumroad checkout"],
    blockers: [],
    cover: "/books/maxing-out.jpg",
    group: "book",
  },
  {
    id: "side-hustles",
    slug: "ai-side-hustles",
    name: "The Ultimate Guide to AI Side Hustles",
    priceCents: 999,
    category: "entrepreneurial-education",
    summary: "AI side hustle ideas and how to start them, written for beginners. Not a promise of income.",
    includes: ["Ebook"],
    availability: "purchase-link",
    gumroadUrl: "https://ptotten.gumroad.com/l/enysdq",
    purchaseEnabled: true,
    version: "books-page",
    fulfillment: "Instant Gumroad download.",
    readiness: "Linked as a buy button on the live books page.",
    dependencies: ["Gumroad checkout"],
    blockers: [],
    cover: "/books/ai-side-hustles.jpg",
    group: "book",
  },
  {
    id: "ai-university",
    slug: "ai-university",
    name: "AI University",
    priceCents: 999,
    category: "entrepreneurial-education",
    summary: "Learn to use AI from the ground up. Book one of the Practical Intelligence Series.",
    includes: ["Ebook"],
    availability: "purchase-link",
    gumroadUrl: "https://ptotten.gumroad.com/l/ai-university",
    purchaseEnabled: true,
    version: "books-page",
    fulfillment: "Instant Gumroad download.",
    readiness: "Linked as a buy button on the live books page.",
    dependencies: ["Gumroad checkout"],
    blockers: [],
    cover: "/books/ai-university.jpg",
    group: "book",
  },
  {
    id: "start-business",
    slug: "start-a-business-with-ai",
    name: "Start a Business with AI",
    priceCents: 999,
    category: "entrepreneurial-education",
    summary: "Start a business with AI, step by step. Book two of the Practical Intelligence Series.",
    includes: ["Ebook"],
    availability: "purchase-link",
    gumroadUrl: "https://ptotten.gumroad.com/l/start-a-business-with-ai",
    purchaseEnabled: true,
    version: "books-page",
    fulfillment: "Instant Gumroad download.",
    readiness: "Linked as a buy button on the live books page.",
    dependencies: ["Gumroad checkout"],
    blockers: [],
    cover: "/books/start-a-business-with-ai.jpg",
    group: "book",
  },
  {
    id: "scale-business",
    slug: "scale-a-business-with-ai",
    name: "Scale a Business with AI",
    priceCents: 999,
    category: "entrepreneurial-education",
    summary: "Grow a business with AI systems that keep working. Book three of the Practical Intelligence Series.",
    includes: ["Ebook"],
    availability: "purchase-link",
    gumroadUrl: "https://ptotten.gumroad.com/l/scale-a-business-with-ai",
    purchaseEnabled: true,
    version: "books-page",
    fulfillment: "Instant Gumroad download.",
    readiness: "Linked as a buy button on the live books page.",
    dependencies: ["Gumroad checkout"],
    blockers: [],
    cover: "/books/scale-a-business-with-ai.jpg",
    group: "book",
  },
  {
    id: "practical-set",
    slug: "practical-intelligence-series",
    name: "Practical Intelligence Series — 3-Book Set",
    priceCents: 1999,
    category: "entrepreneurial-education",
    summary: "AI University, Start a Business with AI, and Scale a Business with AI.",
    includes: ["3 ebooks"],
    availability: "purchase-link",
    gumroadUrl: "https://ptotten.gumroad.com/l/practical-intelligence-series-complete-3-book-set",
    purchaseEnabled: true,
    version: "books-page",
    fulfillment: "Instant Gumroad download.",
    readiness: "Linked as a buy button on the live books page.",
    dependencies: ["Gumroad checkout"],
    blockers: [],
    cover: null,
    group: "book",
  },
  {
    id: "ai-bundle",
    slug: "ai-bundle",
    name: "AI Bundle",
    priceCents: 1499,
    category: "entrepreneurial-education",
    summary: "Maxing Out the Claude Pro Plan and The Ultimate Guide to AI Side Hustles, together.",
    includes: ["2 ebooks"],
    availability: "purchase-link",
    gumroadUrl: "https://ptotten.gumroad.com/l/pcernw",
    purchaseEnabled: true,
    version: "books-page",
    fulfillment: "Instant Gumroad download.",
    readiness: "Linked as a buy button on the live books page.",
    dependencies: ["Gumroad checkout"],
    blockers: [],
    cover: null,
    group: "book",
  },
];

const approvedDrafts: DigitalProduct[] = [
  {
    id: "commercial-os",
    slug: "commercial-operating-system",
    name: "Commercial Operating System",
    priceCents: 7900,
    category: "business-toolkits",
    summary: "Approved price $79. Gumroad draft. Files are not attached in this build, so purchasing stays off.",
    includes: ["Approved commercial offer", "File delivery pending on Gumroad"],
    availability: "draft",
    gumroadUrl: null,
    purchaseEnabled: false,
    version: "approved-price-v1",
    fulfillment: "Gumroad file after the founder attaches it and publishes the listing.",
    readiness: "Price approved. Listing not publishable from this site.",
    dependencies: ["Gumroad draft published", "Deliverable file attached"],
    blockers: ["No verified Gumroad URL. Checkout URL was not invented."],
    cover: null,
    group: "approved-draft",
  },
  {
    id: "automation-dossier",
    slug: "ai-automation-opportunities-dossier",
    name: "30 AI Automation Opportunities Dossier",
    priceCents: 3900,
    category: "intelligence-reports",
    summary: "Approved price $39. Draft listing. This page does not publish the research itself.",
    includes: ["Dossier file pending attachment"],
    availability: "draft",
    gumroadUrl: null,
    purchaseEnabled: false,
    version: "approved-price-v1",
    fulfillment: "Gumroad file after publish.",
    readiness: "Price approved. Not for sale.",
    dependencies: ["File attached", "Listing published"],
    blockers: ["No verified checkout URL."],
    cover: null,
    group: "approved-draft",
  },
  {
    id: "hook-vault",
    slug: "viral-hook-and-prompt-vault",
    name: "Viral Hook and Prompt Vault",
    priceCents: 2900,
    category: "marketing-resources",
    summary: "Approved price $29. Distinct from the free in-browser generator. Draft until the file is attached.",
    includes: ["Paid vault file pending"],
    availability: "draft",
    gumroadUrl: null,
    purchaseEnabled: false,
    version: "approved-price-v1",
    fulfillment: "Gumroad file after publish.",
    readiness: "Price approved. Not for sale.",
    dependencies: ["File attached", "Listing published"],
    blockers: ["No verified checkout URL."],
    cover: null,
    group: "approved-draft",
  },
  {
    id: "local-trades",
    slug: "local-trades-agency-in-a-box",
    name: "Local Trades Agency-in-a-Box",
    priceCents: 29700,
    category: "business-toolkits",
    summary: "Approved price $297. Draft listing for a local-trades operating kit. Not a live agency engagement.",
    includes: ["Kit file pending attachment"],
    availability: "draft",
    gumroadUrl: null,
    purchaseEnabled: false,
    version: "approved-price-v1",
    fulfillment: "Gumroad file after publish. Service work is a separate inquiry.",
    readiness: "Price approved. Not for sale.",
    dependencies: ["File attached", "Listing published"],
    blockers: ["No verified checkout URL."],
    cover: null,
    group: "approved-draft",
  },
];

export const PRODUCTS: DigitalProduct[] = [...approvedDrafts, ...books, ...collections, ...volumes];

export function productBySlug(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export type SoftwareProduct = {
  slug: string;
  name: string;
  customer: string;
  problems: string[];
  verified: string[];
  unavailableClaims: string[];
  requirements: string[];
  status: "upcoming" | "pre-release";
  priceLabel: string;
  demoNote: string;
  faqs: { q: string; a: string }[];
  evidence: string;
};

export const SOFTWARE: SoftwareProduct[] = [
  {
    slug: "dualgen-studio",
    name: "DualGen Studio",
    customer: "Creators who want to clip and repurpose long videos into short posts.",
    problems: ["Long recordings sit unused.", "Repurposing is slow when every cut is done by hand."],
    verified: [
      "No accepted release was found. GitHub repository TruthSearcher11/Dualgen-Studio- is empty: no commits, README, or screenshots.",
    ],
    unavailableClaims: [
      "Not a cloud-synchronized SaaS.",
      "No clipping accuracy, export formats, or account sync are claimed.",
    ],
    requirements: ["Not published. Do not assume a desktop app, browser app, or account."],
    status: "upcoming",
    priceLabel: "Pricing not approved",
    demoNote: "Concept only. There is no product recording to play.",
    faqs: [
      { q: "Can I buy DualGen Studio today?", a: "No. There is no release artifact and no approved price." },
      { q: "Does it upload my videos to a DualGen cloud?", a: "Nothing in the inspected repository supports that. It is not offered as cloud software." },
    ],
    evidence: "Inspected 2026-12-08: empty GitHub repository Dualgen-Studio-.",
  },
  {
    slug: "small-business-intelligence-os",
    name: "Small Business Intelligence OS",
    customer: "Owners who want one place to see offers, follow-up, and simple operating numbers.",
    problems: ["Notes, invoices, and follow-ups live in different tools.", "Decisions get made from memory."],
    verified: ["No release repository or screenshot was found for this product name."],
    unavailableClaims: ["Not an enterprise SaaS suite.", "No integrations, uptime, or user counts are claimed."],
    requirements: ["Not published."],
    status: "upcoming",
    priceLabel: "Pricing not approved",
    demoNote: "A labeled synthetic walkthrough is on the product page. It is not the software.",
    faqs: [
      { q: "Is this the Founder Command Center?", a: "No. Founder Command Center is a separate local operating book. This product has no accepted build." },
    ],
    evidence: "No matching release artifact in dualgen-site.",
  },
  {
    slug: "contractor-intelligence-os",
    name: "Contractor Intelligence OS",
    customer: "Contractors who write estimates, change orders, and follow-ups themselves.",
    problems: ["Bids, change orders, and payment reminders are rebuilt for every job."],
    verified: [
      "TradeStryke OS README (private repo TruthSearcher11/TradeStryke-): contractor CRM, tagline “Win the job. Own the market.” Build 010 source import pending. Staging only. No real customer data. Production readiness and live integrations are not verified.",
    ],
    unavailableClaims: [
      "Not cloud-synchronized enterprise software.",
      "No accounting, licensing, or job-costing features are claimed beyond that README.",
    ],
    requirements: ["Not published. Staging notes say production readiness is unverified."],
    status: "pre-release",
    priceLabel: "Pricing not approved",
    demoNote: "Synthetic intake example only. No customer data.",
    faqs: [
      { q: "Can my crew log in?", a: "No shared login is offered. The inspected README does not verify production or live integrations." },
    ],
    evidence: "TradeStryke README inspected 2026-12-08. Not an acceptance test.",
  },
  {
    slug: "real-estate-intelligence-os",
    name: "Real Estate Intelligence OS",
    customer: "Independent agents and small brokerages organizing follow-up and listing notes.",
    problems: ["Lead notes and listing tasks scatter across texts and spreadsheets."],
    verified: ["No release artifact was found for this product."],
    unavailableClaims: ["Not an MLS integration.", "Not a transaction management platform."],
    requirements: ["Not published."],
    status: "upcoming",
    priceLabel: "Pricing not approved",
    demoNote: "Concept walkthrough only.",
    faqs: [{ q: "Does it connect to an MLS?", a: "No. That capability is not built or claimed." }],
    evidence: "No matching repository inspected with a release.",
  },
  {
    slug: "creative-agency-intelligence-os",
    name: "Creative Agency Intelligence OS",
    customer: "Small studios tracking briefs, drafts, and client approvals.",
    problems: ["Feedback lives in threads and the scope drifts."],
    verified: ["No release artifact was found for this product."],
    unavailableClaims: ["Not a creative suite replacement.", "No asset storage or client portal is claimed."],
    requirements: ["Not published."],
    status: "upcoming",
    priceLabel: "Pricing not approved",
    demoNote: "Concept walkthrough only.",
    faqs: [{ q: "Can clients approve work inside it?", a: "No client portal is part of a verified build." }],
    evidence: "No matching release artifact.",
  },
  {
    slug: "professional-services-intelligence-os",
    name: "Professional Services Intelligence OS",
    customer: "Consultants and professional practices who sell time and written deliverables.",
    problems: ["Proposals, delivery, and invoices are tracked separately."],
    verified: ["No release artifact was found for this product."],
    unavailableClaims: ["Not a practice-management or billing system."],
    requirements: ["Not published."],
    status: "upcoming",
    priceLabel: "Pricing not approved",
    demoNote: "Concept walkthrough only.",
    faqs: [{ q: "Does it file taxes or trust accounts?", a: "No. It is not offered as professional or financial software." }],
    evidence: "No matching release artifact.",
  },
  {
    slug: "fitness-intelligence-os",
    name: "Fitness Intelligence OS",
    customer: "Independent coaches who need a simple way to track programs and check-ins.",
    problems: ["Programs and client check-ins live in chats."],
    verified: ["No release artifact was found for this product."],
    unavailableClaims: ["Not a medical device.", "No workout-tracking hardware or health-data sync is claimed."],
    requirements: ["Not published."],
    status: "upcoming",
    priceLabel: "Pricing not approved",
    demoNote: "Concept walkthrough only.",
    faqs: [{ q: "Is this medical advice or a training plan?", a: "No. There is no product to deliver a plan, and this page is not health advice." }],
    evidence: "No matching release artifact.",
  },
];

export function softwareBySlug(slug: string) {
  return SOFTWARE.find((s) => s.slug === slug);
}

export type ServiceOffer = {
  slug: string;
  name: string;
  summary: string;
  priceCents: number | null;
  priced: boolean;
  scope: string[];
  notIncluded: string[];
  faqs: { q: string; a: string }[];
};

export const QUICK_FIX: ServiceOffer = {
  slug: "website-quick-fix",
  name: "Website Conversion Quick Fix",
  summary: "Improve your existing website without paying thousands for a complete redesign.",
  priceCents: 39700,
  priced: true,
  scope: [
    "Targeted website assessment.",
    "Up to five agreed improvements.",
    "Mobile usability improvements.",
    "Stronger calls to action.",
    "Customer inquiry experience improvements.",
    "Before-and-after walkthrough.",
    "One revision.",
    "Target delivery within two business days after payment, approved scope, and confirmed access.",
  ],
  notIncluded: [
    "A full redesign.",
    "New branding, photography, or a content rewrite of the whole site.",
    "Guaranteed rankings, revenue, or conversion rates.",
    "Work that starts before payment, scope, and access are confirmed.",
  ],
  faqs: [
    {
      q: "What does $397 include?",
      a: "A targeted assessment and up to five agreed improvements on the site you already have, plus one revision and a before-and-after walkthrough.",
    },
    {
      q: "When does the two-business-day clock start?",
      a: "After payment, an approved scope, and confirmed access. Not when the form is filled in.",
    },
    {
      q: "Can I pay on this page?",
      a: "Not yet. Stripe live payments are pending. The assessment request is recorded only when a delivery channel confirms it. Today the server confirms the request was not emailed or stored.",
    },
    {
      q: "Do you guarantee more sales?",
      a: "No. The work is the agreed improvements and the walkthrough. Results depend on the offer, the traffic, and the market.",
    },
  ],
};

export const SERVICES: ServiceOffer[] = [
  QUICK_FIX,
  {
    slug: "website-reconstruction",
    name: "Website reconstruction",
    summary: "A larger rebuild than the $397 Website Conversion Quick Fix. Scope and price are written before work starts. This page is not a quote.",
    priceCents: null,
    priced: false,
    scope: [
      "A written scope that says what is replaced and what stays.",
      "Mobile pages and a path to inquiry included only if the scope says so.",
      "One agreed review round unless the scope adds more.",
    ],
    notIncluded: [
      "The $397 quick-fix price. That offer is a different, smaller job.",
      "A start date before the scope and access are confirmed.",
      "Guaranteed rankings, traffic, or revenue.",
    ],
    faqs: [
      { q: "Is this the $397 quick fix?", a: "No. The quick fix is up to five agreed improvements on the site you have. Reconstruction is a separate conversation and has no approved price." },
      { q: "Can I pay on this page?", a: "No. Stripe is not activated, and this service is not priced." },
    ],
  },
  {
    slug: "website-development",
    name: "Website development",
    summary: "Mobile-friendly pages and a clear path from visit to inquiry. Scoped per project.",
    priceCents: null,
    priced: false,
    scope: ["A written scope before any build.", "Inquiry path included in the scope.", "No work begins from this form alone."],
    notIncluded: ["A price until the scope is agreed.", "Guaranteed search rankings."],
    faqs: [{ q: "How do I start?", a: "Request a project conversation. Pricing is inquiry-based until a scope is approved." }],
  },
  {
    slug: "ugc-advertising",
    name: "UGC advertising",
    summary: "Short-form ad concepts and, when agreed, on-camera work. The services preview described Boston-area UGC as a concept, not a booked shoot.",
    priceCents: null,
    priced: false,
    scope: ["Script or concept first.", "Usage rights agreed before filming.", "No shoot is booked from this website."],
    notIncluded: ["A published rate card.", "Usage rights beyond what a future agreement states."],
    faqs: [{ q: "Is a shoot included?", a: "Only if a later agreement says so. This page does not book talent or a date." }],
  },
  {
    slug: "ghostwriting",
    name: "Ghostwriting and copywriting",
    summary: "Founder posts, newsletters, articles, and project notes in an agreed voice.",
    priceCents: null,
    priced: false,
    scope: ["A sample of the voice before a long engagement.", "You approve anything that publishes."],
    notIncluded: ["Posting to your accounts.", "Claims you cannot stand behind."],
    faqs: [{ q: "Will you publish for me?", a: "No. Delivery is draft copy unless a scope says otherwise." }],
  },
  {
    slug: "ai-workflows",
    name: "AI workflow implementation",
    summary: "Map a repetitive task, draft the workflow, and leave a human review step in place.",
    priceCents: null,
    priced: false,
    scope: ["A written workflow.", "Human review before anything customer-facing is sent."],
    notIncluded: ["An unattended bot that emails customers.", "A guarantee the model is correct."],
    faqs: [{ q: "Do you connect my accounts?", a: "Only inside an approved scope. This website does not request passwords." }],
  },
  {
    slug: "business-automation",
    name: "Business automation",
    summary: "Small automations around inquiries, follow-up, and handoffs. Each one is scoped.",
    priceCents: null,
    priced: false,
    scope: ["One agreed process at a time.", "A rollback note before anything is turned on."],
    notIncluded: ["A full company operating system.", "Unattended financial actions."],
    faqs: [{ q: "Will this replace staff?", a: "No claim like that is made. The offer is a scoped process, not a headcount promise." }],
  },
  {
    slug: "revenue-intelligence",
    name: "Revenue intelligence consulting",
    summary: "A review of offers, follow-up, and the numbers you already have. No invented benchmarks.",
    priceCents: null,
    priced: false,
    scope: ["Work from records you provide.", "Recommendations separated from facts."],
    notIncluded: ["A forecast stated as fact.", "Access to other clients' data."],
    faqs: [{ q: "Do you guarantee revenue?", a: "No." }],
  },
  {
    slug: "digital-marketing",
    name: "Digital marketing solutions",
    summary: "Campaign pages, offers, and creative direction aimed at a specific product or service.",
    priceCents: null,
    priced: false,
    scope: ["One offer and one channel per initial scope.", "You approve anything that publishes."],
    notIncluded: ["Ad spend.", "Guaranteed reach or sales."],
    faqs: [{ q: "Do you buy ads?", a: "Not unless a written scope says so, and not from this website." }],
  },
];

export function serviceBySlug(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}

export const INTELLIGENCE = [
  { slug: "customer-acquisition", name: "Customer acquisition", question: "Where do the next customers actually come from?" },
  { slug: "customer-retention", name: "Customer retention", question: "Why do buyers leave, and what would a second purchase require?" },
  { slug: "revenue-engineering", name: "Revenue engineering", question: "Which offer, price, and follow-up are doing the work?" },
  { slug: "competitive-intelligence", name: "Competitive intelligence", question: "What are alternatives actually selling, in their words?" },
  { slug: "ai-automation", name: "AI automation", question: "Which repeated task is worth a workflow, and which one is not?" },
  { slug: "industry-intelligence", name: "Industry intelligence", question: "What changed in a trade or niche that a small operator can use?" },
  { slug: "global-markets", name: "Global market opportunities", question: "Which market is a real fit, not a translated slogan?" },
  { slug: "strategic-growth", name: "Strategic business growth", question: "What is the next constraint: offer, distribution, or delivery?" },
  { slug: "executive-decisions", name: "Executive decision-making", question: "What decision is in front of the founder this week?" },
] as const;

export type ToolPreset = {
  slug: string;
  legacyPath: string;
  title: string;
  description: string;
  platform: "tiktok" | "reels" | "youtube" | "x" | "linkedin";
  goal: "" | "educate" | "sell" | "story" | "controversy" | "list" | "before-after";
};

export const TOOLS: ToolPreset[] = [
  { slug: "pair", legacyPath: "/generator", title: "Prompt and hook generator", description: "Three hook-and-prompt pairs from the browser formula engine. Not a live model.", platform: "tiktok", goal: "" },
  { slug: "tiktok", legacyPath: "/tiktok-hook-generator", title: "TikTok hook generator", description: "The same free engine, preset for TikTok scripts.", platform: "tiktok", goal: "" },
  { slug: "youtube", legacyPath: "/youtube-hook-generator", title: "YouTube hook generator", description: "Preset for a YouTube Short or a long-form cold open.", platform: "youtube", goal: "" },
  { slug: "instagram-reels", legacyPath: "/instagram-reel-hooks", title: "Instagram Reel hooks", description: "Preset for Reels: spoken lines, on-screen text, and a short caption.", platform: "reels", goal: "" },
  { slug: "facebook-reels", legacyPath: "/facebook-reels-hooks", title: "Facebook Reels hooks", description: "Uses the Reels preset. The engine does not call Facebook.", platform: "reels", goal: "" },
  { slug: "pinterest", legacyPath: "/pinterest-video-pin-hooks", title: "Pinterest video pin hooks", description: "A hook-first preset. It does not post to Pinterest.", platform: "tiktok", goal: "educate" },
  { slug: "faceless-youtube", legacyPath: "/faceless-youtube-channel-hooks", title: "Faceless YouTube hooks", description: "YouTube preset for channels that narrate without an on-camera host.", platform: "youtube", goal: "educate" },
  { slug: "linkedin", legacyPath: "/linkedin-hook-generator", title: "LinkedIn hook generator", description: "Preset for a short LinkedIn post. No hashtag stuffing in the brief.", platform: "linkedin", goal: "" },
  { slug: "x", legacyPath: "/x-hook-generator", title: "X hook generator", description: "Preset for a post or a short thread.", platform: "x", goal: "" },
  { slug: "ai-hooks", legacyPath: "/ai-hook-generator", title: "AI hook generator", description: "Hook formulas for AI explainers. Still the local engine, not a model API.", platform: "tiktok", goal: "educate" },
  { slug: "chatgpt", legacyPath: "/chatgpt-prompt-generator", title: "ChatGPT prompt generator", description: "Prompts meant to paste into ChatGPT, Grok, or a similar tool.", platform: "linkedin", goal: "educate" },
  { slug: "blog", legacyPath: "/blog-prompt-generator", title: "Blog prompt generator", description: "Outlines and drafts for search-friendly articles. No ranking promise.", platform: "linkedin", goal: "educate" },
  { slug: "podcast", legacyPath: "/podcast-prompt-generator", title: "Podcast prompt generator", description: "Cold opens and episode prompts. It does not edit audio.", platform: "youtube", goal: "story" },
  { slug: "cold-email", legacyPath: "/cold-email-prompt-generator", title: "Cold email prompt generator", description: "Short outreach drafts. You send them. This site does not.", platform: "linkedin", goal: "sell" },
  { slug: "email-subject", legacyPath: "/email-subject-line-generator", title: "Email subject line generator", description: "Subject-line hooks paired with a prompt. Not a deliverability tool.", platform: "linkedin", goal: "sell" },
];

export function toolBySlug(slug: string) {
  return TOOLS.find((t) => t.slug === slug);
}

export const CAMPAIGNS = [
  { id: "website-quick-fix", channel: "Direct", path: "/services/website-quick-fix", utm: { source: "direct", medium: "site", campaign: "website-quick-fix" } },
  { id: "tiktok-quick-fix", channel: "TikTok", path: "/services/website-quick-fix", utm: { source: "tiktok", medium: "social", campaign: "website-quick-fix" } },
  { id: "instagram-quick-fix", channel: "Instagram", path: "/services/website-quick-fix", utm: { source: "instagram", medium: "social", campaign: "website-quick-fix" } },
  { id: "facebook-quick-fix", channel: "Facebook", path: "/services/website-quick-fix", utm: { source: "facebook", medium: "social", campaign: "website-quick-fix" } },
  { id: "linkedin-quick-fix", channel: "LinkedIn", path: "/services/website-quick-fix", utm: { source: "linkedin", medium: "social", campaign: "website-quick-fix" } },
  { id: "youtube-quick-fix", channel: "YouTube", path: "/services/website-quick-fix", utm: { source: "youtube", medium: "video", campaign: "website-quick-fix" } },
  { id: "pinterest-quick-fix", channel: "Pinterest", path: "/services/website-quick-fix", utm: { source: "pinterest", medium: "social", campaign: "website-quick-fix" } },
  { id: "reddit-quick-fix", channel: "Reddit", path: "/services/website-quick-fix", utm: { source: "reddit", medium: "social", campaign: "website-quick-fix" } },
  { id: "email-quick-fix", channel: "Email", path: "/services/website-quick-fix", utm: { source: "email", medium: "email", campaign: "website-quick-fix" } },
  { id: "search-quick-fix", channel: "Organic search", path: "/services/website-quick-fix", utm: { source: "google", medium: "organic", campaign: "website-quick-fix" } },
  { id: "commercial-os", channel: "Direct", path: "/marketplace/commercial-operating-system", utm: { source: "direct", medium: "site", campaign: "commercial-os" } },
  { id: "automation-dossier", channel: "Direct", path: "/marketplace/ai-automation-opportunities-dossier", utm: { source: "direct", medium: "site", campaign: "automation-dossier" } },
  { id: "hook-vault", channel: "Direct", path: "/marketplace/viral-hook-and-prompt-vault", utm: { source: "direct", medium: "site", campaign: "hook-vault" } },
  { id: "local-trades", channel: "Direct", path: "/marketplace/local-trades-agency-in-a-box", utm: { source: "direct", medium: "site", campaign: "local-trades" } },
  { id: "prompt-bible", channel: "Direct", path: "/marketplace/prompt-bible", utm: { source: "direct", medium: "site", campaign: "prompt-bible" } },
  { id: "os-pilot", channel: "Direct", path: "/os", utm: { source: "direct", medium: "site", campaign: "os-pilot" } },
  { id: "studio-demo", channel: "Direct", path: "/studio", utm: { source: "direct", medium: "site", campaign: "studio-demo" } },
  { id: "reconstruction", channel: "Direct", path: "/services/website-reconstruction", utm: { source: "direct", medium: "site", campaign: "website-reconstruction" } },
  { id: "enterprise", channel: "Direct", path: "/enterprise", utm: { source: "direct", medium: "site", campaign: "enterprise-license" } },
  { id: "vault", channel: "Direct", path: "/marketplace", utm: { source: "direct", medium: "site", campaign: "intelligence-vault" } },
] as const;

export function campaignById(id: string) {
  return CAMPAIGNS.find((c) => c.id === id);
}

export function campaignHref(id: string) {
  const c = campaignById(id);
  if (!c) return "/";
  const q = new URLSearchParams({
    utm_source: c.utm.source,
    utm_medium: c.utm.medium,
    utm_campaign: c.utm.campaign,
  });
  return `/go/${c.id}?${q.toString()}`;
}

export const AVAILABILITY_LABEL: Record<Availability, string> = {
  "live-free": "Free in the browser",
  "purchase-link": "Buy on Gumroad",
  "listing-prepared": "Listing prepared — checkout held",
  draft: "Draft — not for sale",
  upcoming: "Upcoming",
  inquiry: "Inquiry only",
};
