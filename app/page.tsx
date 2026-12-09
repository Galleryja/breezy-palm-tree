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
              title: "Works With Your Skin",
              body: "A moisturizer that works with your skin, combining hardworking natural ingredients for soft, visibly smoother skin. Provides nourishment and barrier support.",
            },
            {
              title: "100% Free of Fillers and Synthetics",
              body: "Tallow from grass-fed cattle and organic botanicals. Nothing that does not belong. Clean, simple, natural power.",
            },
            {
              title: "Small Batch",
              body: "Made fresh in small batches in Cave Creek, Arizona. Peak potency, every time. Our products are made to sink into the skin, not sit on top of it. It will not clog your pores. Safe for sensitive skin, with natural scents.",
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
    </>
  );
}
