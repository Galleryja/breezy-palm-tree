import type { Metadata } from "next";
import Link from "next/link";
import { AddToCart } from "@/components/add-to-cart";
import {
  ROLLER_COMING_SOON_PHOTO,
  formatPrice,
  productsByFormat,
  type Product,
} from "@/data/products";

export const metadata: Metadata = {
  title: "The Range",
  description:
    "Organic essential oil blends, each as a whipped tallow and as a perfume roller. Grass-fed tallow, organic mango butter, organic jojoba and squalane throughout.",
};

/**
 * The range page, built to the client's second handoff checklist
 * (SIX_CHECKLIST.md v2) and the reference preview shipped with it.
 *
 * Top to bottom: the hero over a blurred banner, the dark proof strip,
 * the category pills, The Whip, the ritual band, the perfume rollers,
 * the texture frames, The Pair, and the quiz banner.
 *
 * Three places where this differs from the reference, each decided
 * with the client rather than by this file:
 *
 * - The reference calls the rollers "The Perfume Oil" throughout. The
 *   client kept "Perfume Roller", which is the name in data/products.ts
 *   and therefore the one the product pages, the cart and the Stripe
 *   line items use. Every "Oil" in the reference reads "Roller" here.
 * - The page carries the checklist's palette on the article below
 *   rather than in globals.css, so nothing outside /products moves.
 *   #5A6573 on #F5F7F9 measures 5.52:1, under the 7:1 the rest of the
 *   site holds to; the client chose it knowing that on /about and the
 *   same choice is carried here.
 * - The section ids stay balms / rollers / gift-sets rather than the
 *   reference's whip / oil / pair, because components/site-header.tsx
 *   links to /products#rollers from the top of every page.
 */

/** The checklist's six colours, scoped to this page. */
const PALETTE = {
  "--pg-bg": "#F5F7F9",
  "--pg-card": "#ECEFF2",
  "--pg-band": "#E6EBF0",
  "--pg-ink": "#2B3440",
  "--pg-soft": "#5A6573",
  "--pg-line": "#DDE3E9",
} as React.CSSProperties;

/** The dark strip under the hero. Exactly four, in this order. */
const PROOF = [
  "Clean ingredients",
  "Better skin",
  "Nourishing",
  "No synthetic fragrance",
];

const CATEGORIES = [
  { id: "balms", label: "The Whip" },
  { id: "rollers", label: "The Perfume Roller" },
  { id: "gift-sets", label: "The Pair" },
];

/**
 * The four pills in the hero. The three ranges plus the quiz, on the
 * client's instruction that every button sit above the dark strip.
 * There used to be a Shop the Whip button here doing the same job as
 * the first pill, and the three pills sat in their own row below the
 * strip; both are gone.
 */
const HERO_LINKS = [...CATEGORIES, { id: "quiz", label: "Find your scent" }];

/**
 * The card copy, per product.
 *
 * Held here rather than read off the catalogue because the checklist
 * sets it word for word and it is written for this page: the notes are
 * the tagline in the reference's own punctuation, and the line under
 * them is shorter than the blurb a product page carries.
 *
 * The photographs are the client's, except the two rollers. The
 * reference stands jars in for those and says to use real roller
 * photographs; the site has one, /products/roller-bottle.jpg, and no
 * per-scent roller shot. While the rollers are coming soon both cards
 * show the "Coming Soon" picture instead, in its 5:4 crop, which
 * leaves room above the words for the tag pill. Put ROLLER_PHOTO back
 * here when they go on sale.
 */
const CARD: Record<
  string,
  { tag: string; notes: string; line?: string; src: string; alt: string }
> = {
  "floral-balm": {
    tag: "The romantic one",
    notes: "Jasmine · vanilla · ylang ylang",
    line: "Floral, never cake.",
    src: "/products/floral-jar.jpg",
    alt: "The Whip in Floral, a dark amber jar labelled Floral Jasmine",
  },
  "suede-balm": {
    tag: "The quiet one",
    notes: "Frankincense · myrrh",
    line: "Warm, resinous, grounding.",
    src: "/products/suede-jar.jpg",
    alt: "The Whip in Suede",
  },
  "floral-roller": {
    tag: "Wear alone or layered",
    notes: "Jasmine · vanilla · ylang ylang",
    src: ROLLER_COMING_SOON_PHOTO.card,
    alt: "The Floral perfume roller, coming soon",
  },
  "suede-roller": {
    tag: "Wear alone or layered",
    notes: "Frankincense · myrrh",
    src: ROLLER_COMING_SOON_PHOTO.card,
    alt: "The Suede perfume roller, coming soon",
  },
  "floral-pair": {
    tag: "Gift-ready",
    notes: "Whip + Perfume Roller",
    src: "/products/floral-pair-1.jpg",
    alt: "The Floral Pair",
  },
  "suede-pair": {
    tag: "Gift-ready",
    notes: "Whip + Perfume Roller",
    src: "/products/suede-pair-1.jpg",
    alt: "The Suede Pair",
  },
};

