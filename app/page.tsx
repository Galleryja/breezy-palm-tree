import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { productsByFormat } from "@/data/products";
import { Hero } from "@/components/hero";
import { BaseList } from "@/components/base-list";

export default function HomePage() {
  const balms = productsByFormat("balm");
  const rollers = productsByFormat("roller");

  return (
    <>
      <Hero />

      <section className="wrap rule pb-14 pt-8 md:pt-10">
        <div className="mb-10">
          {/* "The Balms" is what the section has always been called;
              "Tallow" is what the nav calls it, so the two sit on one
              line at one size with a bullet between them rather than
              the reader having to work out that they are the same
              thing.

              The bullet is aria-hidden and the gap around it is real
              whitespace, so a screen reader gets "The Balms Tallow"
              and not "The Balms bullet Tallow". */}
          {/* 1.6rem below 360px. "The Rollers • Perfume" sets at 10.39
              times its font size, and a 320px screen leaves 280px, so
              text-3xl there is 30px against a ceiling of 27 and the
              heading breaks in two. Both headings take the step, so
              they stay the same size as each other. */}
          <h2 className="display text-[1.6rem] leading-tight text-ink min-[360px]:text-3xl md:text-4xl">
            The Balms{" "}
            <span aria-hidden="true" className="text-ink-faint">
              &bull;
            </span>{" "}
            Tallow
          </h2>
          {/* The product name is set in full ink at the display face's
              500, so the thing being sold steps forward out of the grey
              and the explanation stays quiet behind it. Same move as the
              two weights in the hero headline. The words are unchanged. */}
          <p className="measure mt-3 text-base leading-relaxed text-ink-soft">
            <span className="display-soft text-ink">
              Whipped tallow moisturizer
            </span>{" "}
            — works naturally with your skin to help lock in moisture, leave
            it soft, and visibly supple.
          </p>
        </div>

        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {balms.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="wrap rule pb-14 pt-8 md:pt-10">
        <div className="mb-10">
          {/* Matching The Balms above: the page's own name for the
              section, then the nav's name for it, one size, one
              line. */}
          <h2 className="display text-[1.6rem] leading-tight text-ink min-[360px]:text-3xl md:text-4xl">
            The Rollers{" "}
            <span aria-hidden="true" className="text-ink-faint">
              &bull;
            </span>{" "}
            Perfume
          </h2>
          {/* Product name in full ink, matching The Balms above. */}
          <p className="measure mt-3 text-base leading-relaxed text-ink-soft">
            <span className="display-soft text-ink">Natural perfume</span> —
            three blends in organic jojoba, to carry. The essence of the plant
            itself: uplifting, supporting, and subtle rather than loud.
          </p>
        </div>

        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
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
              title: "100% Natural, No Fillers",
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

          {/* The jar open, shot from above. Square out of a 4:5
              original, which trims the empty grey off the top and
              bottom and leaves the jar whole, with its shadow. A 4:3
              crop was the first try and cut the rim on three sides,
              which read as a mistake rather than as a close-up. */}
          <div className="overflow-hidden rounded-2xl border border-line">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/products/whipped-texture.jpg"
              alt="An open jar of whipped tallow balm, seen from above."
              className="aspect-square w-full object-cover object-center"
            />
          </div>
        </div>
      </section>
    </>
  );
}
