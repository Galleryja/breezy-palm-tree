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
        {/* Asymmetric header: the heading takes the left four columns,
            the description the right eight, and the two sit on a shared
            baseline. The heading is short, so it gets the narrower side
            and the copy gets the room. Stacks below md, where it reads
            as the old heading-over-paragraph. */}
        <div className="mb-10 grid gap-3 md:grid-cols-12 md:items-end md:gap-12">
          <h2 className="display text-3xl leading-tight text-ink md:col-span-4 md:text-4xl">
            The Balms
          </h2>
          <p className="text-base leading-relaxed text-ink-soft md:col-span-8 md:pb-1">
            Whipped tallow moisturizer works naturally with your skin to help
            lock in moisture, leave it soft, and visibly supple.
          </p>
        </div>

        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {balms.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="wrap rule pb-14 pt-8 md:pt-10">
        <div className="mb-10 grid gap-3 md:grid-cols-12 md:items-end md:gap-12">
          <h2 className="display text-3xl leading-tight text-ink md:col-span-4 md:text-4xl">
            The Rollers
          </h2>
          <p className="text-base leading-relaxed text-ink-soft md:col-span-8 md:pb-1">
            The same three blends in organic jojoba, to carry. They wear longest
            layered over their matching balm.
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
