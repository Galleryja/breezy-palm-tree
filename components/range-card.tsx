import Link from "next/link";
import { AddToCart } from "@/components/add-to-cart";
import { ProductArt } from "@/components/product-art";
import { formatPrice, type Product } from "@/data/products";

/**
 * A product on the range page, as a filled card.
 *
 * Built to the client's preview of that page, and different from
 * components/product-card.tsx in one way that matters: it buys. The old
 * card was a link and nothing else, so the only way into the bag was
 * through the product page. This one carries the price and an Add to
 * Bag beside it.
 *
 * That is why the whole card is not a <Link>: a button inside an anchor
 * is invalid, and the browsers that do render it disagree about which
 * one a click belongs to. The photograph and the name are each their
 * own link instead, which also gives the keyboard two sensible stops
 * rather than one that covers everything.
 *
 * The photograph is the product's own, through ProductArt, so a blend
 * that has not been shot yet falls back to its generated artwork rather
 * than to a hole in the grid.
 */
export function RangeCard({ product }: { product: Product }) {
  const href = `/products/${product.slug}`;

  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-paper-deep">
      {/* The ratio lives on this wrapper, not on the image: ProductArt
          sets aspect-[4/5] on the <img> itself, and two arbitrary
          aspect utilities on one element resolve by stylesheet order
          rather than by the order they are written. A fixed box with
          h-full w-full inside it is unambiguous, and the generated
          fallback art letterboxes into it rather than stretching. */}
      <Link
        href={href}
        className="group block aspect-[4/3] overflow-hidden"
        tabIndex={-1}
        aria-hidden="true"
      >
        <ProductArt
          product={product}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col px-5 pb-6 pt-5">
        {product.tag ? (
          <span className="self-start rounded-full bg-paper px-3 py-1 label text-xs text-ink-soft">
            {product.tag}
          </span>
        ) : null}

        <h3 className="font-cloister mt-3 text-2xl leading-snug text-ink">
          <Link href={href} className="hover:text-accent">
            {product.name}
          </Link>
        </h3>

        <p className="mt-1 label text-sm text-ink-soft">{product.tagline}</p>

        {product.mood ? (
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            {product.mood}
          </p>
        ) : null}

        {/* mt-auto pins this row to the foot of the card, so the prices
            line up across a row whatever the copy above them does. */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
          <span className="label text-lg tabular-nums text-ink">
            {formatPrice(product.priceCents)}
            <span className="text-sm text-ink-faint"> · {product.size}</span>
          </span>
          <AddToCart slug={product.slug} className="px-5 py-2.5 text-sm" />
        </div>
      </div>
    </article>
  );
}
