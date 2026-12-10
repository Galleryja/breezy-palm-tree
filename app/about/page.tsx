import type { Metadata } from "next";
import Link from "next/link";
import { WHY_BOTANICALS, WHY_TALLOW } from "@/data/products";

export const metadata: Metadata = {
  title: "Approach",
  description:
    "What grass-fed tallow actually does for skin, what goes into every jar, and why the range stays small.",
};

export default function AboutPage() {
  return (
    <div className="wrap py-16">
      {/* The article itself is full-width so the card grid can use it.
          The prose keeps the reading measure by carrying it on the blocks
          that hold prose, rather than on the article. */}
      <article>
        <header className="measure">
          <p className="label text-xs uppercase tracking-[0.22em] text-ink-faint">
            Approach
          </p>
          {/* What is in the jar leads the page, so this is the h1 and Why
              Tallow follows as the first of the two tile sections. The
              alternative was keeping Why Tallow as the h1 and putting an
              h2 above it, which reads wrong to a screen reader. */}
          <h1 className="mt-4 display text-4xl leading-tight text-ink">
            The Same Base, Every Jar
          </h1>

          <p className="mt-6 text-base leading-relaxed text-ink-soft">
            Grass-fed tallow, mango butter, jojoba and squalane, whipped into
            a balm for soft, nourished, visibly smoother skin. Nothing else.
          </p>
        </header>

        {/* Set at the h1's size, not the 2xl the prose headings below use.
            Why Tallow and Why Botanicals are the page's two tile sections
            and read as a pair; the headings after them are subsections of
            the argument, so they stay smaller. */}
        <div className="measure">
          <h2 className="rule mt-14 pt-12 display text-4xl leading-tight text-ink">
            Why Tallow
          </h2>
          <p className="mt-6 text-base leading-relaxed text-ink-soft">
            People are tired of cheap, mass-produced bases and chemically
            derived fragrance. They&apos;re choosing natural ingredients that
            benefit skin not mask it. Tallow has been used for centuries and is
            making a comeback. Here is what it actually does.
          </p>
        </div>

        <Tiles items={WHY_TALLOW} />

        <div className="measure">
          <h2 className="rule mt-14 pt-12 display text-4xl leading-tight text-ink">
            Why Botanicals
          </h2>
          <p className="mt-6 text-base leading-relaxed text-ink-soft">
            Tallow is what it&apos;s built on. The rest of the jar is
            botanicals. Each one there for a reason, not to pad a label out
            or added to sound clinical but too small to make an impact.
            Four ingredients, all of them working.
          </p>
        </div>

        <Tiles items={WHY_BOTANICALS} />

        <div className="measure">
          <h2 className="rule mt-14 pt-12 display text-2xl text-ink">
            A Short List Is the Point
          </h2>
          <div className="mt-5 space-y-5 text-base leading-relaxed text-ink-soft">
            <p>
              We would rather get four ingredients in a proportion we can
              stand behind than stack a dozen actives at rates nobody
              publishes. Everything we use is set out on the{" "}
              <Link
                href="/ingredients"
                className="text-ink underline underline-offset-4"
              >
                ingredients page
              </Link>{" "}
              — what it is, what it does, and what is actually documented
              about it.
            </p>
          </div>

          <h2 className="rule mt-14 pt-12 display text-2xl text-ink">Why the Range Stays Small</h2>
          <div className="mt-5 space-y-5 text-base leading-relaxed text-ink-soft">
            <p>
              Three blends is the range, not a step on the way to twenty. Small
              batches mean nothing sits in a warehouse losing its scent, and every
              jar gets made properly. If we ever add to it, it will be because
              something is genuinely missing — not because we wanted something new
              to sell.
            </p>
          </div>

          <h2 className="rule mt-14 pt-12 display text-2xl text-ink">On Essential Oils</h2>
          <div className="mt-5 space-y-5 text-base leading-relaxed text-ink-soft">
            <p>
              Every oil in the blends is certified organic, chosen for how it
              smells and how it wears. Some carry long histories — frankincense and
              myrrh have been traded for four thousand years — and we will happily
              tell you about them. What we can't do is tell you a balm treats a
              medical condition. What we do is choose each oil deliberately, for
              how it behaves on skin as much as how it smells.
            </p>
            <p>
              We publish the fragrance allergens that occur naturally in each
              blend on the product page, before you buy. The citrus blend uses
              blossom and leaf rather than peel oils, so it will not make skin
              sun-sensitive. No regulator requires either of those here. It seemed
              like the obvious thing to do.
            </p>
            <p>
              The ingredients page also records where the category tends to
              overstate things, including where we would have liked to claim
              more and could not.
            </p>
          </div>

          {/* The brand itself, last before the call to action. The whole
              page above it argues for what is in the jar; this is the
              only part that says who made it, so it closes rather than
              opens — The Same Base, Every Jar keeps the top. */}
          <h2 className="rule mt-14 pt-12 display text-2xl text-ink">
            Started in a Kitchen
          </h2>
          <div className="mt-5 space-y-5 text-base leading-relaxed text-ink-soft">
            <p>
              Six started in a kitchen. One small batch, a short list of
              natural ingredients, and the belief they could do the work on
              their own. Everything we have made since has come from that.
              Nothing more.
            </p>
          </div>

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
