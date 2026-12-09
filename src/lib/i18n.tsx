import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export const LOCALES = [
  { id: "en", label: "English", dir: "ltr" as const, intl: "en-US", status: "complete" as const },
  { id: "es", label: "Español", dir: "ltr" as const, intl: "es-ES", status: "fallback" as const },
  { id: "pt", label: "Português", dir: "ltr" as const, intl: "pt-BR", status: "fallback" as const },
  { id: "fr", label: "Français", dir: "ltr" as const, intl: "fr-FR", status: "fallback" as const },
  { id: "de", label: "Deutsch", dir: "ltr" as const, intl: "de-DE", status: "fallback" as const },
  { id: "ar", label: "العربية", dir: "rtl" as const, intl: "ar", status: "fallback" as const },
  { id: "hi", label: "हिन्दी", dir: "ltr" as const, intl: "hi-IN", status: "fallback" as const },
  { id: "id", label: "Bahasa Indonesia", dir: "ltr" as const, intl: "id-ID", status: "fallback" as const },
];

export type LocaleId = (typeof LOCALES)[number]["id"];

const KEY = "dualgen-locale";

const Ctx = createContext<{
  locale: (typeof LOCALES)[number];
  setLocale: (id: string) => void;
} | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [id, setId] = useState<LocaleId>("en");
  useEffect(() => {
    const saved = window.localStorage.getItem(KEY);
    const found = LOCALES.find((l) => l.id === saved);
    if (found) setId(found.id);
  }, []);
  const locale = LOCALES.find((l) => l.id === id) ?? LOCALES[0]!;
  useEffect(() => {
    document.documentElement.lang = locale.id === "pt" ? "pt" : locale.id;
    document.documentElement.dir = locale.dir;
    window.localStorage.setItem(KEY, locale.id);
  }, [locale]);
  const value = useMemo(
    () => ({
      locale,
      setLocale: (next: string) => {
        const found = LOCALES.find((l) => l.id === next);
        if (found) setId(found.id);
      },
    }),
    [locale],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLocale() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("Locale missing");
  return ctx;
}

export function formatMoney(cents: number, intl: string) {
  return new Intl.NumberFormat(intl, { style: "currency", currency: "USD" }).format(cents / 100);
}
