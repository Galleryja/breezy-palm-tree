import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BuyBox } from "@/components/buy-box";
import { ProductGallery } from "@/components/product-gallery";
import {
  BALM_CHIPS,
  BASE_MAP,
  RITUAL,
  TEXTURE_CAPTIONS,
  TEXTURE_FRAMES,
  faqFor,
} from "@/data/product-page";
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
  TEXTURE_PHOTO,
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
 * All start closed but Benefits, which the client's preview has open: it
 * is the list of reasons to buy, and the reader is on the page to read
 * it. The price, the button and the description sit above all of this,
 * so nothing needed to buy is behind a click.
 */
function Panel({
  title,
  children,
  open = false,
}: {
  title: string;
  children: ReactNode;
  open?: boolean;
}) {
  return (
    <details open={open} className="group border-t border-line">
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

  // The gift pair that holds this product, for the upsell next to the
  // button. Only from a balm: from a roller the pair is the other
  // way round, and a set is already the pair.
  const pair =
    product.format === "balm"
      ? PRODUCTS.find((p) => p.format === "set" && p.name === product.name)
      : undefined;

  const faqs = faqFor(product);

  // Three things to look at next: the same blend as an oil, the pair
  // that holds both, and the other blend in this format. Whichever of
  // them exist, de-duplicated, and never this product itself.
  const alsoLike = [
    sibling,
    pair,
    PRODUCTS.find(
      (p) => p.format === product.format && p.name !== product.name,
    ),
  ].filter(
    (p, i, all): p is Product =>
      Boolean(p) &&
      p!.slug !== product.slug &&
      all.findIndex((q) => q?.slug === p!.slug) === i,
  );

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

      <div className="grid gap-10 md:grid-cols-2 md:gap-14">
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

          {/* The four claims as pills, between the description and the
              price. Each one shortens a line of BASE_TOGETHER_POINTS
              rather than adding a claim. A roller makes none of them. */}
          {product.format !== "roller" ? (
            <ul className="mt-5 flex flex-wrap gap-2">
              {BALM_CHIPS.map((chip) => (
                <li
                  key={chip}
                  className="rounded-full bg-paper-deep px-3.5 py-1.5 label text-xs text-ink-soft"
                >
                  {chip}
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-6">
            <BuyBox
              slug={product.slug}
              priceCents={product.priceCents}
              pair={
                pair
                  ? {
                      slug: pair.slug,
                      priceCents: pair.priceCents,
                      label: `Make it the ${pair.name} Pair: add the matching perfume roller`,
                    }
                  : undefined
              }
            />
          </div>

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

          {/* The detail, as an accordion. Everything needed to buy — price,
              button, description — stays above it. */}
          <div className="mt-10 border-b border-line">
            {/* What the base does. It used to sit open above the
                accordion under its own heading; the client's preview
                makes it the first panel and leaves it open, which puts
                it in the same stack as the rest without hiding it. Not
                for a roller: that is jojoba alone and has no base to
                work together. A set holds a jar, so it gets the panel. */}
            {product.format !== "roller" ? (
              <Panel title={BASE_TOGETHER_HEADING} open>
                <ul className="space-y-2">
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
              </Panel>
            ) : null}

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

      {/* ---- The long half of the page -------------------------------
          Everything above sells the jar; everything below is for the
          reader who has not decided yet. From the client's preview,
          generalised so every blend gets the same page. */}

      {product.format !== "roller" ? (
        <section className="mt-18">
          {/* The whip in the jar, then the whip on skin. Neither is of
              this blend in particular: the base is identical in all
              three, so one pair of frames is honest on every page.

              No label and no heading, at the client's direction: the
              two frames sit straight on the rule that divides this
              section from the one above, and their captions say what
              a heading would have. That is why the grid carries no
              top margin of its own. */}
          <div className="grid gap-4 sm:grid-cols-2">
            {TEXTURE_FRAMES.map(({ src, alt }, i) => (
              <figure
                key={src}
                className="overflow-hidden rounded-2xl border border-line bg-paper-deep"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="p-5">
                  <p className="display text-base text-ink">
                    {TEXTURE_CAPTIONS[i].title}
                  </p>
                  <p className="mt-1 text-sm text-ink-soft">
                    {TEXTURE_CAPTIONS[i].note}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      {product.format !== "roller" ? (
        <section className="mt-18">
          <p className="label text-xs uppercase tracking-[0.22em] text-ink-soft">
            How it works
          </p>
          <h2 className="mt-1.5 display text-2xl text-ink sm:text-3xl">
            Performance. Each works.
          </h2>
          {/* A definition list, not a table: each row is a term and
              what it does, which is what a dl is. The arrow is
              decoration and is dropped where the row stacks. */}
          <dl className="mt-5 border-t border-line">
            {BASE_MAP.map((row) => (
              <div
                key={row.material}
                className="grid items-center gap-x-5 gap-y-1 border-b border-line py-4 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.5fr)]"
              >
                <dt className="display text-lg uppercase tracking-[0.02em] text-ink sm:text-xl">
                  {row.material}
                </dt>
                <span
                  aria-hidden="true"
                  className="hidden text-lg text-ink-faint sm:block"
                >
                  &rarr;
                </span>
                <dd className="text-base leading-relaxed text-ink-soft">
                  {row.does}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      {/* The "What's inside / The base and the blend" scroller sat
          here and is out at the client's direction, for now. The
          component and the data behind it are untouched, so it goes
          back with this block and the two lines above:

            <section className="mt-18">
              <IngredientCarousel items={inside} />
            </section>

          The same material is still on the page: the four lipids in
          The Base panel, the blend's oils in The Blend, and both in
          full on /ingredients. */}

      {product.format !== "roller" ? (
        /* The one section on the page that sits on a photograph. It is
           a panel rather than a full-bleed band because everything
           around it is inside .wrap, and a band would be the only
           thing on the page touching the window edge.

           isolate keeps the -z-10 on the picture and the veil local to
           this section. The veil is measured, not guessed: see the
           note on the step cards below. */
        <section className="relative isolate mt-18 overflow-hidden rounded-3xl p-6 sm:p-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/products/ritual-wave.jpg"
            alt=""
            loading="lazy"
            className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_55%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-white/66"
          />

          <p className="label text-xs uppercase tracking-[0.22em] text-ink">
            The ritual
          </p>
          <h2 className="mt-1.5 display text-2xl text-ink sm:text-3xl">
            A little goes a long way.
          </h2>
          {/* The cards keep their own near-opaque surface over the
              picture, so the text inside them is read against paper
              and not against water. */}
          <ol className="mt-5 grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(14rem,1fr))]">
            {RITUAL.map((step) => (
              <li
                key={step.step}
                className="rounded-2xl border border-line bg-paper/90 p-5"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-ink label text-sm text-paper">
                  {step.step}
                </span>
                <h3 className="mt-4 display text-lg text-ink">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                  {step.note}
                </p>
              </li>
            ))}
            {/* The fourth step only exists where the blend is also sold
                as an oil, so it names that product rather than being a
                fixed string. */}
            {sibling ? (
              <li className="rounded-2xl border border-line bg-paper/90 p-5">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-ink label text-sm text-paper">
                  +
                </span>
                <h3 className="mt-4 display text-lg text-ink">
                  Layer the scent
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                  Roll the{" "}
                  <Link
                    href={`/products/${sibling.slug}`}
                    className="underline underline-offset-4 hover:text-ink"
                  >
                    {sibling.name} perfume roller
                  </Link>{" "}
                  on top. The whipped tallow holds it, so it lasts longer.
                </p>
              </li>
            ) : null}
          </ol>
        </section>
      ) : null}

      {product.format !== "roller" ? (
        <section className="mt-18">
          <p className="label text-xs uppercase tracking-[0.22em] text-ink-soft">
            Good to know
          </p>
          <h2 className="mt-1.5 display text-2xl text-ink sm:text-3xl">
            Questions about {product.name}.
          </h2>
          <div className="mt-5 border-t border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-line py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                  {/* The felt-tip hand, as everywhere the site asks a
                      question the reader opens. */}
                  <h3 className="font-marker text-xl leading-snug text-ink">
                    {f.q}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-xl text-ink-faint transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-[70ch] text-sm leading-relaxed text-ink-soft">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </section>
      ) : null}

      {alsoLike.length > 0 ? (
        <section className="mt-18">
          <p className="label text-xs uppercase tracking-[0.22em] text-ink-soft">
            Complete your ritual
          </p>
          <h2 className="mt-1.5 display text-2xl text-ink sm:text-3xl">
            Pairs well with.
          </h2>
          <ul className="mt-5 grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(15rem,1fr))]">
            {alsoLike.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/products/${other.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper-deep transition-colors hover:border-ink"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={other.photos?.[0] ?? TEXTURE_PHOTO}
                    alt=""
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="flex flex-1 items-end justify-between gap-3 p-5">
                    <div>
                      <h3 className="font-cloister text-xl leading-none text-ink">
                        {other.name}
                      </h3>
                      <p className="mt-1.5 text-sm text-ink-soft">
                        {formatLabel(other.format)} &middot; {other.size}
                      </p>
                    </div>
                    <span className="label shrink-0 text-base tabular-nums text-ink">
                      {formatPrice(other.priceCents)}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <nav className="mt-16 flex flex-wrap justify-between gap-4 text-sm">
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
