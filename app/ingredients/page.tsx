import type { Metadata } from "next";
import Link from "next/link";
import {
  INGREDIENTS,
  ingredientsByKind,
  type Ingredient,
} from "@/data/ingredients";

export const metadata: Metadata = {
  title: "Ingredients",
  description:
    "What each material in the range is, what it is made of, and what is documented about it — written about the ingredients themselves, not about the products.",
};

function Entry({ ingredient }: { ingredient: Ingredient }) {
  return (
    // Image above the text until lg. From sm to lg an entry is half the
    // page wide, and a 160px image beside the rest leaves the name and the
    // composition line fighting over about 180px.
    <div className="rule flex flex-col gap-5 pt-6 lg:flex-row lg:gap-6">
      {ingredient.image ? (
        // Decorative: the heading immediately beside it already names the
        // material, so alt text here would only repeat it to a screen reader.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={ingredient.image}
          alt=""
          className="h-44 w-full shrink-0 rounded-sm bg-paper-deep object-cover lg:h-36 lg:w-36"
        />
      ) : null}

      <div className="min-w-0 flex-1">
        <h3 className="display text-xl text-ink">{ingredient.name}</h3>
        <p className="mt-1 text-sm italic text-ink-faint">
          {ingredient.source}
        </p>

        {/* The summary leads, in full ink, and the composition follows
            in the softer grey. A reader who wants the short answer gets
            it in one line and can stop; the long answer is still right
            there under it. */}
        <p className="mt-3 text-base leading-relaxed text-ink">
          {ingredient.summary}
        </p>

        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          {ingredient.composition}
        </p>

        {/* The detail, folded away so the page can be scanned.
            A native <details> needs no JavaScript, keeps this a server
            component, and is keyboard- and screen-reader-operable as it
            comes — it announces its own expanded state, so the label does
            not change when it opens.

            The caveat sits INSIDE, with the bullets it qualifies. Left
            outside it would appear to qualify the composition line above,
            which is not what it is about. */}
        {ingredient.properties.length > 0 ? (
          <details className="group mt-4">
            <summary className="flex w-fit cursor-pointer list-none items-center gap-2 text-sm text-accent underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-3 w-3 shrink-0 transition-transform group-open:rotate-90"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 6 6 6-6 6" />
              </svg>
              More ({ingredient.properties.length})
            </summary>

            <ul className="mt-4 space-y-2">
              {ingredient.properties.map((line) => (
                <li key={line} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent"
                  />
                  <span className="text-base leading-relaxed text-ink-soft">
                    {line}
                  </span>
                </li>
              ))}
            </ul>

            {ingredient.caveat ? (
              <p className="mt-4 border-l-2 border-line pl-4 text-sm leading-relaxed text-ink-faint">
                {ingredient.caveat}
              </p>
            ) : null}
          </details>
        ) : ingredient.caveat ? (
          <p className="mt-4 border-l-2 border-line pl-4 text-sm leading-relaxed text-ink-faint">
            {ingredient.caveat}
          </p>
        ) : null}

        {ingredient.usedIn.length > 0 ? (
          <p className="mt-3 text-sm text-ink-faint">
            In: {ingredient.usedIn.join(", ")}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export default function IngredientsPage() {
  const base = ingredientsByKind("base");
  const oils = ingredientsByKind("oil");

  return (
    <div className="wrap py-16">
      {/* The article is full width so the two ingredient grids can use it.
          Every block of prose carries .measure itself, so the reading line
          stays where it was. */}
      <article>
        <div className="measure">
          <p className="label text-xs uppercase tracking-[0.22em] text-ink-faint">
            Reference
          </p>
          <h1 className="mt-4 display text-4xl leading-tight text-ink">
            What&apos;s In It?
          </h1>

          <p className="mt-6 text-base leading-relaxed text-ink-soft">
            Every material we use, what it is made of, and what is documented
            about it. Some of these have centuries of traditional use behind
            them; many have been studied in laboratories.
          </p>

          <h2 className="rule mt-12 pt-10 display text-2xl text-ink">
            The Base
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            In every whipped tallow balm. The rollers are jojoba alone.
          </p>
        </div>

        {/* Two across from md. Each entry carries its own rule, so a column
            reads as a list rather than as a run of loose cards. gap-x is
            wider than gap-y to keep the two columns apart: the rules would
            otherwise look like one continuous line across the page. */}
        <div className="mt-6 grid gap-x-12 gap-y-7 md:grid-cols-2">
          {base.map((i) => (
            <Entry key={i.slug} ingredient={i} />
          ))}
        </div>

        <div className="measure">
          <h2 className="rule mt-12 pt-10 display text-2xl text-ink">
            The Essential Oils
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            Every one certified organic. Listed in the order the blends appear.
          </p>
        </div>

        <div className="mt-6 grid gap-x-12 gap-y-7 md:grid-cols-2">
          {oils.map((i) => (
            <Entry key={i.slug} ingredient={i} />
          ))}
        </div>

        <div className="measure">
        <p className="rule mt-14 pt-12 text-sm leading-relaxed text-ink-faint">
          {INGREDIENTS.length} materials in total. The full list for any single
          product, with its naturally occurring fragrance allergens, is on that
          product&apos;s own page.
        </p>

        <Link
          href="/products"
          className="mt-10 inline-flex items-center rounded-full bg-ink px-7 py-3.5 label text-sm text-paper transition-colors hover:bg-accent"
        >
          See the Range
        </Link>

        {/* The one disclaimer on the page, and the last thing on it. It is
            what makes everything above a reference rather than a set of
            product claims. */}
        <p className="mt-14 rounded-lg bg-paper-deep p-5 text-sm leading-relaxed text-ink-soft">
          <span className="font-medium text-ink">
            This page describes ingredients, not products.
          </span>{" "}
          Everything above is about the raw material — what it is, how it has
          been used, what published work and traditional practice report about
          it. None of it is a claim about what a Six balm or roller will do for
          your skin. Our products are cosmetics: they moisturize, they soften,
          and they smell good. They are not intended to diagnose, treat, cure or
          prevent anything.
        </p>
        </div>
      </article>
    </div>
  );
}
