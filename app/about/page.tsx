import type { Metadata } from "next";
import Link from "next/link";
import { WHY_BOTANICALS, WHY_TALLOW } from "@/data/products";

export const metadata: Metadata = {
  title: "Approach",
  description:
    "What grass-fed tallow actually does for skin, what goes into every jar, and why the range stays small.",
};

/**
 * The approach page, rebuilt to the client's own preview of it.
 *
 * Five bands of the argument: the opening claim beside a photograph, Why
 * Tallow, Why Botanicals, the desert, and the close. The page used to open
 * on a full-bleed photograph with the type laid over it; the preview puts
 * the picture back beside the type as a card, so that is what this does.
 *
 * Colour comes from the site's own tokens rather than the hex values in the
 * preview, which are a shade lighter and bluer than ink and paper. Matching
 * those exactly would have left this page a half-step off every other one.
 */
export default function AboutPage() {
  return (
    <article>
      {/* The opening claim, and the jar beside it.

          4:5 from lg, where the column is narrow and tall, and 4:3 below
          it, where the picture runs the full width and a portrait card
          would push everything under it off the first screen. */}
      <section className="wrap grid items-center gap-8 pb-10 pt-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:pb-12 lg:pt-10">
        <div>
          <p className="label text-xs uppercase tracking-[0.22em] text-ink-soft">
            Our Approach
          </p>
          <h1 className="mt-3 display text-[2.25rem] leading-[1.05] text-ink sm:text-5xl lg:text-[3.4rem]">
            Fewer ingredients. Each one chosen for what it does.
          </h1>
          <p className="measure mt-4 text-lg leading-relaxed text-ink-soft">
            Most skincare leans on long lists of actives at amounts you never
            see. We go the other way: a few quality ingredients, in well-chosen
            amounts, made by hand in small batches in Cave Creek, Arizona.
            Nothing mass-produced, nothing added just to look good on a label.
            Natural, everyday skincare, made to work with your skin.
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/about/approach.jpg"
          alt="A jar of Six whipped tallow standing on wet black rock."
          className="aspect-[4/3] w-full rounded-3xl bg-paper-deep object-cover object-[50%_45%] lg:aspect-[5/4]"
        />
      </section>

      {/* Both "why" sections stand on one photograph, running the full
          width of the window: <main> carries no padding, so this
          container reaches the window edges on its own and the .wrap
          inside each Split puts the reading column back.

          One picture behind the pair rather than one each, at the
          client's direction, so the two read as a single stretch of
          the page.

          isolate keeps the -z-10 on the picture and the veil inside
          this container. The veil is measured on the painted glyphs
          rather than guessed: the point cards carry their own
          surface, but the headings and the two lead sentences sit
          straight on the water. */}
      <div className="relative isolate overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/about/ocean.jpg"
          alt=""
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_60%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-white/72"
        />

        {/* The tallow and botanicals sections share a shape: the heading holds
            its own column on the left and the four points sit two by two
            beside it, rather than running the full width under it. Below
            lg the heading stacks over the points, as it always did. */}
        <Split
          heading="Why Tallow?"
          lead="We choose ingredients that support your skin, not cover it up. Tallow has been used on skin for centuries, and for good reason."
          items={WHY_TALLOW}
          numbered
          rule={false}
        />

        {/* Same shape as the tallow section above: the name of the
            section carries the heading, and the client's sentence sits
            under it as the lead rather than standing in for a title. */}
        <Split
          heading="Why Botanicals?"
          lead="Plant-derived ingredients bring herbal power based on centuries of use and modern science."
          items={WHY_BOTANICALS}
        />
      </div>

      {/* The desert band: the one dark section on the page.

          Full-bleed, so it sits at the top level rather than inside a
          .wrap -- <main> carries no padding, a section here runs edge to
          edge, and the .wrap inside puts the reading column back. It is
          what the page's dark opening band used to be, moved down to
          where it carries an argument rather than just a heading. */}
      <section className="bg-ink py-12 lg:py-14">
        <div className="wrap grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="label text-xs uppercase tracking-[0.22em] text-paper/75">
              Made in the Desert
            </p>
            <h2 className="mt-3 display text-3xl leading-tight text-paper md:text-[2.6rem]">
              If it works here, it works anywhere.
            </h2>
            <p className="mt-4 max-w-[44ch] text-lg leading-relaxed text-paper/85">
              Six is made in Cave Creek, Arizona, where the air is dry, the sun
              is strong and skin feels it. Every batch is small. Gentle enough
              for every day, and made to be reached for.
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/about/desert.jpg"
            alt="A jar of Six whipped tallow half-buried in sand, beside a shell."
            className="aspect-[4/3] w-full rounded-2xl bg-paper-deep object-cover object-[45%_50%]"
          />
        </div>
      </section>

      {/* The close. Centred, where every other block on the page is set
          left: it is the one place the page stops arguing and asks for
          something, and the two links are the asking. */}
      <section className="wrap py-12 text-center lg:py-16">
        <p className="label text-xs uppercase tracking-[0.22em] text-ink-soft">
          A Short List Is the Point
        </p>
        <h2 className="mt-3 display text-3xl leading-tight text-ink sm:text-4xl lg:text-5xl">
          Your skin needs better, not more.
        </h2>
        <p className="mx-auto mt-3 max-w-[46ch] text-lg leading-relaxed text-ink-soft">
          Every ingredient we use earns its place, and you&apos;ll find the full
          list on every jar.
        </p>

        {/* The outline link first and the solid one second, so the eye
            ends on the one that goes to the range. */}
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/ingredients"
            className="inline-flex min-h-11 items-center rounded-full border border-ink px-6 py-3 label text-sm text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            See every ingredient
          </Link>
          <Link
            href="/products"
            className="inline-flex min-h-11 items-center rounded-full bg-ink px-7 py-3 label text-sm text-paper transition-colors hover:bg-accent"
          >
            Shop the range &rarr;
          </Link>
        </div>

        <p className="mt-8 display text-xl leading-snug text-ink">
          Try it once. You&apos;ll understand.
        </p>
      </section>
    </article>
  );
}

