import Link from "next/link";
import { FormatCard } from "@/components/format-card";
import { ROLLER_COMING_SOON_PHOTO, productsByFormat } from "@/data/products";
import { Hero } from "@/components/hero";
import { BaseList } from "@/components/base-list";
import { BenefitsBand } from "@/components/benefits-band";

export default function HomePage() {
  const balms = productsByFormat("balm");
  const rollers = productsByFormat("roller");
  const sets = productsByFormat("set");

  return (
    <>
      <Hero />

      {/* One band for the whole line-up, where there used to be two,
          and flush under the photograph rather than inside the section
          below it.

          The page showed Whipped Tallow over its own band and its
          cards, then Perfume Roller over its band and its cards. With two
          blends on sale that was the same jar twice and the same
          bottle twice. It is now one band, one heading, and one card
          per thing Six makes, at the client's direction and after
          their own layout. The balm's six phrases run into the oil's
          five, in that order, and the duration is set from the width
          of the track they make together.

          It is the join between the hero and the range: the picture
          ends, the claims run across the full width, and the heading
          starts under them. That is also why the section below has
          lost its rule — the band is the separation now, and a
          hairline under it read as a second one. */}
      <BenefitsBand
        items={[
          "Whipped, Cloud-like",
          "Works with your skin",
          "Helps lock in moisture",
          "Leaves skin soft and visibly supple",
          "Radiant skin",
          "Provides barrier support",
          "100% Natural",
          "Organic jojoba base",
          "Uplifting and balancing",
          "Subtle rather than loud",
          "Healthy plant properties that support skin",
        ]}
        summary="Whipped and cloud-like. Works with your skin. Helps lock in moisture. Leaves skin soft and visibly supple. Radiant skin. Provides barrier support. 100% natural. Organic jojoba base. Uplifting and balancing. Subtle rather than loud. Healthy plant properties that support skin."
        /* Set from the measured track, as the two bands it replaces
             were: the width in pixels over 88, which is 44 pixels a
             second once the track is halved. */
        seconds={65}
        flush
      />

      <section className="wrap pb-14 pt-8 md:pt-10">
        {/* Heading and line on one row, the line out at the right, as
            the client's own layout has them. Baselines rather than
            boxes: the small type sits on the heading's baseline
            instead of floating in the middle of its cap height.

            Below sm the row wraps and the line drops under the
            heading, left aligned with it — at 390px the two together
            need about 520px and there is nowhere for the right-hand
            half to go. */}
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1.5">
          <h2 className="display text-3xl leading-tight text-ink md:text-4xl">
            Meet the Lineup.
          </h2>
          {/* Client-written. "for every day" rather than "for everyday":
              the one word is the adjective, as in everyday skincare. */}
          <p className="text-base leading-relaxed text-ink-soft">
            Elevated skincare for every day.
          </p>
        </div>

        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <FormatCard
            eyebrow="Daily moisturizer · 25 g"
            title="Whipped Tallow"
            line="Melts in and leaves skin soft and supple. Formulated to work."
            href="/products#balms"
            photo="/products/floral-balm-1.jpg"
            alt="A jar of Six whipped tallow."
            priceCents={balms[0].priceCents}
            size={balms[0].size}
            options={balms}
          />
          <FormatCard
            eyebrow="Natural perfume · 10 ml"
            title="Perfume Roller"
            line="Just scent. Sits close to your skin and unfolds slowly."
            href="/products#rollers"
            photo={ROLLER_COMING_SOON_PHOTO.tall}
            alt="A 10 ml Six perfume roller, coming soon."
            priceCents={rollers[0].priceCents}
            size={rollers[0].size}
            options={rollers}
          />
          <FormatCard
            eyebrow="Whipped Tallow + Perfume Roller"
            title="The Pair"
            line="Whipped tallow first, scent second. Better together, and an easy gift."
            href="/products#gift-sets"
            photo="/products/floral-pair-1.jpg"
            alt="A jar of Six whipped tallow beside its perfume roller."
            priceCents={sets[0].priceCents}
            size={sets[0].size}
            options={sets}
          />
        </div>
      </section>

      <section className="wrap rule pb-14 pt-8 md:pt-10">
        {/* No fixed ratio. These were squares from lg up, which at
            desktop width set a card about 400px deep around three or
            four lines of copy and left most of each one empty.

            Nothing replaces it: grid items stretch to the tallest in the
            row by default, so the three stay level on their own and the
            row is only as deep as the longest body needs. Stacked on a
            phone, three columns from md. */}
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Skin Support",
              body: "Natural ingredients that do real work. Skin left soft, nourished and visibly smoother, with the barrier better off than it started.",
            },
            {
              title: "100% Natural",
              body: "Grass-fed tallow. Organic botanicals. That is the whole list.",
            },
            {
              title: "Made Fresh",
              body: "Small batches, Cave Creek, Arizona. Sinks in, never sits. Safe for sensitive skin.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-3 rounded-2xl border border-line bg-paper-deep p-7"
            >
              <h3 className="display text-lg text-ink">{item.title}</h3>
              <p className="text-sm leading-relaxed text-ink-soft">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Client-written heading, and it does the work the standalone
          statement band above used to: that band carried the same line
          and was removed with this change rather than repeat it.

          It reads better here than it did alone. "Every ingredient earns
          its place" is followed immediately by the four of them, so the
          claim and its evidence are the same breath.

          The section also names the base, which the cards above
          deliberately do not: they say "grass-fed tallow, organic
          botanicals" and stop. One column of type and one photograph,
          so the run of bordered boxes above it ends on something that
          is neither.

          items-center rather than items-start: the text column is shorter
          than the photo at every width that puts them side by side, and
          hanging it from the top left an obvious gap under the link. */}
      <section className="wrap rule pb-14 pt-8 md:pt-10">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div>
            <h2 className="display text-3xl leading-tight text-ink md:text-4xl">
              Your skin needs better.
            </h2>
            {/* Client copy. Two paragraphs rather than one: the
                argument, then the invitation on its own line, in full
                ink where the argument is the softer grey. It is the
                shape the botanicals block on /about uses, turned round
                -- there the claim leads and the detail sits under it,
                here the detail leads and the close carries the weight.

                "Plain tallow is good. Ours does more." is the only
                place on the site that concedes the obvious comparison
                before answering it, which is why it opens. */}
            <p className="measure mt-3 text-base leading-relaxed text-ink-soft">
              Plain tallow is good. Ours does more. Traditional inspiration
              meets modern skin science, and every ingredient earns its place.
              Your everyday go-to, made in small batches.
            </p>
            <p className="measure mt-3 text-base leading-relaxed text-ink">
              Try it once. You&apos;ll understand.
            </p>

            <BaseList />

            <Link
              href="/ingredients"
              className="group mt-8 inline-flex items-center gap-2 text-sm text-ink-soft transition-colors hover:text-ink"
            >
              <span className="underline underline-offset-4">
                See what each one does
              </span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Link>
          </div>

          {/* The jar open on the counter, shot from above. Its own
              square crop out of the 16:9 original: the frame is square
              here, and cropping in the file rather than letting
              object-cover do it keeps the whole jar and its shadow,
              which a square window onto a 4:5 or 16:9 file would clip.
              This is the same photograph as Floral's second gallery
              shot, from the same original. */}
          <div className="overflow-hidden rounded-2xl border border-line">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/products/open-jar-square.jpg"
              alt="An open jar of whipped tallow, seen from above."
              className="aspect-square w-full object-cover object-center"
            />
          </div>
        </div>
      </section>
    </>
  );
}