export default function ProductsPage() {
  const balms = productsByFormat("balm");
  const rollers = productsByFormat("roller");
  const sets = productsByFormat("set");

  return (
    <article style={PALETTE} className="bg-[var(--pg-bg)] text-[var(--pg-ink)]">
      {/* ---- Hero ---------------------------------------------------
          Full-bleed: <main> carries no padding, so this reaches the
          window on its own and the .wrap inside puts the reading
          column back.

          The photograph is blurred and lightened rather than darkened,
          because the type is ink rather than white: a 6px blur with the
          saturation pulled back, under a white gradient that is
          heaviest on the left where the words are. The inset on the
          picture is what keeps the blur from showing a soft edge. */}
      <section
        id="top"
        className="relative flex min-h-[min(54vh,28rem)] items-end overflow-hidden border-t border-[var(--pg-line)] bg-[#dfe3e7]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/products/banner-hero.jpg"
          alt=""
          aria-hidden="true"
          className="absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)] object-cover object-[60%_35%] [filter:blur(6px)_saturate(0.9)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[rgba(245,247,249,0.70)] sm:bg-transparent sm:bg-[linear-gradient(90deg,rgba(245,247,249,0.88)_0%,rgba(245,247,249,0.76)_45%,rgba(245,247,249,0.66)_100%)]"
        />
        <div className="wrap relative z-10 w-full pb-10 pt-12 lg:pb-[4.5rem]">
          {/* Ink, not the soft grey the other eyebrows take: this one
              sits on the photograph, where the soft grey measured
              4.29:1 at phone width. Ink measures 8.8. */}
          <p className="label text-xs uppercase tracking-[0.14em] text-[var(--pg-ink)]">
            The Lineup
          </p>
          <h1 className="mt-3.5 display text-[3.25rem] leading-[1.03] tracking-[-0.025em] text-[var(--pg-ink)] sm:text-7xl lg:text-[7rem]">
            Clean, edited.
          </h1>
          <p className="mt-4 max-w-[34ch] text-[1.1875rem] leading-relaxed text-[var(--pg-ink)]">
            Fewer ingredients. Formulated for real skin.
          </p>
          {/* Every button on the page sits here, above the dark strip.
              The Whip carries the filled pill because it is the first
              range below; the rest are outlined so the photograph
              still reads behind them. */}
          <nav aria-label="Shop by type" className="mt-7">
            <ul className="flex flex-wrap gap-2.5">
              {HERO_LINKS.map((c, i) => (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    className={`inline-flex min-h-12 items-center rounded-full px-[1.375rem] py-3 label text-[0.9375rem] transition-colors ${
                      i === 0
                        ? "bg-[var(--pg-ink)] text-[var(--pg-bg)] hover:bg-accent"
                        : "border-[1.5px] border-current text-[var(--pg-ink)] hover:bg-[var(--pg-ink)] hover:text-[var(--pg-bg)]"
                    }`}
                  >
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* ---- The proof strip ---------------------------------------- */}
      <div className="bg-[var(--pg-ink)] text-[var(--pg-band)]">
        <ul className="wrap grid grid-cols-2 gap-2.5 py-4.5 text-center sm:gap-4 md:grid-cols-4">
          {PROOF.map((item) => (
            <li key={item} className="label text-sm">
              {item}
            </li>
          ))}
        </ul>
      </div>

      <Range
        id="balms"
        label="Daily moisturizer"
        heading="The Whip"
        lead="A dreamy daily whip that melts into skin and helps hydrate, smooth and nourish. Biomimetic by nature, it leaves a velvety cushion for hours."
        products={balms}
      />

      {/* ---- The ritual band -----------------------------------------
          The still of the pair is now the client's clip: the two jars
          on seamless with a palm frond's shadow travelling across
          them. public/products/pair.mp4, 960x720, no audio, 255 KB.
          Their five seconds push slowly in, which would cut hard at
          the loop, so the file is that clip followed by itself
          reversed: ten seconds with no seam. Cropped to 4:3 in the
          encode rather than by object-cover, so none of the frame is
          carried and thrown away.

          A reader who has asked for less motion gets the poster frame
          as a still, from the file the video posters with, so nothing
          downloads twice. ------------------------------------------- */}
      <section className="bg-[var(--pg-card)]">
        <div className="wrap grid items-center gap-8 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:py-[4.5rem]">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
            <video
              src="/products/pair.mp4"
              poster="/products/pair-poster.jpg"
              autoPlay
              muted
              loop
              playsInline
              aria-label="Floral and Suede jars side by side, a palm shadow moving across them"
              className="h-full w-full object-cover motion-reduce:hidden"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/products/pair-poster.jpg"
              alt="Floral and Suede jars side by side"
              decoding="async"
              className="hidden h-full w-full object-cover motion-reduce:block"
            />
          </div>
          <div>
            <p className="label text-xs uppercase tracking-[0.14em] text-[var(--pg-soft)]">
              The Ritual
            </p>
            <h2 className="mt-2.5 display text-[2.125rem] leading-[1.03] tracking-[-0.025em] text-[var(--pg-ink)] lg:text-[3.625rem]">
              Balm first. Scent second.
            </h2>
            <p className="mt-4 max-w-[40ch] text-[1.125rem] leading-relaxed text-[var(--pg-soft)]">
              The Whip softens your skin and gives scent something to hold on
              to. Roll the matching Perfume Roller on top and it lasts longer
              than either one alone.
            </p>
            <a
              href="#gift-sets"
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--pg-ink)] px-[1.625rem] py-3.5 label text-[0.9375rem] text-[var(--pg-bg)] transition-colors hover:bg-accent"
            >
              Shop the Pair · $50
            </a>
          </div>
        </div>
      </section>

      {/* The id is load-bearing: components/site-header.tsx links to
          /products#rollers. */}
      <Range
        id="rollers"
        label="Natural perfume"
        heading="The Perfume Roller"
        lead="Just scent. It sits close to your skin and unfolds slowly through the day."
        products={rollers}
      />

      {/* ---- The texture frames. No captions, at the client's
           direction. ------------------------------------------------- */}
      <section className="wrap pb-10 lg:pb-[4.5rem]">
        <Heading
          label="The Texture"
          heading="Whipped to feel lighter."
          lead="Four lipids that work like your skin's own oils. Nothing added for bulk."
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {[
            {
              src: "/products/whip-texture.jpg",
              alt: "Open jar showing the whipped texture",
            },
            {
              src: "/products/swatch.jpg",
              alt: "A swatch of the whip on an arm in sunlight",
            },
          ].map((f) => (
            <figure key={f.src} className="m-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={f.src}
                alt={f.alt}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-3xl object-cover"
              />
            </figure>
          ))}
        </div>
      </section>

      {/* The sets build themselves: data/products.ts makes one for
          every blend whose whipped tallow and roller are both on sale,
          so this section fills and empties with the range. */}
      <Range
        id="gift-sets"
        label="The Whip + The Perfume Roller"
        heading="The Pair"
        lead="One scent, two steps. Ready to give, or to keep."
        products={sets}
        pad={false}
      />

      {/* ---- The quiz banner ----------------------------------------
          The site already has the quiz: it is the skin check on
          /talk-with-six, so the button points there. */}
      <div className="wrap pb-14">
        <div
          id="quiz"
          className="flex scroll-mt-36 flex-wrap items-center justify-between gap-6 rounded-[1.75rem] bg-[var(--pg-ink)] p-7 text-[#EEF1F4] lg:p-14"
        >
          <div>
            <h2 className="display text-[1.75rem] leading-[1.03] tracking-[-0.025em] text-[#EEF1F4] lg:text-[2.75rem]">
              Floral or Suede?
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[#C7CFD8]">
              Four quick questions. We&apos;ll match you with your Six.
            </p>
          </div>
          <Link
            href="/talk-with-six"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--pg-bg)] px-[1.625rem] py-3.5 label text-[0.9375rem] text-[var(--pg-ink)] transition-colors hover:bg-accent hover:text-[var(--pg-bg)]"
          >
            Find your scent &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}

