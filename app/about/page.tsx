import type { Metadata } from "next";
import Link from "next/link";
import { WHY_BOTANICALS, WHY_TALLOW } from "@/data/products";

export const metadata: Metadata = {
  title: "Approach",
  description:
    "What grass-fed tallow actually does for skin, what goes into every jar, and why the range stays small.",
};

/**
 * Four numbers under the header, before the first block of prose. The page
 * used to open with two paragraphs and a tile grid, which meant nothing on
 * it was scannable until a reader had committed to reading it.
 *
 * The figures are deliberately the same length. "Cave Creek" as a figure
 * set the fourth one two or three times the width of "Four", which made
 * the row look broken rather than composed, so the town moved into the
 * label and "One kitchen" took its place.
 */
const FACTS: { figure: string; label: string }[] = [
  { figure: "Four", label: "ingredients in the base" },
  { figure: "Three", label: "blends, and that is the range" },
  { figure: "25 g", label: "in every jar, 0.88 oz" },
  { figure: "One", label: "kitchen in Cave Creek, Arizona" },
];

/**
 * The honest column pair. The right-hand list is the point of it: a brand
 * that will name what its own product does not do is easier to believe
 * about what it does.
 *
 * Every line on the left restates a claim the site already makes, so this
 * block cannot drift from the product pages. Every line on the right is a
 * limit, which is always safe to state.
 */
const DOES: string[] = [
  "Soften and nourish, and leave skin visibly smoother.",
  "Support the barrier rather than sit on top of it.",
  "Sink in. It will not clog pores.",
  "Suit dry, sensitive, combination and acne-prone skin.",
];

const DOES_NOT: string[] = [
  "Treat a medical condition. No balm does, and we will not say otherwise.",
  "Come unscented. Every blend carries essential oils, and the allergens are published before you buy.",
  "Stack a dozen actives at rates nobody publishes.",
  "Work overnight. It is a daily balm, not a course of treatment.",
];

/**
 * What used to close the page, re-headed as the question it was already
 * answering.
 *
 * It was five. Why the Range Stays Small and the three paragraphs of On
 * Essential Oils were deleted at the client's request, and the four
 * questions carrying that copy went with them. One question left is not
 * an accordion: if this redesign is ever shipped, this section wants
 * either more questions or none, rather than a single row to click.
 *
 * The one that is left now also repeats the page. Its answer opens on
 * the argument the header above carries in the client's own words, so
 * shipping it as it stands would say the same thing twice on one
 * screen. Rework it with the section, not on its own.
 *
 * Native details/summary rather than React state: no client component, no
 * hydration, and it still works with keyboard, screen reader and find-in-
 * page, which a div-and-useState accordion does not without extra work.
 */
