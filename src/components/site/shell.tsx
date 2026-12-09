import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { LOCALES, useLocale } from "@/lib/i18n";

const NAV = [
  { to: "/ecosystem", label: "Ecosystem" },
  { to: "/tools", label: "AI tools" },
  { to: "/marketplace", label: "Marketplace" },
  { to: "/services", label: "Services" },
] as const;

export function Shell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const { locale, setLocale } = useLocale();
  return (
    <div className="min-h-screen bg-bg text-fg">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-primary focus:px-3 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
          <Link to="/" className="flex items-center gap-2.5 text-fg">
            <img src="/brand/logo.svg" alt="" width={26} height={26} />
            <span className="font-body text-[15px] font-medium tracking-tight">DualGenAI</span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm text-muted lg:flex" aria-label="Primary">
            {NAV.map((item) => (
              <Link key={item.to} to={item.to} className="transition-colors hover:text-fg" activeProps={{ className: "text-fg" }}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/services/website-quick-fix" className="hidden h-11 items-center rounded-md bg-primary px-4 text-sm font-medium text-ink sm:inline-flex">
              Website assessment
            </Link>
            <button type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line lg:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((v) => !v)}>
              {open ? <X aria-hidden /> : <Menu aria-hidden />}
              <span className="sr-only">Menu</span>
            </button>
          </div>
        </div>
        {open ? (
          <nav id="mobile-nav" className="border-t border-line px-5 py-2 lg:hidden" aria-label="Mobile">
            {NAV.map((item) => (
              <Link key={item.to} to={item.to} className="flex h-12 items-center text-fg" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link to="/services/website-quick-fix" className="flex h-12 items-center text-primary" onClick={() => setOpen(false)}>
              Website assessment
            </Link>
          </nav>
        ) : null}
      </header>
      {locale.status === "fallback" ? (
        <p className="border-b border-line bg-surface px-5 py-2 text-center text-sm text-muted" role="status">
          Commercial copy is published in English. {locale.label} is wired and falls back to English until a reviewed translation ships.
          {locale.dir === "rtl" ? " Layout direction is right to left." : ""}
        </p>
      ) : null}
      <div id="main">{children}</div>
      <footer className="mt-24 border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-body text-sm font-medium tracking-tight">DualGenAI</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">Intelligence. Innovation. Execution. Operated by Patrick Totten in Quincy, Massachusetts. Tools run in your browser. Payments do not.</p>
          </div>
          <div className="text-sm">
            <p className="text-fg">Explore</p>
            <ul className="mt-3 space-y-2.5 text-muted">
              <li><Link to="/ecosystem" className="hover:text-fg">Ecosystem</Link></li>
              <li><Link to="/compare" className="hover:text-fg">Compare offers</Link></li>
              <li><Link to="/tools" className="hover:text-fg">AI tools</Link></li>
              <li><Link to="/books" className="hover:text-fg">Books</Link></li>
              <li><Link to="/marketplace" className="hover:text-fg">Marketplace</Link></li>
              <li><Link to="/register" className="hover:text-fg">Catalog register</Link></li>
            </ul>
          </div>
          <div className="text-sm">
            <p className="text-fg">Commercial</p>
            <ul className="mt-3 space-y-2.5 text-muted">
              <li><Link to="/services/website-quick-fix" className="hover:text-fg">$397 website offer</Link></li>
              <li><Link to="/go/$id" params={{ id: "website-quick-fix" }} className="hover:text-fg">Shareable offer link</Link></li>
              <li><Link to="/status" className="hover:text-fg">Integration status</Link></li>
              <li><Link to="/privacy" className="hover:text-fg">Privacy</Link></li>
            </ul>
          </div>
          <div>
            <label htmlFor="locale" className="text-sm text-fg">Language</label>
            <select id="locale" className="mt-3 h-11 w-full rounded-md border border-line bg-surface px-3 text-sm text-fg" value={locale.id} onChange={(e) => setLocale(e.target.value)}>
              {LOCALES.map((l) => (
                <option key={l.id} value={l.id}>{l.label}{l.status === "fallback" ? " — English fallback" : ""}</option>
              ))}
            </select>
            <p className="mt-3 text-xs text-muted">English is the commercial launch. Other languages keep layout and fall back to this copy.</p>
          </div>
        </div>
        <p className="border-t border-line px-5 py-4 text-center text-xs text-muted">© 2026 DualGen AI. No income, ranking, or conversion result is guaranteed.</p>
      </footer>
    </div>
  );
}

export function Page({ eyebrow, title, lede, children }: { eyebrow?: string; title: string; lede?: string; children: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-6xl px-5 py-14 sm:py-16">
      {eyebrow ? <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-primary">{eyebrow}</p> : null}
      <h1 className="mt-4 max-w-3xl text-4xl text-fg sm:text-5xl">{title}</h1>
      {lede ? <p className="mt-4 max-w-2xl text-lg text-muted">{lede}</p> : null}
      <div className="mt-12">{children}</div>
    </article>
  );
}

export function Status({ children }: { children: React.ReactNode }) {
  return <p className="rounded-md border border-line bg-surface px-4 py-3 text-sm text-muted">{children}</p>;
}
