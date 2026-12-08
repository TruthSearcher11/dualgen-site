import { useState } from "react";
import { SITE } from "@/lib/site";

export function Newsletter() {
  const [note, setNote] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setPending(true);
    setNote("");
    try {
      const response = await fetch(SITE.mailerLiteAction, { method: "POST", body: data });
      const json = (await response.json()) as { success?: boolean };
      if (json && json.success) {
        window.location.href = "/thank-you";
        return;
      }
      setNote("MailerLite did not confirm the signup. Check the address and try again. You are not on the list unless this succeeds.");
    } catch {
      setNote("The signup request did not confirm receipt. Use the form on the current dualgenai.com homepage if this preview cannot reach MailerLite.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3 border border-line bg-surface p-5 sm:grid-cols-[1fr_auto] sm:items-end">
      <input type="hidden" name="ml-submit" value="1" />
      <input type="hidden" name="anticsrf" value="true" />
      <label className="text-sm">
        Email for the free weekly pack
        <input name="fields[email]" type="email" required autoComplete="email" placeholder="you@company.com" className="mt-1 h-11 w-full border border-line bg-bg px-3" />
      </label>
      <button className="h-11 bg-primary px-4 text-sm font-medium text-ink" disabled={pending} type="submit">
        {pending ? "Sending…" : "Send me the pack"}
      </button>
      <p className="text-xs text-muted sm:col-span-2">Unsubscribe anytime. A success page appears only if MailerLite returns success. The generator stays free either way.</p>
      {note ? <p className="text-sm text-primary sm:col-span-2" role="status">{note}</p> : null}
    </form>
  );
}
