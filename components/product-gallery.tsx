"use client";

import { useState } from "react";
import { ProductArt } from "@/components/product-art";
import type { Product } from "@/data/products";

/**
 * The product page's images, with a flip-through when there is more than one.
 *
 * A product with no photographs, or only one, renders exactly what it did
 * before: a single frame and no controls. The thumbnails and arrows appear
 * only once there is somewhere to flip to, so an unphotographed product never
 * shows a carousel of one.
 *
 * The frames are 4:5, the same as the generated artwork, so switching between
 * them never moves the page.
 */
export function ProductGallery({ product }: { product: Product }) {
  const photos = product.photos ?? [];
  const [i, setI] = useState(0);

  if (photos.length < 2) {
    return (
      <div className="overflow-hidden rounded-xl border border-line bg-paper-deep">
        <ProductArt product={product} className="h-auto w-full" priority />
      </div>
    );
  }

  const go = (next: number) => setI((next + photos.length) % photos.length);

  return (
    <div>
      <div className="group relative overflow-hidden rounded-xl border border-line bg-paper-deep">
        {/* Every frame is rendered and the inactive ones hidden, so flipping
            never waits on a network fetch. */}
        {photos.map((src, n) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={src}
            alt={`${product.name}, ${product.size}${n > 0 ? ` (${n + 1} of ${photos.length})` : ""}`}
            className={`aspect-[4/5] w-full object-cover ${n === i ? "" : "hidden"}`}
            {...(n === 0
              ? { fetchPriority: "high" as const }
              : { loading: "lazy" as const })}
          />
        ))}

        <button
          type="button"
          onClick={() => go(i - 1)}
          aria-label="Previous image"
          className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-paper/85 text-ink backdrop-blur-sm transition-opacity hover:bg-paper focus-visible:opacity-100 md:opacity-0 md:group-hover:opacity-100"
        >
          <Chevron className="rotate-180" />
        </button>
        <button
          type="button"
          onClick={() => go(i + 1)}
          aria-label="Next image"
          className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-paper/85 text-ink backdrop-blur-sm transition-opacity hover:bg-paper focus-visible:opacity-100 md:opacity-0 md:group-hover:opacity-100"
        >
          <Chevron />
        </button>
      </div>

      <div className="mt-3 flex gap-3">
        {photos.map((src, n) => (
          <button
            key={src}
            type="button"
            onClick={() => setI(n)}
            aria-label={`Show image ${n + 1} of ${photos.length}`}
            aria-current={n === i}
            className={`w-16 overflow-hidden rounded-md border bg-paper-deep transition-colors ${
              n === i ? "border-ink" : "border-line hover:border-ink-faint"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt=""
              className="aspect-[4/5] w-full object-cover"
              loading="lazy"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-4 w-4 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}
