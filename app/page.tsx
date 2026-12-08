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
        {/* Eyebrow, then the product name as the heading, then the
            body — the same three-part header the Shop page uses. The
            section used to be headed "The Balms" with the product name
            buried in the first three words of the body, where nobody
            scanning the page would read it. */}
        <div className="mb-10">
          <p className="label text-xs uppercase tracking-[0.22em] text-ink-faint">
            The Balms
          </p>
          <h2 className="mt-3 display text-3xl leading-tight text-ink md:text-4xl">
            Whipped Tallow Moisturizer
          </h2>
          <p className="measure mt-4 text-base leading-relaxed text-ink-soft">
            Melts on contact and absorbs instead of sitting on top. It seals
            in moisture and leaves skin soft and visibly smoother.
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
          <p className="label text-xs uppercase tracking-[0.22em] text-ink-faint">
            The Rollers
          </p>
          <h2 className="mt-3 display text-3xl leading-tight text-ink md:text-4xl">
            Perfume Roller Oil
          </h2>
          <p className="measure mt-4 text-base leading-relaxed text-ink-soft">
            The same three blends in organic jojoba. No alcohol and no
            synthetic fragrance, so it sits close to the skin and opens
            slowly. It lasts longest layered over its matching balm.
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
              title: "Grass-Fed, Always",
              body: "Tallow from grass-fed cattle, rendered clean. It is the whole reason the balm works the way it does, so it is not something we would quietly downgrade.",
            },
            {
              title: "Organic Botanicals",
              body: "Mango butter, jojoba and every essential oil are certified organic. The full ingredient list is on every product page — read it before you buy, not after the carton arrives.",
            },
            {
              title: "Two Ways to Wear It",
              body: "Every blend comes as a balm and as a roller. Wear either alone, or layer the roller over the balm — tallow holds a scent far longer than bare skin does.",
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
