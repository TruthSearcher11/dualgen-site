/** First-party note only. Nothing is sent to an analytics vendor. */
export function trackLead(intent: string, path: string) {
  try {
    const raw = sessionStorage.getItem("dg-events");
    const prev = raw ? (JSON.parse(raw) as unknown[]) : [];
    const next = [...(Array.isArray(prev) ? prev : []), { event: "lead_prepared", intent, path, t: Date.now() }].slice(-30);
    sessionStorage.setItem("dg-events", JSON.stringify(next));
  } catch {
    /* storage can be blocked; the inquiry still proceeds */
  }
}