/**
 * One of the two argued sections: a heading column, and four cards beside it.
 *
 * The cards are two by two from sm rather than a four-across row, because
 * they no longer have the page's full width to sit in -- the heading keeps
 * two fifths of it from lg. Stretching to the tallest in the row is the grid
 * default, so each pair stays level without a fixed height.
 *
 * `numbered` is Why Tallow only. Its four points are a sequence worth
 * counting; the botanicals are four ingredients, where a number would imply
 * an order that is not there.
 */
function Split({
  label,
  heading,
  lead,
  items,
  numbered = false,
  rule = true,
}: {
  label?: string;
  heading: string;
  lead?: string;
  items: { title: string; body: string }[];
  numbered?: boolean;
  /** The line above the section. Off for the first one in a band. */
  rule?: boolean;
}) {
  return (
    <section className={`wrap py-10 lg:py-12 ${rule ? "rule" : ""}`}>
      <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
        <div>
          {label ? (
            <p className="label text-xs uppercase tracking-[0.22em] text-ink-soft">
              {label}
            </p>
          ) : null}
          {/* The section name is the small line and the sentence under
              it is the big one, which is the way round the client
              wants it: the name only has to be findable, the sentence
              is what there is to read. The h2 stays the name, because
              that is what the section is called in the outline. */}
          <h2
            /* Full ink, not the soft tone the rest of the page's small
               type uses: these two sit on a photograph and the soft
               tone measured 5.75:1 over the water, under the 7:1 the
               site holds to. */
            className={`label text-sm tracking-[0.06em] text-ink ${label ? "mt-3" : ""}`}
          >
            {heading}
          </h2>
          {lead ? (
            <p className="mt-3 display text-2xl leading-snug text-ink md:text-[2rem]">
              {lead}
            </p>
          ) : null}
        </div>

        <ul className="grid gap-3 sm:grid-cols-2">
          {items.map((item, n) => (
            <li
              key={item.title}
              className="flex flex-col rounded-2xl border border-line bg-paper/90 p-5"
            >
              {numbered ? (
                <span
                  aria-hidden="true"
                  className="label text-sm tabular-nums text-accent"
                >
                  {String(n + 1).padStart(2, "0")}
                </span>
              ) : null}
              <p
                className={`font-medium leading-snug text-ink ${
                  numbered ? "mt-3" : ""
                }`}
              >
                {item.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
