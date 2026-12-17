import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/add-to-cart";
import { ProductGallery } from "@/components/product-gallery";
import {
  BASE_TOGETHER_HEADING,
  BASE_TOGETHER_POINTS,
  BASE_SHORT,
  WARM_JAR_NOTE,
  PRODUCTS,
  getProduct,
  type Product,
  BASE_LEAD,
  BASE_LEAD_BODY,
  baseNotesFor,
  formatLabel,
  formatPrice,
  CURRENCY,
} from "@/data/products";

// The whole catalogue is known at build time — prerender every product.
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

// In Next 15 `params` is a Promise and must be awaited.
type PageProps = { params: Promise<{ slug: string }> };

/**
 * One foldaway block of the product detail, stacked into an accordion.
 *
 * A native <details> rather than state: it needs no JavaScript, keeps this
 * page a server component, and is keyboard- and screen-reader-operable as it
 * comes — it announces its own expanded state, so the heading does not change
 * when it opens and only the chevron turns.
 *
 * The <h2> stays inside the <summary> so the page keeps its heading outline:
 * a screen reader listing headings still finds The Blend, How to Use and the
 * rest, whether or not they are open.
 *
 * All of them start closed. The price, the button and the description sit
 * above this, so nothing needed to buy is behind a click.
 */
function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group border-t border-line">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
        {/* The felt-tip hand, as on the FAQ: these panel titles are
            the same kind of thing, a question the reader opens. The
            marker face sits small on its body, so it takes a step up
            in size to stand where the display face did. */}
        <h2 className="font-marker text-[1.35rem] leading-snug text-ink">
          {title}
        </h2>
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-ink-faint transition-transform group-open:rotate-90"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m9 6 6 6-6 6" />
        </svg>
      </summary>
      <div className="pb-7">{children}</div>
    </details>
  );
}

