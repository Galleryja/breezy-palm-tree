import Link from "next/link";
import { ProductArt } from "@/components/product-art";
import { formatLabel, formatPrice, type Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="overflow-hidden rounded-lg border border-line bg-paper-deep">
        <ProductArt
          product={product}
          className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="mt-4">
        <p className="label text-xs uppercase tracking-[0.18em] text-ink-faint">
          {formatLabel(product.format)}
        </p>
        {/* The blend's name in the brand's own blackletter, the same
            face as the wordmark and as the jar's own label. Cloister
            Black is drawn small on its body, so 24px here stands at
            about the height the 18px Manrope did. */}
        <h3 className="font-cloister mt-1 text-2xl leading-snug text-ink">
          {product.name}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-soft">
          {product.tagline}
        </p>
        <p className="mt-2 label text-sm tabular-nums text-ink">
          {formatPrice(product.priceCents)}
          <span className="text-ink-faint"> · {product.size}</span>
        </p>
      </div>
    </Link>
  );
}
