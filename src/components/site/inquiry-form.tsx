import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitInquiry, type InquiryPayload } from "@/lib/inquiry.functions";
import { trackLead } from "@/lib/track";

const INTENTS = [
  { id: "assessment", label: "Complimentary website assessment" },
  { id: "service", label: "Service inquiry" },
  { id: "product", label: "Product inquiry" },
  { id: "consultation", label: "Consultation request" },
  { id: "pilot", label: "Pilot or demonstration application" },
] as const;

export function InquiryForm({
  intent = "assessment",
  subject = "",
  compact = false,
  qualify = false,
}: {
  intent?: InquiryPayload["intent"];
  subject?: string;
  compact?: boolean;
  qualify?: boolean;
}) {
  const send = useServerFn(submitInquiry);
  const [startedAt, setStartedAt] = useState(0);
  const [status, setStatus] = useState<"idle" | "working" | "held" | "accepted" | "spam" | "invalid">("idle");
  const [detail, setDetail] = useState("");
  const [draft, setDraft] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [utm, setUtm] = useState({ source: "", medium: "", campaign: "" });

  useEffect(() => {
    setStartedAt(Date.now());
    const q = new URLSearchParams(window.location.search);
    const stored = {
      source: q.get("utm_source") || sessionStorage.getItem("utm_source") || "",
      medium: q.get("utm_medium") || sessionStorage.getItem("utm_medium") || "",
      campaign: q.get("utm_campaign") || sessionStorage.getItem("utm_campaign") || "",
    };
    if (q.get("utm_source")) sessionStorage.setItem("utm_source", stored.source);
    if (q.get("utm_medium")) sessionStorage.setItem("utm_medium", stored.medium);
    if (q.get("utm_campaign")) sessionStorage.setItem("utm_campaign", stored.campaign);
    setUtm(stored);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload: InquiryPayload = {
      intent: String(form.get("intent") || intent) as InquiryPayload["intent"],
      name: String(form.get("name") || "").trim(),
      email: String(form.get("email") || "").trim(),
      company: String(form.get("company") || "").trim(),
      website: String(form.get("website") || "").trim(),
      role: String(form.get("role") || "").trim(),
      timeline: String(form.get("timeline") || "").trim(),
      message: String(form.get("message") || "").trim(),
      consent: form.get("consent") === "yes",
      companyWebsite: String(form.get("company_website") || ""),
      startedAt,
      utmSource: utm.source,
      utmMedium: utm.medium,
      utmCampaign: utm.campaign,
      path: window.location.pathname,
    };
    const nextErrors: string[] = [];
    if (payload.name.length < 2) nextErrors.push("Add your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) nextErrors.push("Add a valid email address.");
    if (payload.message.length < 12) nextErrors.push("Describe the request in a sentence or two.");
    if (!payload.consent) nextErrors.push("Consent is required before a request can be prepared.");
    setErrors(nextErrors);
    if (nextErrors.length) {
      setStatus("invalid");
      return;
    }
    setStatus("working");
    trackLead(payload.intent, payload.path);
    const text = [
      `Intent: ${payload.intent}`,
      subject ? `Subject: ${subject}` : "",
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Company: ${payload.company || "—"}`,
      `Website: ${payload.website || "—"}`,
      `Role: ${payload.role || "—"}`,
      `Timeline: ${payload.timeline || "—"}`,
      `Path: ${payload.path}`,
      `UTM: ${payload.utmSource || "—"} / ${payload.utmMedium || "—"} / ${payload.utmCampaign || "—"}`,
      "",
      payload.message,
    ].filter(Boolean).join("\n");
    setDraft(text);
    try {
      const result = await send({ data: payload });
      if (result.ok && result.code === "accepted") {
        setStatus("accepted");
        setDetail("The inquiry channel accepted this request.");
      } else if (result.code === "spam") setStatus("spam");
      else if (result.code === "not_configured") {
        setStatus("held");
        setDetail(result.detail);
      } else setStatus("invalid");
    } catch {
      setStatus("held");
      setDetail("The server did not confirm receipt. Nothing should be treated as delivered.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 border border-line bg-surface p-5" noValidate>
      <p className="text-sm text-muted">
        This form checks the fields, then asks the server to accept the request. If no inquiry channel is configured, nothing is delivered and the note stays on this page.
      </p>
      {!compact ? (
        <label className="text-sm">
          Request type
          <select name="intent" defaultValue={intent} className="mt-1 h-11 w-full border border-line bg-bg px-3">
            {INTENTS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
        </label>
      ) : <input type="hidden" name="intent" value={intent} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm">Name
          <input name="name" autoComplete="name" className="mt-1 h-11 w-full border border-line bg-bg px-3" />
        </label>
        <label className="text-sm">Email
          <input name="email" type="email" autoComplete="email" className="mt-1 h-11 w-full border border-line bg-bg px-3" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm">Company
          <input name="company" autoComplete="organization" className="mt-1 h-11 w-full border border-line bg-bg px-3" />
        </label>
        <label className="text-sm">Website
          <input name="website" type="url" placeholder="https://" className="mt-1 h-11 w-full border border-line bg-bg px-3" />
        </label>
      </div>
      {qualify ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm">Your role
            <input name="role" className="mt-1 h-11 w-full border border-line bg-bg px-3" placeholder="Founder, operator" />
          </label>
          <label className="text-sm">Timing
            <select name="timeline" defaultValue="" className="mt-1 h-11 w-full border border-line bg-bg px-3">
              <option value="">Not stated</option>
              <option value="this-month">This month</option>
              <option value="this-quarter">This quarter</option>
              <option value="researching">Researching only</option>
            </select>
          </label>
        </div>
      ) : null}
      <label className="text-sm">What do you need?
        <textarea name="message" rows={5} defaultValue={subject ? `Regarding ${subject}. ` : ""} className="mt-1 w-full border border-line bg-bg px-3 py-2" />
      </label>
      <label className="flex items-start gap-3 text-sm text-muted">
        <input name="consent" value="yes" type="checkbox" className="mt-1 h-4 w-4" />
        <span>I agree that DualGenAI may contact me about this request once an inquiry channel is connected. I understand nothing is sent today if the status says so. See the privacy note.</span>
      </label>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>Company website<input name="company_website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {utm.campaign ? <p className="text-xs text-muted">Campaign noted in this browser only: {utm.source} / {utm.medium} / {utm.campaign}. It is not transmitted to a CRM.</p> : null}
      <button type="submit" className="h-11 bg-primary px-5 text-sm font-medium text-ink" disabled={status === "working"}>
        {status === "working" ? "Checking…" : "Submit request"}
      </button>
      {errors.length ? <ul className="text-sm text-primary" role="alert">{errors.map((err) => <li key={err}>{err}</li>)}</ul> : null}
      {status === "accepted" ? (
        <p role="status" className="border border-line bg-bg p-4 text-sm text-fg">Request received. This is not a payment receipt and it does not start the work.</p>
      ) : null}
      {status === "spam" ? <p role="status" className="text-sm text-muted">This looked like an automated submission. It was not sent.</p> : null}
      {status === "held" ? (
        <div role="status" className="border border-line bg-bg p-4 text-sm">
          <p className="text-fg">Not delivered.</p>
          <p className="mt-2 text-muted">{detail}</p>
          <p className="mt-2 text-muted">Copy the prepared note and hold it until an inbox is approved. The weekly hook list is a separate MailerLite form and is not this request.</p>
          <textarea readOnly value={draft} rows={8} className="mt-3 w-full border border-line bg-surface p-2 font-body text-xs" />
          <button type="button" className="mt-3 h-11 border border-line px-4 text-sm" onClick={() => navigator.clipboard.writeText(draft)}>Copy note</button>
        </div>
      ) : null}
    </form>
  );
}