function searchDescription(product: Product): string {
  return product.format === "balm"
    ? `${product.tagline}. ${BASE_SHORT}`
    : product.tagline;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Not found" };

  const title = `${product.name} ${formatLabel(product.format).toLowerCase()}`;

  return {
    title,
    description: searchDescription(product),
    openGraph: {
      title: `${title} — Six`,
      description: searchDescription(product),
      type: "website",
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const ordered = [...PRODUCTS].sort((a, b) => a.order - b.order);
  const index = ordered.findIndex((p) => p.slug === product.slug);
  const previous = ordered[index - 1];
  const next = ordered[index + 1];

  // The matching product in the other format, when there is one. Sets
  // are left out of it in both directions: a balm's "also as a" line
  // means the same blend in the other vessel, not the pair of them, and
  // a set has two halves rather than one counterpart.
  const sibling =
    product.format === "set"
      ? undefined
      : PRODUCTS.find(
          (p) =>
            p.name === product.name &&
            p.format !== product.format &&
            p.format !== "set",
        );

  // Both halves of a set, named under the buy button so what is in the
  // box is one click from the page that sells it.
  const halves =
    product.format === "set"
      ? PRODUCTS.filter((p) => p.name === product.name && p.format !== "set")
      : [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.name} ${formatLabel(product.format).toLowerCase()}`,
    description: product.description,
    sku: product.slug,
    brand: { "@type": "Brand", name: "Six" },
    offers: {
      "@type": "Offer",
      price: (product.priceCents / 100).toFixed(2),
      priceCurrency: CURRENCY.toUpperCase(),
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <article className="wrap py-12">
      <script
        type="application/ld+json"
        // Content is ours, from the catalogue above — not user input.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="mb-8 text-sm text-ink-faint">
        <Link href="/products" className="hover:text-ink">
          The Range
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-ink-soft">{product.name}</span>
      </nav>

      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        <div className="md:sticky md:top-28 md:self-start">
          <ProductGallery product={product} />
        </div>

        <div>
          <p className="label text-xs uppercase tracking-[0.22em] text-ink-faint">
            {formatLabel(product.format)} · {product.size}
          </p>
          {/* Cloister Black, as on the cards and on the jar. The
              face is drawn small on its body, so these stand at about
              the height the 30px and 36px Manrope did. The breadcrumb
              above keeps the body face: it is a path, not a title. */}
          <h1 className="font-cloister mt-3 text-[2.75rem] leading-tight text-ink sm:text-[3.25rem]">
            {product.name}
          </h1>
          <p className="mt-3 text-base text-ink-soft">{product.tagline}</p>

          {/* The selling paragraph, between the tagline and the price:
              what the balm does to skin, then what it smells like. It
              sits above the button because a visitor who has not
              decided yet should not have to open a panel to find the
              case for buying.

              Only some products carry one. Where blurb is missing
              nothing renders and the page reads as it did before. */}
          {product.blurb ? (
            <p className="mt-5 display-soft text-base leading-relaxed text-ink-soft">
              {product.blurb}
            </p>
          ) : null}

          <p className="mt-6 label text-2xl tabular-nums text-ink">
            {formatPrice(product.priceCents)}
          </p>

          <AddToCart slug={product.slug} className="mt-6 w-full sm:w-auto" />

          <p className="mt-5 text-sm text-ink-faint">
            Best for: {product.bestFor}
          </p>

          {sibling ? (
            <p className="mt-1.5 text-sm text-ink-faint">
              Also as a{" "}
              <Link
                href={`/products/${sibling.slug}`}
                className="text-ink-soft underline underline-offset-4 hover:text-ink"
              >
                {formatLabel(sibling.format).toLowerCase()}
              </Link>
              .
            </p>
          ) : null}

          {halves.length > 0 ? (
            <p className="mt-1.5 text-sm text-ink-faint">
              Sold separately as a{" "}
              {halves.map((half, i) => (
                <span key={half.slug}>
                  {i > 0 ? " and a " : ""}
                  <Link
                    href={`/products/${half.slug}`}
                    className="text-ink-soft underline underline-offset-4 hover:text-ink"
                  >
                    {formatLabel(half.format).toLowerCase()}
                  </Link>
                </span>
              ))}
              .
            </p>
          ) : null}

          {/* What the base does, kept out in the open under the description
              rather than folded into The Base below. It is the case for the
              balm, so it should not need a click. Not for a roller: that is
              jojoba alone and has no base to work together. A set holds a
              jar, so it gets the block. */}
          {product.format !== "roller" ? (
            <section className="mt-8">
              <h2 className="display text-lg text-ink">
                {BASE_TOGETHER_HEADING}
              </h2>
              <ul className="mt-3 space-y-2">
                {BASE_TOGETHER_POINTS.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent"
                    />
                    <span className="text-sm leading-relaxed text-ink-soft">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {/* The detail, as an accordion. Everything needed to buy — price,
              button, description — stays above it. */}
          <div className="mt-10 border-b border-line">
            <Panel
              title={product.format === "roller" ? "The Carrier" : "The Base"}
            >
              {/* The client's paragraph on what the base is for, above the
                  materials it is made of. Balm and set only: see BASE_LEAD. */}
              {product.format !== "roller" ? (
                <div className="mb-6">
                  <p className="display-soft text-base leading-relaxed text-ink">
                    {BASE_LEAD}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {BASE_LEAD_BODY}
                  </p>
                </div>
              ) : null}
              <dl className="space-y-4">
                {baseNotesFor(product.format).map((n) => (
                  <div key={n.name} className="rule pt-4">
                    <dt className="text-sm font-medium text-ink">{n.name}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-ink-soft">
                      {n.note}
                    </dd>
                  </div>
                ))}
              </dl>
            </Panel>

            {product.notes.length > 0 ? (
              <Panel title="The Blend">
                {/* The description, which used to sit above the buy
                    button, now opens this panel: what the blend smells
                    like and who it is for, before the oils that make
                    it. It is the first thing read when the panel
                    opens, and it is set a step larger than the notes
                    below so it reads as the lead rather than as
                    another entry.

                    It still feeds the page's metadata and the
                    schema.org Product block, unchanged — only where it
                    is shown has moved. */}
                <p className="display-soft mb-6 text-base leading-relaxed text-ink">
                  {product.description}
                </p>
                <dl className="space-y-4">
                  {product.notes.map((n) => (
                    <div key={n.name} className="rule pt-4">
                      <dt className="text-sm font-medium text-ink">{n.name}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-ink-soft">
                        {n.note}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Panel>
            ) : null}

            <Panel title="Ingredients">
              <p className="text-sm leading-relaxed text-ink-soft">
                {product.ingredients}
              </p>
              {product.allergens ? (
                <p className="mt-3 text-xs leading-relaxed text-ink-faint">
                  {product.allergens}
                </p>
              ) : null}
            </Panel>

            {/* Last of the four, at the client's direction: the reader
                who opens a product page is still deciding, and what is
                in it comes before how to put it on. */}
            <Panel title="How to Use">
              {/* The copy carries its own paragraph breaks. A roller's
                  is one line and splits to one paragraph. */}
              {product.howToUse.split("\n").map((para) => (
                <p
                  key={para}
                  className="text-sm leading-relaxed text-ink-soft [&+p]:mt-3"
                >
                  {para}
                </p>
              ))}
              {product.format !== "roller" ? (
                <p className="mt-4 border-l-2 border-line pl-4 text-sm leading-relaxed text-ink-faint">
                  {WARM_JAR_NOTE}
                </p>
              ) : null}
            </Panel>
          </div>
        </div>
      </div>

      <nav className="rule mt-20 flex flex-wrap justify-between gap-4 pt-8 text-sm">
        {previous ? (
          <Link
            href={`/products/${previous.slug}`}
            className="text-ink-soft hover:text-ink"
          >
            ← {previous.name} {formatLabel(previous.format).toLowerCase()}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/products/${next.slug}`}
            className="text-ink-soft hover:text-ink"
          >
            {next.name} {formatLabel(next.format).toLowerCase()} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
