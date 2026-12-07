import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Wordmark } from "@/components/wordmark";

/**
 * Type and palette comparison. Not linked from anywhere, and not meant to
 * ship — it exists so a direction can be chosen by looking rather than by
 * imagining.
 *
 * Each panel re-declares the design tokens on its own wrapper. Tailwind's
 * utilities resolve to var(--color-paper), var(--font-serif) and so on, and
 * custom properties cascade, so overriding them on a div restyles
 * everything inside it without touching the real site's tokens.
 *
 * The composition in each panel is the homepage, shortened: the header bar,
 * the hero with its button, the Balms heading and blurb, and one product
 * card. Those four cover every type role the site has — wordmark, headline,
 * body, small-caps label, price and button.
 */
export const metadata: Metadata = {
  title: "Type preview",
  robots: { index: false, follow: false },
};

const COOL = {
  "--color-paper": "#f6f8fa",
  "--color-paper-deep": "#eaeef3",
  "--color-ink": "#15181c",
  "--color-ink-soft": "#48515c",
  "--color-ink-faint": "#636c77",
  "--color-line": "#dbe1e8",
} as CSSProperties;

// Warmer ground, same blue accent. Checked: the tightest pairing is
// ink-faint on paper-deep at 4.96:1, so every pairing still clears AA.
const WARM = {
  "--color-paper": "#faf7f3",
  "--color-paper-deep": "#f1eae1",
  "--color-ink": "#1b1815",
  "--color-ink-soft": "#524a41",
  "--color-ink-faint": "#6b6358",
  "--color-line": "#e8e0d5",
} as CSSProperties;

type Variant = {
  id: string;
  name: string;
  note: string;
  palette: CSSProperties;
  fonts: CSSProperties;
  /** Manrope wants 800 for headlines; a serif wants its normal weight. */
  headline: CSSProperties;
  /** The face used for labels, price and button. */
  ui: string;
};

const VARIANTS: Variant[] = [
  {
    id: "now",
    name: "1 · What you have now",
    note: "System serif headlines, system sans body, cool blue ground. The headline face changes with the visitor's operating system.",
    palette: COOL,
    fonts: {},
    headline: {},
    ui: "var(--font-sans)",
  },
  {
    id: "manrope",
    name: "2 · Full Manrope",
    note: "Manrope 800 headlines, Inter body. Option 2 from your notes, on your blue rather than the sage.",
    palette: COOL,
    fonts: {
      "--font-serif": "var(--font-manrope)",
      "--font-sans": "var(--font-inter)",
    } as CSSProperties,
    headline: { fontWeight: 800, letterSpacing: "-0.02em" },
    ui: "var(--font-manrope)",
  },
  {
    id: "mixed",
    name: "3 · Serif headlines, Manrope interface",
    note: "EB Garamond for headlines, Manrope for labels, price and button, Inter for body. The middle path.",
    palette: COOL,
    fonts: {
      "--font-serif": "var(--font-garamond)",
      "--font-sans": "var(--font-inter)",
    } as CSSProperties,
    headline: {},
    ui: "var(--font-manrope)",
  },
  {
    id: "mixed-warm",
    name: "4 · Same as 3, warmer ground",
    note: "Identical type to 3. Warm off-white body, white header, blue accent kept.",
    palette: WARM,
    fonts: {
      "--font-serif": "var(--font-garamond)",
      "--font-sans": "var(--font-inter)",
    } as CSSProperties,
    headline: {},
    ui: "var(--font-manrope)",
  },
  {
    id: "manrope-warm",
    name: "5 · Full Manrope, warmer ground",
    note: "Identical type to 2, on the warm ground from 4.",
    palette: WARM,
    fonts: {
      "--font-serif": "var(--font-manrope)",
      "--font-sans": "var(--font-inter)",
    } as CSSProperties,
    headline: { fontWeight: 800, letterSpacing: "-0.02em" },
    ui: "var(--font-manrope)",
  },
];

