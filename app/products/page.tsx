import type { Metadata } from "next";
import { ProductCard } from "@/components/product-card";
import { productsByFormat } from "@/data/products";

export const metadata: Metadata = {
  title: "The Range",
  description:
    "Organic essential oil blends, each as a whipped tallow balm and as a perfume roller. Grass-fed tallow, organic mango butter, organic jojoba and squalane throughout.",
};

export default function ProductsPage() {
  const balms = productsByFormat("balm");
  const rollers = productsByFormat("roller");

  return (
    <section className="wrap py-16">
      <header className="measure">
        <p className="label text-xs uppercase tracking-[0.22em] text-ink-faint">
          The range
        </p>
        {/* The paragraph under this used to explain the shape of the
            range: one base, three blends, each blend as a balm and as a
            roller. It is gone at the client's direction, so the two h2s
            below ("The Tallow Balm", "The Perfume Roller") and the cards
            themselves are now the only thing that says what the range
            is. They are named exactly as the home page names them, so a
            reader who arrives from there finds the same two words. */}
        <h1 className="mt-4 display text-4xl leading-tight text-ink">
          Skincare for the Everyday
        </h1>
      </header>

      {/* scroll-mt clears the sticky header, which is 64px on a phone
          and 80px from sm up; without it the heading lands underneath. */}
      <div id="balms" className="mt-14 scroll-mt-24">
        <h2 className="display-soft text-3xl text-ink-soft">
          The Tallow Balm
        </h2>
        <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {balms.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>

      <div id="rollers" className="rule mt-20 scroll-mt-24 pt-12">
        <h2 className="display-soft text-3xl text-ink-soft">
          The Perfume Roller
        </h2>
        <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {rollers.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
