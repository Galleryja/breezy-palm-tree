"use client";

import { useState } from "react";
import { AddToCart } from "@/components/add-to-cart";
import { formatPrice } from "@/data/products";

/**
 * The price and the button, with the option to buy the pair instead.
 *
 * The checkbox does not add a second line to the bag: it swaps which
 * product the button adds, from the whipped tallow to the gift pair
 * that holds it. That keeps the pair a real catalogue product with its
 * own price, photograph and page, rather than an arithmetic trick done
 * in the browser.
 *
 * SECURITY: nothing here sends money anywhere. The button posts a slug
 * and a quantity, as it always did, and the server reads the price from
 * the catalogue -- see the note at the top of app/api/checkout/route.ts.
 * The prices below are display only.
 */
export function BuyBox({
  slug,
  priceCents,
  pair,
}: {
  slug: string;
  priceCents: number;
  pair?: { slug: string; priceCents: number; label: string };
}) {
  const [takePair, setTakePair] = useState(false);
  const chosen = takePair && pair ? pair : { slug, priceCents };

  return (
    <div>
      <p className="label text-2xl tabular-nums text-ink">
        {formatPrice(chosen.priceCents)}
      </p>

      <AddToCart
        key={chosen.slug}
        slug={chosen.slug}
        className="mt-6 w-full sm:w-auto"
      />

      {pair ? (
        <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-2xl border border-dashed border-line p-4 text-sm leading-relaxed text-ink-soft transition-colors hover:border-ink-faint">
          <input
            type="checkbox"
            checked={takePair}
            onChange={(e) => setTakePair(e.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--color-ink)]"
          />
          <span>
            {pair.label} for {formatPrice(pair.priceCents - priceCents)} more.
          </span>
        </label>
      ) : null}
    </div>
  );
}
