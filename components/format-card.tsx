import Link from "next/link";
import { formatPrice } from "@/data/products";

/**
 * One card per thing Six makes, rather than one per product.
 *
 * The home page used to show a card for every blend in every format,
 * which at two listed blends meant the same jar twice and the same
 * bottle twice. This says it once: a picture of the thing, what it is,
 * and the blends it comes in as links, so the range reads as three
 * products rather than six near-identical cards.
 *
 * The picture and the heading go to the section of the range page that
 * holds every blend in that format; each blend name goes straight to
 * its own product page, so the one-click path to buying a particular
 * scent survives the consolidation.
 */
export function FormatCard({
  eyebrow,
  title,
  line,
  href,
  photo,
  alt,
  priceCents,
  size,
  options,
}: {
  /** What the thing is, in the small caps above the name. */
  eyebrow: string;
  title: string;
  /** One sentence under the name. The client's words. */
  line: string;
  /** Where the picture and the name go: a section of the range page. */
  href: string;
  photo: string;
  alt: string;
  priceCents: number;
  size: string;
  /** The blends it is made in, in the order the range page lists them. */
  options: { slug: string; name: string }[];
}) {
  return (
    <article className="group flex flex-col">
      <Link
        href={href}
        className="block overflow-hidden rounded-lg border border-line bg-paper-deep"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo}
          alt={alt}
          loading="lazy"
          className="aspect-[4/5] w-full object-cover transition-transform duration-500 md:group-hover:scale-[1.03]"
        />
      </Link>

      <div className="mt-4">
        <p className="label text-xs uppercase tracking-[0.18em] text-ink-faint">
          {eyebrow}
        </p>
        <h3 className="display mt-1 text-2xl leading-snug text-ink">
          <Link href={href} className="hover:text-accent">
            {title}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{line}</p>

        {/* The blends, in the brand's own blackletter, the same face the
            product cards set a blend name in. Cloister Black is drawn
            small on its body, so 19px here stands at about the height
            the 14px around it does. */}
        <p className="mt-2.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          {options.map((option, index) => (
            <span key={option.slug} className="flex items-baseline gap-2.5">
              {index > 0 ? (
                <span aria-hidden="true" className="text-sm text-ink-faint">
                  ·
                </span>
              ) : null}
              <Link
                href={`/products/${option.slug}`}
                className="font-cloister text-[19px] leading-none text-ink-soft underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
              >
                {option.name}
              </Link>
            </span>
          ))}
        </p>

        <p className="mt-3 label text-sm tabular-nums text-ink">
          {formatPrice(priceCents)}
          <span className="text-ink-faint"> · {size}</span>
        </p>
      </div>
    </article>
  );
}
