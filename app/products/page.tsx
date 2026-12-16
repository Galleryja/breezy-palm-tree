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
/**
 * The banner photograph.
 *
 * Client-supplied, and prepared for this slot rather than dropped in
 * whole: cropped from 4:3 to a 2.41:1 band so the browser is not
 * throwing most of the frame away, then taken slightly out of focus
 * with a 3.5px Gaussian blur at full size — enough to stop the
 * bracts competing with the headline, not so much that the picture
 * reads as a mistake. Lightened after that: a wide bloom screened
 * back in, the blacks lifted, the contrast eased, the near-neutral
 * pixels pulled from warm to the site's own cool white, and the
 * highlights lifted toward white. The result is filtered sun rather
 * than the flat midday frame it started as.
 */
const BANNER_IMAGE = "/products-banner.jpg";

const CATEGORIES = [
  { id: "balms", label: "Tallow Balm" },
  { id: "rollers", label: "Roller" },
  { id: "gift-sets", label: "Gift Sets" },
];

export default function ProductsPage() {
  const balms = productsByFormat("balm");
  const rollers = productsByFormat("roller");

  return (
    <>
      {/* The page opens on a banner with the heading over it.

          Full-bleed: <main> carries no padding, so this sits outside
          the .wrap cap and the content inside it puts the cap back.
          It does not pull up under the header the way the home page's
          hero does — components/site-header.tsx only goes transparent
          on "/", so here the bar is the white surface it always is and
          the picture starts beneath it.

          items-end rather than centred: the type sits on the floor of
          the picture, where the scrim below is heaviest and where it
          runs straight into the first section. isolate makes the -z-10
          on the picture and the scrim local to this section rather
          than putting them behind the page.

          Kept short on purpose, at the client's direction: it is a
          band carrying a heading, not a hero. The floors are low
          enough that at most widths the height is simply the type
          plus its padding, and they only bite on a wide screen where
          the headline fits on one line. */}
      <section className="relative isolate flex min-h-[200px] items-end overflow-hidden bg-ink py-8 sm:min-h-[220px] sm:py-9 lg:min-h-[240px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={BANNER_IMAGE}
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_38%]"
        />

        {/* The veil, not a scrim.

            The photograph is now light: bougainvillea against a
            bright wall in filtered sun, bloomed and hazed, with the
            blacks lifted. White type cannot survive on that at any
            sensible opacity, so the heading is set in the site's own
            ink instead and this gradient lifts the surface further
            rather than darkening it. Heaviest at the bottom, where
            the type sits.

            The stops are measured, not guessed: taken on the real
            painted glyphs over this surface with the type blanked
            out, which is the only way to measure a backdrop rather
            than an antialiased glyph edge. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-white/65 via-white/48 via-60% to-white/28"
        />

        <header className="wrap w-full">
          <p className="label text-xs uppercase tracking-[0.22em] text-ink">
            The range
          </p>

          {/* One line. It was two, with "Made to work." trailing in
              the softer tone the home page's headline uses, and that
              second sentence is gone at the client's direction. A step
              larger than it was on paper: it has a photograph to hold
              its own against. */}
          <h1 className="mt-2.5 display text-4xl leading-tight text-ink sm:text-5xl">
            Meet the Lineup.
          </h1>

          {/* Smaller than the section headings they point at, on
              purpose: this is a way down the page, not a second
              headline. Outlined in ink on a white wash rather than
              the white-on-dark the home page's Shop button uses: this
              banner is light, so the pills have to be too. min-h-11
              keeps every chip at the 44px tap floor. */}
          <nav aria-label="Categories" className="mt-5 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="inline-flex min-h-11 items-center rounded-full border border-ink/35 bg-white/55 px-4 label text-xs uppercase tracking-[0.14em] text-ink backdrop-blur-sm transition-colors hover:bg-ink hover:text-paper"
              >
                {c.label}
              </a>
            ))}
          </nav>
        </header>
      </section>

      <section className="wrap pb-16 pt-14">
        {/* scroll-mt clears the sticky header. Measured rather than
          assumed: the bar's bottom edge is at 97px on a phone and
          121px from sm up, so the 96px of scroll-mt-24 this carried
          left the heading behind the bar on a desktop. 144px clears
          it, and lands this heading at the same height as the two
          below, whose ruled pt-12 pushes them down by 48 of their
          own. Nothing linked to #balms until the category row above
          was added, so the gap had never shown. */}
        <div id="balms" className="scroll-mt-36">
          {/* The line sits beside the heading from sm up and drops
              under it on a phone, where 3xl plus a sentence does not
              fit on one line. Baseline-aligned rather than centred, so
              the sentence sits on the heading's own baseline instead
              of floating in the middle of its cap height. */}
          <div className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-4">
            <h2 className="display-soft text-3xl text-ink-soft">
              The Tallow Balm
            </h2>
            {/* Client-written. */}
            <p className="text-base leading-relaxed text-ink-soft">
              The dreamy daily whip that helps hydrate, smooth and nourish.
            </p>
          </div>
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
    </>
  );
}
