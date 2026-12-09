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
    return {
      ok: false as const,
      code: "not_configured" as const,
      detail:
        "No inquiry inbox, CRM, or database is configured. This request was not emailed, stored, or paid.",
    };
  });