const QUESTIONS: { q: string; a: string[] }[] = [
  {
    q: "Why only four ingredients?",
    a: [
      "We would rather get four ingredients in a proportion we can stand behind than stack a dozen actives at rates nobody publishes. Everything we use is set out on the ingredients page — what it is, what it does, and what is actually documented about it.",
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="wrap py-16">
      {/* The article itself is full-width so the card grid can use it.
          The prose keeps the reading measure by carrying it on the blocks
          that hold prose, rather than on the article. */}
      <article>
        {/* Two columns from lg, text left and photograph right, the same
            arrangement the homepage uses for its ingredients band. Below
            lg the photograph drops under the prose rather than above it:
            the h1 is what the page is for, and a reader arriving on a
            phone should land on it, not scroll past a picture to reach
            it.

            items-center rather than items-start. The prose column is
            shorter than the photograph at every width that puts them
            side by side, so hanging it from the top left an obvious gap
            under the last line. */}
        <header className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          {/* The measure stays on the prose rather than on the header,
              so the reading line is unchanged on a phone, where this
              column is the full width of the page. */}
          <div className="measure">
            {/* The brand name rather than "Approach". The nav item above
                already says Approach, so the eyebrow was repeating the
                tab the reader just clicked; Eyebrow uppercases in CSS,
                so this renders as SIX. */}
            <Eyebrow>Six</Eyebrow>
            {/* The argument for choosing less leads the page, and Why
                Tallow follows as the first of the two tile sections. The
                alternative was keeping Why Tallow as the h1 and putting
                an h2 above it, which reads wrong to a screen reader. */}
            <h1 className="mt-4 display text-4xl leading-tight text-ink">
              What We Do
            </h1>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink-soft">
              <p>
                We would rather get a few ingredients in a proportion we can
                stand behind &mdash; and see the benefit of &mdash; than
                stack a dozen actives at rates nobody publishes.
              </p>
              <p>
                Small batches, so every jar gets made properly. If we ever
                add to it, it will be because something is genuinely missing
                &mdash; not because we wanted something new to sell.
              </p>
              {/* Full ink, where the two paragraphs above are the softer
                  grey. Two short declaratives after two long arguments
                  are a close, not a third round of reasoning, and in the
                  same grey they read as a fragment someone forgot to
                  finish. The weight marks them as the last word. */}
              <p className="text-ink">
                Healthy and 100% natural. Skincare made for the everyday.
              </p>
            </div>
          </div>

          {/* 4:3, the ratio it was shot at, so nothing is cropped away.
              The alt text describes what is in the frame without naming
              anyone: it is a photograph of real people, and a caption is
              not the place to identify them. */}
          <div className="overflow-hidden rounded-2xl border border-line">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/approach.jpg"
              alt="Two surfers carrying their boards out of the shallows onto a sandy beach."
              className="aspect-[4/3] w-full object-cover object-center"
            />
          </div>
        </header>

        <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 sm:grid-cols-4">
          {FACTS.map((fact) => (
            <li key={fact.figure}>
              <p className="display text-2xl leading-none text-ink md:text-3xl">
                {fact.figure}
              </p>
              <p className="mt-2 text-sm leading-snug text-ink-soft">
                {fact.label}
              </p>
            </li>
          ))}
        </ul>

        {/* Set at the h1's size, not the 2xl the sections below use. Why
            Tallow and Why Botanicals are the page's two tile sections and
            read as a pair; what follows them is the argument's smaller
            print, so those headings stay smaller. */}
        <Section eyebrow="The base" title="Why Tallow">
          People are tired of cheap, mass-produced bases and chemically
          derived fragrance. They&apos;re choosing natural ingredients that
          benefit skin not mask it. Tallow has been used for centuries and is
          making a comeback. Here is what it actually does.
        </Section>

        <Tiles items={WHY_TALLOW} />

        <Section eyebrow="The rest of the jar" title="Why Botanicals">
          Tallow is what it&apos;s built on. The rest of the jar is
          botanicals. Each one there for a reason, not to pad a label out
          or added to sound clinical but too small to make an impact.
          Four ingredients, all of them working.
        </Section>

        <Tiles items={WHY_BOTANICALS} />

        <div className="rule mt-14 pt-12">
          <div className="measure">
            <Eyebrow>Honestly</Eyebrow>
            <h2 className="mt-4 display text-2xl text-ink">
              What It Does, What It Doesn&apos;t
            </h2>
          </div>

          {/* Two columns from md, and the second one is the reason the
              block exists. The accent rule above each list is the only
              thing separating them on a phone, where they stack. */}
          <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-12">
            <Claims title="What it does" items={DOES} tone="accent" />
            <Claims title="What it doesn't" items={DOES_NOT} tone="faint" />
          </div>
        </div>

        <div className="rule mt-14 pt-12">
          <div className="measure">
            <Eyebrow>Questions</Eyebrow>
            <h2 className="mt-4 display text-2xl text-ink">
              Questions We Get
            </h2>
          </div>

          <div className="measure mt-8 border-t border-line">
            {QUESTIONS.map((item, n) => (
              <details
                key={item.q}
                open={n === 0}
                className="group border-b border-line"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-base font-medium text-ink transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
                  {item.q}
                  {/* Rotates to a minus-ish angle when the row is open.
                      Transform only, so the row's height never moves. */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 12 12"
                    className="h-3 w-3 shrink-0 text-ink-faint transition-transform duration-200 group-open:rotate-45"
                  >
                    <path
                      d="M6 1v10M1 6h10"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </summary>
                <div className="space-y-5 pb-6 pr-9 text-base leading-relaxed text-ink-soft">
                  {item.a.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </details>
            ))}
          </div>

          <p className="measure mt-6 text-sm leading-relaxed text-ink-soft">
            Everything we use is set out on the{" "}
            <Link
              href="/ingredients"
              className="text-ink underline underline-offset-4"
            >
              ingredients page
            </Link>
            .
          </p>
        </div>

        {/* The brand itself, last before the call to action. The whole
            page above it argues for what is in the jar; this is the only
            part that says who made it, so it closes rather than opens
            — The Same Base, Every Jar keeps the top. */}
        <div className="rule mt-14 measure pt-12">
          <Eyebrow>The brand</Eyebrow>
          <h2 className="mt-4 display text-2xl text-ink">
            Started in a Kitchen
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-soft">
            Six started in a kitchen. One small batch, a short list of
            natural ingredients, and the belief they could do the work on
            their own. Everything we have made since has come from that.
            Nothing more.
          </p>

          <Link
            href="/products"
            className="mt-12 inline-flex items-center rounded-full bg-ink px-7 py-3.5 label text-sm text-paper transition-colors hover:bg-accent"
          >
            See the Range
          </Link>
        </div>
      </article>
    </div>
  );
}

/** The small letter-spaced line that sits over every section heading. */
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="label text-xs uppercase tracking-[0.22em] text-ink-faint">
      {children}
    </p>
  );
}

/** Eyebrow, heading and intro for the two tile sections. */
function Section({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="measure rule mt-14 pt-12">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 display text-4xl leading-tight text-ink">{title}</h2>
      <p className="mt-6 text-base leading-relaxed text-ink-soft">{children}</p>
    </div>
  );
}

/** One column of the does / doesn't pair. */
function Claims({
  title,
  items,
  tone,
}: {
  title: string;
  items: string[];
  tone: "accent" | "faint";
}) {
  return (
    <div>
      <p
        className={`border-t-2 pt-4 label text-xs uppercase tracking-[0.18em] ${
          tone === "accent"
            ? "border-accent text-accent"
            : "border-line text-ink-faint"
        }`}
      >
        {title}
      </p>
      <ul className="mt-5 space-y-3.5">
        {items.map((item) => (
          <li
            key={item}
            className="text-base leading-relaxed text-ink-soft"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Four square tiles rather than a bulleted list. One column on a phone, two
 * on a tablet, four across from 1024px.
 *
 * The square itself starts at 1088px, not at 1024px, because that is where
 * .wrap hits its 68rem cap and a tile settles at exactly 250px wide. In the
 * 64px band below it a tile is narrower, the longest title takes an extra
 * line, and forcing a square there would push one tile past it and break
 * the row. Without the ratio the grid stretches all four to the tallest
 * instead, so the row stays aligned whatever the text does.
 */
function Tiles({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, n) => (
        <li
          key={item.title}
          className="flex flex-col rounded-xl border border-line bg-paper-deep p-6 lg:p-5 min-[1088px]:aspect-square"
        >
          <span
            aria-hidden="true"
            className="label text-sm tabular-nums text-accent"
          >
            {String(n + 1).padStart(2, "0")}
          </span>
          <p className="mt-5 font-medium leading-snug text-ink lg:mt-4">
            {item.title}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-soft lg:leading-[1.5]">
            {item.body}
          </p>
        </li>
      ))}
    </ul>
  );
}
