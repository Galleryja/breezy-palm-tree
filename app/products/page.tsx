import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { productsByFormat } from "@/data/products";

export const metadata: Metadata = {
  title: "The Range",
  description:
    "Organic essential oil blends, each as a whipped tallow balm and as a perfume roller. Grass-fed tallow, organic mango butter, organic jojoba and squalane throughout.",
};

/**
 * The jump list under the headline.
 *
 * Tallow Balm and Roller are named exactly as the home page names
 * them, so a reader who arrives from there finds the same words. Gift
 * Sets is the third category the client asked for; nothing is in the
 * catalogue for it yet, so its section says so plainly rather than
 * the link going nowhere.
 *
 * The ids are load-bearing: components/site-header.tsx links to
 * /products#rollers.
 */
const CATEGORIES = [
  { id: "balms", label: "Tallow Balm" },
  { id: "rollers", label: "Roller" },
  { id: "gift-sets", label: "Gift Sets" },
];

export default function ProductsPage() {
  const balms = productsByFormat("balm");
  const rollers = productsByFormat("roller");

  return (
    <section className="wrap py-16">
      <header className="measure">
        <p className="label text-xs uppercase tracking-[0.22em] text-ink-faint">
          The range
        </p>

        {/* Two lines, the same pairing the home page's headline uses:
            the statement in display, the follow-on in display-soft at
            ink-soft. One h1, with the second line inside it, so the
            page keeps a single heading and a screen reader reads the
            whole thought rather than a fragment. */}
        <h1 className="mt-4 display text-4xl leading-tight text-ink">
          Meet the Lineup.{" "}
          <span className="display-soft text-ink-soft">Made to work.</span>
        </h1>

        {/* Smaller than the section headings it points at, on purpose:
            this is a way down the page, not a second headline. Same
            chip as the row on Talk with Six, so the two pages share
            one jump-list treatment. min-h-11 keeps every chip at the
            44px tap floor. */}
        <nav aria-label="Categories" className="mt-7 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="inline-flex min-h-11 items-center rounded-full border border-line bg-header px-4 label text-xs uppercase tracking-[0.14em] text-ink-soft transition-colors hover:border-ink hover:text-ink"
            >
              {c.label}
            </a>
          ))}
        </nav>
      </header>

      {/* scroll-mt clears the sticky header. Measured rather than
          assumed: the bar's bottom edge is at 97px on a phone and
          121px from sm up, so the 96px of scroll-mt-24 this carried
          left the heading behind the bar on a desktop. 144px clears
          it, and lands this heading at the same height as the two
          below, whose ruled pt-12 pushes them down by 48 of their
          own. Nothing linked to #balms until the category row above
          was added, so the gap had never shown. */}
      <div id="balms" className="mt-14 scroll-mt-36">
        <h2 className="display-soft text-3xl text-ink-soft">
          The Tallow Balm
        </h2>
        <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {balms.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>

      <div id="rollers" className="rule mt-20 scroll-mt-24 pt-12">
        <h2 className="display-soft text-3xl text-ink-soft">The Roller</h2>
        <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {rollers.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>

      {/* The third category has no products yet. The chip above still
          has to land somewhere, so it lands here and the section says
          what is true: the sets are not made up yet, and here is how
          to be told when they are.

          The notify link goes to /contact rather than straight into a
          mailto, the same route the Coming Soon card on Talk with Six
          takes: a mailto drops the visitor into their own mail app
          with an empty window. The subject rides in the query string. */}
      <div id="gift-sets" className="rule mt-20 scroll-mt-24 pt-12">
        <h2 className="display-soft text-3xl text-ink-soft">Gift Sets</h2>
        <div className="measure mt-6">
          <p className="label text-xs uppercase tracking-[0.22em] text-ink">
            Coming soon
          </p>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            We are putting the sets together now &mdash; a balm and its
            roller, boxed as a pair. Everything in them is already on this
            page; the box is what is left to make.
          </p>
          <Link
            href={`/contact?subject=${encodeURIComponent(
              "Tell me when the gift sets are ready",
            )}`}
            className="mt-6 inline-flex min-h-11 items-center rounded-full bg-ink px-7 py-3.5 label text-sm text-paper transition-colors hover:bg-accent"
          >
            Tell Me When They&apos;re Ready
          </Link>
        </div>
      </div>
    </section>
  );
}