function Panel({ variant }: { variant: Variant }) {
  const { palette, fonts, headline, ui } = variant;
  return (
    <section className="mb-16">
      {/* The label for the panel itself, deliberately outside the swatch so
          it is never confused with the design being shown. */}
      <div className="mx-auto mb-3 max-w-5xl px-5">
        <h2 className="font-mono text-sm font-bold text-neutral-900">
          {variant.name}
        </h2>
        <p className="mt-1 font-mono text-xs leading-relaxed text-neutral-600">
          {variant.note}
        </p>
      </div>

      {/* fontFamily is restated here on purpose. The base layer sets it on
          <body>, where var(--font-sans) has already resolved; descendants
          then inherit that computed value, so redefining the variable
          deeper would not reach them. Restating it re-resolves the var at
          this level, and the panel's own stack applies. */}
      <div
        style={{ ...palette, ...fonts, fontFamily: "var(--font-sans)" }}
        className="mx-auto max-w-5xl overflow-hidden rounded-xl border border-neutral-300 bg-paper"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line bg-white px-6 py-4">
          <Wordmark className="h-8 w-auto text-ink" title="Six" />
          <nav
            className="flex gap-6 text-sm text-ink-soft"
            style={{ fontFamily: ui }}
          >
            <span>Shop</span>
            <span>Approach</span>
            <span>Bag</span>
          </nav>
        </div>

        {/* Hero */}
        <div className="relative h-[190px] w-full overflow-hidden bg-ink">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/25" aria-hidden="true" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className="rounded-full border border-white/70 bg-ink/40 px-8 py-3.5 text-sm text-white backdrop-blur-sm"
              style={{ fontFamily: ui, fontWeight: 700 }}
            >
              Shop the range
            </span>
          </div>
        </div>

        {/* Headline block */}
        <div className="px-6 pb-2 pt-8">
          <h3
            className="font-serif text-4xl leading-[1.15] text-ink"
            style={headline}
          >
            Elevated skincare.
          </h3>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink-soft">
            Natural ingredients, chosen for what they do.
            <br />
            No fillers. No synthetic bulk. No cutting corners.
          </p>
        </div>

        {/* Section heading + blurb + one card */}
        <div className="border-t border-line px-6 py-8" style={{ marginTop: 24 }}>
          <h4 className="font-serif text-2xl text-ink" style={headline}>
            The balms
          </h4>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
            Whipped tallow moisturizer works naturally with your skin to help
            lock in moisture, leave it soft, and visibly supple.
          </p>

          <div className="mt-6 flex items-start gap-6">
            <div className="w-40 shrink-0 overflow-hidden rounded-lg bg-paper-deep">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/products/suede-balm-1.jpg"
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <div className="pt-1">
              <p
                className="text-xs uppercase text-ink-faint"
                style={{
                  fontFamily: ui,
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                }}
              >
                Whipped tallow balm
              </p>
              <p
                className="mt-2 text-xl text-ink"
                style={{ fontFamily: ui, fontWeight: 700 }}
              >
                Suede
              </p>
              <p className="mt-1 text-sm text-ink-soft">
                Frankincense &amp; Myrrh
              </p>
              <p
                className="mt-3 text-sm tabular-nums text-ink"
                style={{ fontFamily: ui, fontWeight: 700 }}
              >
                $28.00 · .88 oz (25 g)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PreviewPage() {
  return (
    <div className="bg-neutral-100 py-12">
      <div className="mx-auto mb-12 max-w-5xl px-5">
        <h1 className="font-mono text-base font-bold text-neutral-900">
          Type &amp; palette comparison
        </h1>
        <p className="mt-2 max-w-2xl font-mono text-xs leading-relaxed text-neutral-600">
          Same composition five times. The wordmark is the real Cloister Black
          in every one. Blue ground in 1&ndash;3, warm ground in 4&ndash;5. This
          page is not linked from the site and is not meant to ship.
        </p>
      </div>
      {VARIANTS.map((v) => (
        <Panel key={v.id} variant={v} />
      ))}
    </div>
  );
}
