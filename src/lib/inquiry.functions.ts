import { createServerFn } from "@tanstack/react-start";

export type InquiryPayload = {
  intent: "assessment" | "service" | "product" | "consultation" | "pilot";
  name: string;
  email: string;
  company: string;
  website: string;
  role: string;
  timeline: string;
  message: string;
  consent: boolean;
  companyWebsite: string;
  startedAt: number;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  path: string;
};

export const submitInquiry = createServerFn({ method: "POST" })
  .validator((data: InquiryPayload) => data)
  .handler(async ({ data }) => {
    if (data.companyWebsite.trim()) {
      return { ok: false as const, code: "spam" as const };
    }
    if (!data.consent || Date.now() - data.startedAt < 800) {
      return { ok: false as const, code: "invalid" as const };
    }
    const webhook = readInquiryWebhook();
    if (!webhook) {
      return {
        ok: false as const,
        code: "not_configured" as const,
        detail:
          "No inquiry inbox, CRM, or database is configured. This request was not emailed, stored, or paid.",
      };
    }
    const { companyWebsite: _trap, ...safe } = data;
    try {
      const response = await fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({ source: "dualgenai-inquiry", ...safe }),
      });
      if (!response.ok) {
        return {
          ok: false as const,
          code: "not_configured" as const,
          detail:
            "The inquiry channel did not accept the request. Nothing was confirmed as delivered.",
        };
      }
      return { ok: true as const, code: "accepted" as const };
    } catch {
      return {
        ok: false as const,
        code: "not_configured" as const,
        detail:
          "The inquiry channel could not be reached. Nothing was confirmed as delivered.",
      };
    }
  });

function readInquiryWebhook() {
  const raw = typeof process !== "undefined" ? process.env.INQUIRY_WEBHOOK_URL : undefined;
  const value = raw?.trim() ?? "";
  if (!value.startsWith("https://")) return "";
  return value;
}