/** The label, heading and lead that open each section. */
function Heading({
  label,
  heading,
  lead,
}: {
  label: string;
  heading: string;
  lead: string;
}) {
  return (
    <div className="mb-6 grid items-end gap-3 md:grid-cols-2 md:gap-7">
      <div>
        <p className="label text-xs uppercase tracking-[0.14em] text-[var(--pg-soft)]">
          {label}
        </p>
        <h2 className="mt-2 display text-[2.25rem] leading-[1.03] tracking-[-0.025em] text-[var(--pg-ink)] sm:text-5xl lg:text-[4rem]">
          {heading}
        </h2>
      </div>
      <p className="max-w-[46ch] text-[1.125rem] leading-relaxed text-[var(--pg-soft)]">
        {lead}
      </p>
    </div>
  );
}

/**
 * One format: its heading block, and the cards under it.
 *
 * scroll-mt clears the sticky header, whose bottom edge is at 97px on a
 * phone and 121px from sm up. The pills above link here, and so does
 * the site header.
 */
function Range({
  id,
  label,
  heading,
  lead,
  products,
  pad = true,
}: {
  id: string;
  label: string;
  heading: string;
  lead: string;
  products: Product[];
  /** The Pair runs straight into the quiz banner, so it takes no
      padding under it. */
  pad?: boolean;
}) {
  if (products.length === 0) return null;

  return (
    <section
      id={id}
      className={`wrap scroll-mt-36 pt-10 lg:pt-[4.5rem] ${pad ? "pb-10 lg:pb-[4.5rem]" : ""}`}
    >
      <Heading label={label} heading={heading} lead={lead} />
      {/* auto-fit, not a fixed column count: a section holds two
          products today and three the day Balanced comes back, and
          auto-fit drops the empty track instead of leaving a hole
          where a third card would be. */}
      <div className="grid gap-[1.375rem] [grid-template-columns:repeat(auto-fit,minmax(17.5rem,1fr))]">
        {products.map((p) => (
          <Card key={p.slug} product={p} />
        ))}
      </div>
    </section>
  );
}

