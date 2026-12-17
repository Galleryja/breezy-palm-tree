import type { Metadata } from "next";
import { ProductCard } from "@/components/product-card";
import { productsByFormat } from "@/data/products";

export const metadata: Metadata = {
  title: "The Range",
  description:
    "Organic essential oil blends, each as a whipped tallow balm and as a perfume roller. Grass-fed tallow, organic mango butter, organic jojoba and squalane throughout.",
};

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

/**
 * The category row under the banner.
 *
 * The labels are the client's, and they are not the section headings
 * below: Moisturizers points at the balms, Perfume at the rollers,
 * Gift Bags at the sets. The ids are load-bearing —
 * components/site-header.tsx links to /products#rollers.
 *
 * The pictures are line drawings on white, not photographs. The jar
 * is the client's own drawing; the roller is drawn to match it,
 * because the roller photograph is a white bottle on grey and once
 * the grey is taken out there is almost nothing left of it — at the
 * 96px this row stands at, the keyed photograph reads as an empty
 * tile. Gift Bags shows both, which is what a set holds.
 */
const CATEGORIES = [
  {
    id: "balms",
    label: "Moisturizers",
    image: "/products/cat-moisturizers.jpg",
  },
  { id: "rollers", label: "Perfume", image: "/products/cat-perfume.jpg" },
  { id: "gift-sets", label: "Gift Bags", image: "/products/cat-gift-sets.jpg" },
];

export default function ProductsPage() {
  const balms = productsByFormat("balm");
  const rollers = productsByFormat("roller");
  const sets = productsByFormat("set");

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
        </header>
      </section>

      {/* The category row, under the picture rather than on it, at the
          client's direction. Three rectangles kept deliberately short
          — 64px on a phone, 96px from lg — so the row is a way down the
          page and not a second banner. Every one clears the 44px tap
          floor at its shortest.

          The drawings sit on white and hold the right of each tile,
          so the label has the left to itself and needs no wash under
          it. */}
      <nav aria-label="Categories" className="wrap pt-5">
        <ul className="grid grid-cols-3 gap-2.5 sm:gap-4">
          {CATEGORIES.map((c) => (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                className="group relative isolate flex h-16 items-end overflow-hidden rounded-xl border border-line bg-white sm:h-20 lg:h-24"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.image}
                  alt=""
                  className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-300 md:group-hover:scale-105"
                />
                <span className="w-full px-2.5 pb-2 label text-[10px] uppercase leading-tight tracking-[0.08em] text-ink sm:px-3 sm:pb-2.5 sm:text-xs sm:tracking-[0.14em]">
                  {c.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="wrap pb-16 pt-12">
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
              Whipped Tallow
            </h2>
            {/* Client-written. */}
            <p className="text-base leading-relaxed text-ink-soft">
              A dreamy daily whip that helps hydrate, smooth, and nourish.
            </p>
          </div>
          <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {balms.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>

        {/* The id is load-bearing: components/site-header.tsx links to
            /products#rollers. */}
        <div id="rollers" className="rule mt-20 scroll-mt-24 pt-12">
          <h2 className="display-soft text-3xl text-ink-soft">Perfume Oil</h2>
          <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {rollers.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>

        {/* The sets, which this section used to say were still being
          put together. They are a catalogue entry now: data/products.ts
          builds one for every blend whose balm and roller are both on
          sale, so this grid fills and empties with the range rather
          than with anything written here. */}
        <div id="gift-sets" className="rule mt-20 scroll-mt-24 pt-12">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-4">
            <h2 className="display-soft text-3xl text-ink-soft">Gift Sets</h2>
            <p className="text-base leading-relaxed text-ink-soft">
              Whipped Tallow and Perfume Oil in one blend, bought together.
            </p>
          </div>
          <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {sets.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
