import type { Metadata } from "next";
import Link from "next/link";
import { WHY_TALLOW } from "@/data/products";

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
          <p className="text-xs uppercase tracking-[0.22em] text-ink-faint">
            Approach
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-ink">
            Why Tallow
          </h1>

          <p className="mt-6 text-base leading-relaxed text-ink-soft">
            Tallow fell out of fashion for a few decades and is coming back,
            mostly because people tried it. They were tired of cheap,
            mass-produced bases and chemically derived fragrance. They&apos;re
            choosing natural ingredients that benefit skin not mask it. Here is
            what it actually does.
          </p>
        </header>

        {/* Four square tiles rather than a bulleted list. One column on a
            phone, two on a tablet, four across from 1024px.

            The square itself starts at 1088px, not at 1024px, because that
            is where .wrap hits its 68rem cap and a tile settles at exactly
            250px wide. In the 64px band below it a tile is narrower, the
            longest title takes an extra line, and forcing a square there
            would push one tile past it and break the row. Without the
            ratio the grid stretches all four to the tallest instead, so
            the row stays aligned whatever the text does. */}
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_TALLOW.map((item, n) => (
            <li
              key={item.title}
              className="flex flex-col rounded-xl border border-line bg-paper-deep p-6 lg:p-5 min-[1088px]:aspect-square"
            >
              <span
                aria-hidden="true"
                className="font-serif text-sm tabular-nums text-accent"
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

        <div className="measure">
          <h2 className="rule mt-14 pt-12 font-serif text-2xl text-ink">
            The Same Base, Every Jar
          </h2>
          <div className="mt-5 space-y-5 text-base leading-relaxed text-ink-soft">
            <p>
              Every balm starts the same way: grass-fed tallow whipped with organic
              mango butter, organic jojoba and squalane. The mango butter gives it
              body, the jojoba keeps it from feeling heavy, the squalane takes the
              last of the weight out, and the whipping turns something firm into
              something you can lift with a fingertip.
            </p>
            <p>
              That is four ingredients before anything is added. The blend on top
              is the only thing that changes between jars, and each of the three
              comes again as a perfume roller in organic jojoba — so you can wear a
              scent lightly, or layer it over the balm and have it last.
            </p>
          </div>

          <h2 className="rule mt-14 pt-12 font-serif text-2xl text-ink">Why the Range Stays Small</h2>
          <div className="mt-5 space-y-5 text-base leading-relaxed text-ink-soft">
            <p>
              Three blends is the range, not a step on the way to twenty. Small
              batches mean nothing sits in a warehouse losing its scent, and every
              jar gets made properly. If we ever add to it, it will be because
              something is genuinely missing — not because we wanted something new
              to sell.
            </p>
          </div>

          <h2 className="rule mt-14 pt-12 font-serif text-2xl text-ink">On Essential Oils</h2>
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
              If you want the detail, every material we use is set out on the{" "}
              <Link
                href="/ingredients"
                className="text-ink underline underline-offset-4"
              >
                ingredients page
              </Link>{" "}
              — what it is, what it is made of, and what is actually documented
              about it, including where the category tends to overstate things.
            </p>
          </div>

          <Link
            href="/products"
            className="mt-12 inline-flex items-center rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-accent"
          >
            See the Range
          </Link>
        </div>
      </article>
    </div>
  );
}
