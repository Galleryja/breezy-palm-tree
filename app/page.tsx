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

    </>
  );
}
