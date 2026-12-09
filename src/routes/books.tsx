import { createFileRoute, Link } from "@tanstack/react-router";
import { PRODUCTS } from "@/data/catalog";
import { Page } from "@/components/site/shell";
import { formatMoney, useLocale } from "@/lib/i18n";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/books")({
  head: () => pageHead("AI books — DualGenAI", "Ebooks by Patrick Totten. Purchase links are the Gumroad URLs already used on dualgenai.com/books. Guides, not income promises.", "/books"),
  component: BooksPage,
});

function BooksPage() {
  const { locale } = useLocale();
  const books = PRODUCTS.filter((p) => p.group === "book");
  return (
    <Page eyebrow="Books" title="Books by Patrick Totten" lede="The generator stays free. These ebooks go further. Each buy button leaves this site for Gumroad.">
      <div className="grid gap-6 sm:grid-cols-2">
        {books.map((book) => (
          <article key={book.id} className="border border-line p-4">
            {book.cover ? <img src={book.cover} alt={`${book.name} cover`} className="mb-4 h-48 w-36 object-cover" /> : null}
            <h2 className="text-2xl">{book.name}</h2>
            <p className="mt-2 text-sm text-muted">{book.summary}</p>
            <p className="mt-3">{book.priceCents ? formatMoney(book.priceCents, locale.intl) : ""}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {book.gumroadUrl ? <a className="inline-flex h-11 items-center bg-primary px-4 text-sm font-medium text-ink" href={book.gumroadUrl}>Buy on Gumroad</a> : null}
              <Link to="/marketplace/$slug" params={{ slug: book.slug }} className="inline-flex h-11 items-center border border-line px-4 text-sm">Details</Link>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-8 max-w-2xl text-sm text-muted">These are templates, playbooks, and guides. A prompt still needs your context. No book guarantees income or identical output from any AI tool.</p>
    </Page>
  );
}
