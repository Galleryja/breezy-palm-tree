import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { productsByFormat } from "@/data/products";
import { Hero } from "@/components/hero";
import { BaseList } from "@/components/base-list";
import { BenefitsBand } from "@/components/benefits-band";

export default function HomePage() {
  const balms = productsByFormat("balm");
  const rollers = productsByFormat("roller");

  return (
    <>
      <Hero />

      <section className="wrap rule pb-14 pt-8 md:pt-10">
        {/* One name, the product's own: the section used to be "The
            Balms" and then "The Balms • Tallow", and is now what the
            thing on the label is called.

            Set to match Whipped Tallow Balm on /products: the same
            face at 500 rather than 800, in ink-soft, and 3xl at every
            width instead of growing to 4xl. The two pages name the
            same thing, so they now say it in the same voice. */}
        <h2 className="display-soft mb-5 text-3xl text-ink-soft">
          The Tallow Balm
        </h2>

        {/* The band replaces the paragraph that used to sit here. That
            paragraph made the same five claims the band makes, nearly
            word for word, so the two together had the section saying
            everything twice. The band carries them now and the heading
            runs straight into it.

            The roller section below keeps its paragraph: its copy says
            something a band of claims would not. */}
        <BenefitsBand
          items={[
            "Whipped, Cloud-like",
            "Works with your skin",
            "Helps lock in moisture",
            "Leaves skin soft and visibly supple",
            "Radiant skin",
            "Provides barrier support",
          ]}
          summary="Whipped and cloud-like. Works with your skin. Helps lock in moisture. Leaves skin soft and visibly supple. Radiant skin. Provides barrier support."
          /* 3009px of track. The duration is set from the width so the
             two bands travel at the same speed rather than the same
             rate: roughly the width in pixels over 88, which is 44
             pixels a second once the track is halved. */
          seconds={34}
        />

        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {balms.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="wrap rule pb-14 pt-8 md:pt-10">
        {/* Matching The Tallow Balm above, and Perfume Roller on
            /products, which is set the same way. */}
        <h2 className="display-soft mb-5 text-3xl text-ink-soft">
          The Perfume Roller
        </h2>

        {/* The same treatment as the balms, and for the same reason:
            the paragraph that used to sit here made these five claims
            in a sentence, so the band and the paragraph together would
            have said everything twice. The phrases are that
            paragraph's own words, cut to band length. */}
        <BenefitsBand
          items={[
            "100% Natural",
            "Organic jojoba base",
            "Uplifting and balancing",
            "Subtle rather than loud",
            "Healthy plant properties that support skin",
          ]}
          summary="100% natural. Organic jojoba base. Uplifting and balancing. Subtle rather than loud. Healthy plant properties that support skin."
          /* 2675px, by the same arithmetic as the band above. */
          seconds={30}
        />

        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {rollers.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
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
              body: "Small batches, Cave Creek, Arizona. Sinks in, never sits. Will not clog pores. Safe for sensitive skin.",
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

          It reads better here than it did alone. "Each ingredient earns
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
            <p className="measure mt-3 text-base leading-relaxed text-ink-soft">
              Each ingredient earns its place. Try it once. You&apos;ll
              understand.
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
              alt="An open jar of whipped tallow balm, seen from above."
              className="aspect-square w-full object-cover object-center"
            />
          </div>
        </div>
      </section>
    </>
  );
}
