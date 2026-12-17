import type { Metadata } from "next";
import Link from "next/link";
import { WHY_BOTANICALS, WHY_TALLOW } from "@/data/products";

export const metadata: Metadata = {
  title: "Approach",
  description:
    "What grass-fed tallow actually does for skin, what goes into every jar, and why the range stays small.",
};

/* The picture band at the top of the page: the five photographs side
   by side rather than one at a time.

   Order is read against the scrim, not the page. The scrim leans left
   from lg, so the two panels the type sits over are the atmospheric
   ones -- the coast and the aloe -- and the three that carry product
   stand on the open right, where they are actually legible.

   object-position is per panel because the sources are 3:2 and a
   panel is taller than it is wide: the whole crop overflows sideways,
   so this picks which slice of each frame is kept. */
const BAND: { src: string; alt: string; crop: string }[] = [
  // The water first, the jar second: left of the row is where the veil
  // is heaviest, so the abstract frame stands there and the one that
  // carries the product gets the open right.
  { src: "/about/drops.jpg", alt: "", crop: "object-[46%_50%]" },
  {
    src: "/about/whip.jpg",
    alt: "A jar of Six whipped tallow, open, in hard sunlight.",
    crop: "object-[50%_50%]",
  },
];

export default function AboutPage() {
  return (
    <article>
      {/* The page opens on the pictures rather than beside them.

          Full-bleed, so this sits at the top level rather than inside
          a .wrap: <main> carries no padding, a section here runs edge
          to edge, and the .wrap inside puts the reading column back.
          It replaces the two-column header the page used to open on,
          where the picture was a 4:3 card in the right-hand column.

          Two of the client's photographs rather than one, standing side
          by side: water on a pale ground, and the open jar. They are
          the brand's own light, and together they say more about what
          the page is arguing than either would alone.

          Both are lifted to a high key and warmed a little, and the
          band takes ink type over a white veil -- the same way the
          closing band and the range page's banner work. The jar on wet
          black rock was in this set and is not any more: it is the one
          frame that cannot be made sunlit.

          The prose keeps the left-hand half. The scrim leans that way
          from lg, so the subject of each frame -- which sits near the
          middle of its crop -- stays legible on the open right. */}
      <section className="relative isolate flex min-h-[280px] items-center overflow-hidden py-10 sm:min-h-[300px] sm:py-11 lg:min-h-[340px] lg:py-12">
        {/* One box for the whole row. It is the element that carries
            -z-10, so the panels sit behind the veil below without
            each needing to say so. paper underneath because a panel
            whose picture has not decoded yet should read as the
            band's own light, not as a dark hole.

            A grid rather than a row, because below sm a row of panels
            is the wrong shape: two of them at 390px are 195 wide and
            433 tall, and nothing in a 3:2 photograph survives a slice
            that narrow. There the two stack instead, a cell of about
            1.8:1 each, which is close to the crops' own proportions.
            From sm they stand side by side.

            min-w-0 on each panel because a grid child defaults to
            min-width:auto, which here is the image's own width: the
            panels would refuse to divide the band and overflow it. */}
        <div className="absolute inset-0 -z-10 grid grid-cols-1 grid-rows-2 bg-paper sm:grid-cols-2 sm:grid-rows-1">
          {BAND.map((panel) => (
            <div key={panel.src} className={`relative min-w-0 flex-1`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={panel.src}
                alt={panel.alt}
                decoding="async"
                className={`h-full w-full object-cover ${panel.crop}`}
              />
            </div>
          ))}
        </div>

        {/* A white veil, the way the closing band and the range page's
            banner do it: these photographs are sunlit and far too
            light to hold white type at any opacity worth having, so
            the type stays in the site's own ink and this lifts the
            surface under it rather than darkening it.

            Two of them, not one. Below lg the type runs the full width
            of the pictures, so the veil is flat. From lg it sits on
            the left-hand half only, so it leans that way and the right
            stays open enough to read as a photograph. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-white/68 lg:hidden"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-white/78 via-white/66 via-55% to-white/22 lg:block"
        />

        <div className="wrap">
          <div className="measure">
            {/* The brand name rather than "Approach". The nav item above
                already says Approach, so the eyebrow was repeating the
                tab the reader just clicked; the label is uppercased in
                CSS, so "Six" here renders as SIX. */}
            <p className="label text-xs uppercase tracking-[0.22em] text-ink">
              Six
            </p>
            {/* The argument for choosing less leads the page, and Why
                Tallow follows as the first of the two tile sections. The
                alternative was keeping Why Tallow as the h1 and putting
                an h2 above it, which reads wrong to a screen reader. */}
            <h1 className="mt-4 display text-4xl leading-tight text-ink">
              What We Do
            </h1>

            {/* Full ink throughout rather than the two greys this prose
                carried on paper, and the same call the closing band
                makes: over a photograph the softer grey loses too much
                to the brightest pixel under it, where ink holds. */}
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink">
              <p>
                We would rather get a few ingredients in proportions we can
                stand behind &mdash; and see the benefit of &mdash; than stack a
                dozen actives at rates nobody publishes.
              </p>
              <p>Small batches, so every jar gets made properly.</p>
              {/* The close. The first of its two sentences is set in
                  Permanent Marker, the felt-tip hand of the hero
                  strapline and Why Tallow's key phrase; the second
                  stays in Inter.

                  The marker runs a step above the paragraph, in em so
                  it tracks whatever size the paragraph takes at any
                  width. Permanent Marker ships in one weight, so size
                  and colour are the only levers it has. */}
              <p>
                <span className="font-marker text-[1.15em]">
                  Healthy and 100% natural.
                </span>{" "}
                Skincare made for the everyday.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tight to the band above, at the client's direction: the
          picture is the separation, so Why Tallow sits close under it
          rather than a rule's worth of paper away. */}
      <div className="wrap pt-7">
        {/* Set at the h1's size, not the 2xl the prose headings below use.
              Why Tallow and Why Botanicals are the page's two tile sections
              and read as a pair; the headings after them are subsections of
              the argument, so they stay smaller. */}
        {/* No rules above either of the two tile sections, at the
            client's direction. The band separates this one, the tiles
            above Why Botanicals separate that one, and a line on top
            of either read as a second separation. */}
        <div className="measure">
          <h2 className="display text-4xl leading-tight text-ink">
            Why Tallow
          </h2>
          {/* The one phrase that says what the brand stands for is set in
                Permanent Marker, the felt-tip hand of the hero strapline and
                the footer, at the paragraph's own size. The rest of the
                paragraph stays in Inter, so the hand picks out the phrase
                rather than taking over the block. */}
          <p className="mt-6 text-base leading-relaxed text-ink-soft">
            People are tired of cheap, mass-produced bases and chemically
            derived fragrance. They&apos;re choosing natural{" "}
            <span className="font-marker">
              ingredients that benefit skin not mask it
            </span>
            . Tallow has been used for centuries and is making a comeback. Here
            is what it actually does.
          </p>
        </div>

        <Tiles items={WHY_TALLOW} />

        <div className="measure">
          {/* Closer to the tiles above it than the 14 it carried, at
              the client's direction. It still sits further from them
              than they sit from Why Tallow, so the heading reads as
              starting a section rather than captioning the row it
              follows. */}
          <h2 className="mt-9 display text-4xl leading-tight text-ink">
            Why Botanicals
          </h2>
          {/* Client copy. A lead line in ink over the paragraph in the
              softer grey, the shape the ingredients page opens on: the
              claim carries the weight, the detail sits under it. Both
              stay at the paragraph's size, so the h2 above is still the
              only heading in the block. */}
          <p className="mt-6 text-base leading-relaxed text-ink">
            Plant-derived formulations for the benefit of skin.
          </p>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            They visibly improve the look of skin, are naturally
            antioxidant-rich, provide moisture retention, and support a stronger
            skin barrier.
          </p>
        </div>

        <Tiles items={WHY_BOTANICALS} />
      </div>

      {/* The closing band.

          Full-bleed, which is why it sits outside the .wrap above
          rather than inside the article: <main> carries no padding, so
          a section at this level runs edge to edge and the .wrap
          inside it puts the reading column back. The page's bottom
          padding moved onto this section with it, so the picture runs
          straight into the footer rather than ending on a strip of
          paper.

          Client-supplied photograph, prepared for the slot: cropped to
          a 2.64:1 band holding the wave and the whitewater, then taken
          further into the sun — a wide bloom screened back in, the
          blacks lifted, warmth added through the highlights where
          sunlight actually lands, and the highlights themselves lifted
          toward white. The foam carries the type; the veil below does
          the rest. */}
      {/* -mb-24 cancels the footer's own mt-24 so the photograph runs
          straight into it, at the client's direction. The margin stays
          on components/site-footer.tsx for every other page, which
          ends on paper and wants the air. */}
      <section className="relative isolate -mb-24 mt-16 overflow-hidden py-16 sm:py-20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/short-list.jpg"
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_62%]"
        />

        {/* A white veil, as on the range page's banner: the photograph
            is too light for white type at any sensible opacity, so the
            heading stays in the site's own ink and this lifts the
            surface under it instead of darkening it. Flat rather than
            a gradient, because the type runs the height of the band
            here rather than sitting on its floor. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-white/60"
        />

        <div className="wrap">
          <div className="measure">
            <h2 className="display text-2xl text-ink">
              A Short List Is the Point
            </h2>
            {/* The first sentence of this paragraph used to be "We would
                rather get four ingredients in a proportion we can stand
                behind than stack a dozen actives at rates nobody
                publishes." That argument is now the page's opening
                paragraph, almost word for word, so it is gone from here
                and only the pointer to the full list is left.

                The heading still earns its place over that pointer: the
                list is short enough that the whole of it can be
                published, which is what the link goes to. */}
            {/* Full ink, where the same paragraph in the article above
                is the softer grey. Over a photograph the grey measures
                4.80 against the worst pixel under it on a phone, which
                is AA but not AAA; ink takes the same line to 9.4. */}
            <div className="mt-5 space-y-5 text-base leading-relaxed text-ink">
              <p>
                Everything we use is set out on the{" "}
                <Link
                  href="/ingredients"
                  className="text-ink underline underline-offset-4"
                >
                  ingredients page
                </Link>{" "}
                &mdash; what it is and what it does.
              </p>
            </div>

            <Link
              href="/products"
              className="mt-12 inline-flex items-center rounded-full bg-ink px-7 py-3.5 label text-sm text-paper transition-colors hover:bg-accent"
            >
              See the Range
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}

/**
 * Four square tiles rather than a bulleted list. One column on a phone, two
 * on a tablet, four across from 1024px.
 *
 * The square itself starts at 1088px, not at 1024px, because that is where
 * .wrap hits its 68rem cap and a tile settles at exactly 250px wide. In the
 * 64px band below it a tile is narrower, the longest title takes an extra
 * line, and forcing a square there would push one tile past it and break
 * the row. Without the ratio the grid stretches all four to the tallest
 * instead, so the row stays aligned whatever the text does.
 */
function Tiles({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, n) => (
        <li
          key={item.title}
          className="flex flex-col rounded-xl border border-line bg-paper-deep p-6 lg:p-5 min-[1088px]:aspect-square"
        >
          <span
            aria-hidden="true"
            className="label text-sm tabular-nums text-accent"
          >
            {String(n + 1).padStart(2, "0")}
          </span>
          <p className="mt-5 font-medium leading-snug text-ink lg:mt-4">
            {item.title}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-soft lg:leading-[1.5]">
            {item.body}
          </p>
        </li>
      ))}
    </ul>
  );
}
