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
                tab the reader just clicked; the label is uppercased in
                CSS, so "Six" here renders as SIX. */}
            <p className="label text-xs uppercase tracking-[0.22em] text-ink-faint">
              Six
            </p>
            {/* The argument for choosing less leads the page, and Why
                Tallow follows as the first of the two tile sections. The
                alternative was keeping Why Tallow as the h1 and putting
                an h2 above it, which reads wrong to a screen reader. */}
            <h1 className="mt-4 display text-4xl leading-tight text-ink">
              What We Do
            </h1>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink-soft">
              <p>
                We would rather get a few ingredients in proportions we can
                stand behind &mdash; and see the benefit of &mdash; than
                stack a dozen actives at rates nobody publishes.
              </p>
              <p>Small batches, so every jar gets made properly.</p>
              {/* Full ink, where the two paragraphs above are the softer
                  grey. Two short declaratives after the argument and the
                  line about batches are a close, not a third round of
                  reasoning, and in the same grey they read as a fragment
                  someone forgot to finish. The weight marks them as the
                  last word.

                  The first of the two is set in Permanent Marker, the
                  felt-tip hand of the hero strapline and Why Tallow's
                  key phrase; the second stays in Inter.

                  The marker runs a step above the paragraph, in em so
                  it tracks whatever size the paragraph takes at any
                  width. Permanent Marker ships in one weight, so size
                  and colour are the only levers it has. */}
              <p className="text-ink">
                <span className="font-marker text-[1.15em]">
                  Healthy and 100% natural.
                </span>{" "}
                Skincare made for the everyday.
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

        {/* Set at the h1's size, not the 2xl the prose headings below use.
            Why Tallow and Why Botanicals are the page's two tile sections
            and read as a pair; the headings after them are subsections of
            the argument, so they stay smaller. */}
        <div className="measure">
          <h2 className="rule mt-14 pt-12 display text-4xl leading-tight text-ink">
            Why Tallow
          </h2>
          {/* The one phrase that says what the brand stands for is set in
              Permanent Marker, the felt-tip hand of the hero strapline and
              the footer, at the paragraph's own size. The rest of the
              paragraph stays in Inter, so the hand picks out the phrase
              rather than taking over the block. */}
          <p className="mt-6 text-base leading-relaxed text-ink-soft">
            People are tired of cheap, mass-produced bases and chemically
            derived fragrance. They&apos;re choosing natural{" "}
            <span className="font-marker">
              ingredients that benefit skin not mask it
            </span>
            . Tallow has been used for centuries and is making a comeback.
            Here is what it actually does.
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
          {/* The first sentence of this paragraph used to be "We would
              rather get four ingredients in a proportion we can stand
              behind than stack a dozen actives at rates nobody
              publishes." That argument is now the page's opening
              paragraph, almost word for word, so it is gone from here
              and only the pointer to the full list is left.

              The heading still earns its place over that pointer: the
              list is short enough that the whole of it can be published,
              which is what the link goes to. */}
          <div className="mt-5 space-y-5 text-base leading-relaxed text-ink-soft">
            <p>
              Everything we use is set out on the{" "}
              <Link
                href="/ingredients"
                className="text-ink underline underline-offset-4"
              >
                ingredients page
              </Link>{" "}
              — what it is and what it does.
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
