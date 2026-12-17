import type { Metadata } from "next";
import Link from "next/link";
import { RangeCard } from "@/components/range-card";
import { formatLabel, productsByFormat, type Product } from "@/data/products";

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
      {/* The client's line under the banner, before the row of
          categories. It is the only place on the site that says the
          shape of the range in one breath: two scents, two forms. */}
      <section className="wrap pt-7">
        <p className="max-w-[58ch] text-lg leading-relaxed text-ink-soft">
          Two scents, each made two ways: whipped tallow for your skin and a
          perfume oil to carry. Every one starts with grass-fed tallow, organic
          mango butter, jojoba and squalane, and nothing you don&apos;t need.
        </p>
      </section>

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

      <div className="wrap pb-16">
        <Range
          id="balms"
          label={`${formatLabel("balm")} · ${balms[0]?.size ?? ""}`}
          heading="Whipped Tallow"
          lead_rule={false}
          lead="A moisturizer that works with your skin. Whipped light, it melts in, helps lock in moisture and leaves skin soft and visibly supple."
          products={balms}
        />

        {/* The id is load-bearing: components/site-header.tsx links to
            /products#rollers. */}
        <Range
          id="rollers"
          label={`Natural perfume in jojoba · ${rollers[0]?.size ?? ""}`}
          heading="Perfume Oil"
          lead="No spray. No alcohol. Just scent. The same blends as the whipped tallow, in jojoba, made to carry. It sits close to your skin and unfolds slowly through the day."
          products={rollers}
        />

        {/* The sets build themselves: data/products.ts makes one for
            every blend whose whipped tallow and roller are both on
            sale, so this section fills and empties with the range. */}
        <Range
          id="gift-sets"
          label="Whipped Tallow + Perfume Oil"
          heading="The Pair"
          lead="Whipped tallow first, scent second. It softens your skin and holds the scent, and the perfume oil layers on top so it lasts longer. One scent, two steps, ready to give or keep."
          products={sets}
        />

        {/* The preview closes on this, pointing at a scent quiz. The
            site already has that quiz -- it is the top of
            /talk-with-six -- so the band points there rather than
            anywhere new. */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-paper-deep p-7 lg:p-10">
          <div>
            <h2 className="display text-2xl leading-tight text-ink sm:text-3xl">
              Not sure which scent?
            </h2>
            <p className="mt-2 text-base leading-relaxed text-ink-soft">
              A few quick questions. We&apos;ll match you with your Six.
            </p>
          </div>
          <Link
            href="/talk-with-six"
            className="inline-flex min-h-11 items-center rounded-full bg-ink px-7 py-3 label text-sm text-paper transition-colors hover:bg-accent"
          >
            Find your Six &rarr;
          </Link>
        </div>
      </div>
    </>
  );
}

/**
 * One format: its name and size on the left, the client's paragraph on
 * the right, and the cards under both.
 *
 * scroll-mt clears the sticky header, whose bottom edge is at 97px on a
 * phone and 121px from sm up. The category row above links here, and so
 * does the site header.
 */
function Range({
  id,
  label,
  heading,
  lead,
  products,
  lead_rule = true,
}: {
  id: string;
  label: string;
  heading: string;
  lead: string;
  products: Product[];
  /** The first section opens straight under the category row, so it
      takes no rule above it. */
  lead_rule?: boolean;
}) {
  if (products.length === 0) return null;

  return (
    <section
      id={id}
      className={`scroll-mt-36 pt-11 ${lead_rule ? "rule" : ""}`}
    >
      <div className="mb-6 grid items-end gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-7">
        <div>
          <p className="label text-xs uppercase tracking-[0.18em] text-ink-soft">
            {label}
          </p>
          <h2 className="mt-1.5 display text-3xl leading-tight text-ink sm:text-4xl lg:text-[2.9rem]">
            {heading}
          </h2>
        </div>
        <p className="text-base leading-relaxed text-ink-soft md:text-[1.05rem]">
          {lead}
        </p>
      </div>

      {/* auto-fit, not a fixed column count: a section holds two
          products today and three the day Balanced comes back, and
          auto-fit drops the empty track instead of leaving a hole where
          a third card would be. */}
      <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(17.5rem,1fr))]">
        {products.map((product) => (
          <RangeCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  );
}
