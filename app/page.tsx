import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { productsByFormat } from "@/data/products";
import { Hero } from "@/components/hero";

export default function HomePage() {
  const balms = productsByFormat("balm");
  const rollers = productsByFormat("roller");

  return (
    <>
      <Hero />

      <section className="wrap rule pb-14 pt-8 md:pt-10">
        <div className="mb-10">
          <h2 className="display text-3xl leading-tight text-ink md:text-4xl">The Balms</h2>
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
          <h2 className="display text-3xl leading-tight text-ink md:text-4xl">The Rollers</h2>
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
        {/* Square cards, but only from lg up. aspect-square sets the
            height from the column width; in a three-column grid narrower
            than that the longest of the three bodies outruns its square
            and, because grid items have min-height auto, that one card
            grows while the other two hold at the square — a ragged row.
            So: stacked on a phone, three equal-height columns from md,
            and squares only from lg, where the copy fits inside one. */}
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Barrier Support",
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
              className="flex flex-col gap-3 rounded-2xl border border-line bg-paper-deep p-7 lg:aspect-square"
            >
              <h3 className="display text-lg text-ink">{item.title}</h3>
              <p className="text-sm leading-relaxed text-ink-soft">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* The brand itself, last on the page. Everything above sells the
          products or argues for them; none of it says who made any of
          it. Deliberately plain — no card, no border, no button — so it
          reads as someone talking rather than as one more claim. */}
      <section className="wrap rule pb-16 pt-8 md:pt-10">
        <div className="measure">
          <h2 className="display text-3xl leading-tight text-ink md:text-4xl">
            Started in a Kitchen
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            Six started in a kitchen. One small batch, a short list of
            natural ingredients, and the belief they could do the work on
            their own. Everything we have made since has come from that.
            Nothing more.
          </p>
        </div>
      </section>
    </>
  );
}