/**
 * A product card.
 *
 * The whole card is not a link: a button inside an anchor is invalid,
 * and the browsers that render it anyway disagree about which one a
 * click belongs to. The photograph and the name are each their own
 * link instead, which also gives the keyboard two sensible stops.
 *
 * A set has no Details link, as in the reference: its page is the one
 * place on the site that explains what a pair is, but the reference
 * gives the card a single full-width Add to bag and that is what the
 * client approved.
 */
function Card({ product }: { product: Product }) {
  const copy = CARD[product.slug];
  const href = `/products/${product.slug}`;
  const title =
    product.format === "set" ? `The ${product.name} Pair` : product.name;

  return (
    <article className="flex flex-col overflow-hidden rounded-[1.625rem] border border-[var(--pg-line)] bg-white">
      <div className="group relative aspect-[5/4] overflow-hidden bg-[var(--pg-card)]">
        <Link href={href} tabIndex={-1} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={copy?.src ?? "/products/roller-bottle.jpg"}
            alt={copy?.alt ?? title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>
        {copy?.tag ? (
          <span className="absolute left-3.5 top-3.5 rounded-full bg-white/[0.92] px-3 py-1.5 label text-xs text-[var(--pg-ink)]">
            {copy.tag}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col px-[1.375rem] pb-[1.375rem] pt-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="display text-[1.75rem] leading-[1.03] tracking-[-0.025em] text-[var(--pg-ink)]">
            <Link href={href} className="hover:text-accent">
              {title}
            </Link>
          </h3>
          <span className="label text-[1.375rem] tabular-nums text-[var(--pg-ink)]">
            {formatPrice(product.priceCents)}
          </span>
        </div>

        {copy?.notes ? (
          <p className="mt-1 label text-sm text-[var(--pg-soft)]">
            {copy.notes}
          </p>
        ) : null}
        {copy?.line ? (
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-[var(--pg-soft)]">
            {copy.line}
          </p>
        ) : null}

        {/* mt-auto pins this row to the foot, so the buttons line up
            across a row whatever the copy above them does. */}
        <div className="mt-auto flex gap-2.5 pt-4">
          <AddToCart
            slug={product.slug}
            label="Add to bag"
            addedLabel="Added"
            className="min-h-12 flex-1 px-5 py-3 label text-[0.9375rem]"
          />
          {product.format === "set" ? null : (
            <Link
              href={href}
              className="inline-flex min-h-12 items-center rounded-full border-[1.5px] border-[var(--pg-line)] px-[1.125rem] label text-sm text-[var(--pg-ink)] transition-colors hover:border-[var(--pg-ink)]"
            >
              Details
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
