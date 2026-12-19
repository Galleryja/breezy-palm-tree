"use client";

import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { isForSale } from "@/data/products";

const BUTTON =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-colors";

export function AddToCart({
  slug,
  className = "",
  label = "Add to Bag",
  addedLabel = "Added to Bag",
}: {
  slug: string;
  className?: string;
  /** The range page sets its own wording; everywhere else keeps these. */
  label?: string;
  addedLabel?: string;
}) {
  const { add } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  // A product that is coming soon keeps its place and its size, so the
  // card and the product page do not shift, but cannot be pressed. The
  // pale fill and soft ink are the site's own (7.75:1, so it still
  // reads), and keep it from passing for a button that is loading.
  if (!isForSale(slug)) {
    return (
      <button
        type="button"
        disabled
        className={`${BUTTON} cursor-not-allowed bg-paper-deep text-ink-soft ${className}`}
      >
        Coming soon
      </button>
    );
  }

  function handleClick() {
    add(slug, 1);
    setJustAdded(true);
    // Revert the label so repeat adds still feel responsive.
    window.setTimeout(() => setJustAdded(false), 1600);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`${BUTTON} bg-ink text-paper hover:bg-accent ${className}`}
    >
      {justAdded ? addedLabel : label}
      <span aria-live="polite" className="sr-only">
        {justAdded ? addedLabel : ""}
      </span>
    </button>
  );
}
