import type { Metadata } from "next";
import Link from "next/link";
import {
  LISTED_INGREDIENTS,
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
    /* No rule between entries any more. Eleven hairlines running down
       two columns read as a specification sheet; the same eleven
       entries with air between them read as a page somebody laid out.
       The grids below carry the spacing instead.

       The name and the one-line summary sit on the photograph rather
       than beside it. That means the entry is one object instead of
       two, and it reads the same at every width: there is no longer a
       half-page column at sm where a 144px image beside the text left
       the name and the summary fighting over about 180px. */
    <div className="group flex flex-col">
      {ingredient.image ? (
        /* The wrapper clips the scale, so the photograph grows inside a
           frame that does not move. motion-safe only: a reader who has
           asked for less motion gets the still image. It is also the
           positioning context for the panel below. */
        <div className="relative overflow-hidden rounded-2xl bg-paper-deep">
          {/* Decorative: the heading on top of it already names the
              material, so alt text here would only repeat it to a
              screen reader. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ingredient.image}
            alt=""
            className="aspect-[4/3] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04] xl:aspect-square"
          />

          {/* Near-solid rather than glass. A photograph of resin or of
              a cut mango is high-contrast and busy in a way the water
              on Talk with Six is not, and type at 70 or 80 per cent
              over it fails AA against the lightest patch somewhere in
              eleven different images. At 94 per cent the panel reads
              as a surface the photograph happens to sit behind, and
              enough of the image shows through to keep it from looking
              pasted on. 60 was measured, not guessed, against the
              darkest thing that lands under any plate, which is a
              vanilla pod. The
              blur is what makes that work — it stops a hard edge in
              the photograph reading as a line through the text. White
              rather than paper, because paper is the page behind the
              card and the two would merge.

              A sibling of the image, not a child, so the hover scale
              moves the photograph underneath it and leaves the type
              where it is. */}
          <div className="absolute inset-x-3 bottom-3 rounded-xl bg-white/60 px-5 py-4 shadow-lg shadow-ink/5 backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:px-6 sm:py-5 xl:px-4 xl:py-3.5">
            <h3 className="display text-xl text-ink xl:text-base">
              {ingredient.name}
            </h3>

            {/* ink, not ink-soft. At 60 the plate is see-through
                enough that the photograph sets the floor, and over the
                darkest one — the vanilla pods — ink-soft measures 3.68
                and fails AA. ink measures 7.23 over the same pixel.
                The name still reads as the name: it is Manrope 800 at
                20px against Inter regular at 16. */}
            <p className="mt-1.5 text-base leading-relaxed text-ink xl:mt-1 xl:text-sm">
              {ingredient.summary}
            </p>
          </div>
        </div>
      ) : (
        /* No photograph: the same two lines, with nothing to sit on. */
        <div>
          <h3 className="display text-xl text-ink">{ingredient.name}</h3>

          <p className="mt-1.5 text-base leading-relaxed text-ink-soft">
            {ingredient.summary}
          </p>
        </div>
      )}

      <div className="min-w-0 flex-1">
        {/* The blends, as chips, and in the closed entry rather than as
            the last line of the longest hidden block. Which of the
            three a given oil is in is the one piece of detail a shopper
            is actually here for, and "In: Floral, Suede" set as a
            sentence was the most buried thing on the page.

            The four base materials carry an empty usedIn — they are in
            every balm — so only the oils show a row. */}
        {ingredient.usedIn.length > 0 ? (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {ingredient.usedIn.map((blend) => (
              <li
                key={blend}
                className="rounded-full bg-accent-soft px-2.5 py-1 label text-[0.7rem] text-accent"
              >
                {blend}
              </li>
            ))}
          </ul>
        ) : null}

        {/* A native <details> needs no JavaScript, keeps this a server
            component, and is keyboard- and screen-reader-operable as it
            comes. Find-in-page reaches inside it too, which matters now
            that the botanical names live here.

            Styled as a pill rather than a blue text link: the page has
            one real link in it (See the Range) and eleven of these, and
            when they all looked like links the actual link stopped
            reading as one.

            A named group, group/d, because the entry itself is already
            a group for the photograph's hover. The plus turns 45
            degrees into a cross, and the word under it swaps, so the
            control says what it will do next either way round. */}
        <details className="group/d mt-4">
          <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-full border border-line px-3 py-1.5 label text-[0.7rem] text-ink-soft transition-colors hover:border-ink-faint/50 hover:text-ink [&::-webkit-details-marker]:hidden">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-3 w-3 shrink-0 transition-transform duration-200 group-open/d:rotate-45"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            <span className="group-open/d:hidden">More</span>
            <span className="hidden group-open/d:inline">Less</span>
          </summary>

          <p className="mt-4 text-sm italic text-ink-faint">
            {ingredient.source}
          </p>

          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            {ingredient.composition}
          </p>

          {/* The properties were four bulleted paragraphs apiece, which
              over eleven entries is forty-odd hard square markers down
              the page — the look of a datasheet. They are full
              sentences, not list items, so they are set as paragraphs
              and one hairline groups them, instead of a marker
              repeating beside each. */}
          {ingredient.properties.length > 0 ? (
            <div className="mt-4 space-y-3 border-l border-line pl-5">
              {ingredient.properties.map((line) => (
                <p key={line} className="text-sm leading-relaxed text-ink-soft">
                  {line}
                </p>
              ))}
            </div>
          ) : null}

          {/* The caveat follows the properties it qualifies. Above them
              it would appear to qualify the composition line, which is
              not what it is about. It took the hairline the properties
              now use, so it moves to a tinted block, which also stops
              the two reading as one continuous aside. */}
          {ingredient.caveat ? (
            <div className="mt-5 rounded-xl bg-paper-deep p-4">
              <p className="label text-[0.7rem] text-ink-faint">Worth knowing</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                {ingredient.caveat}
              </p>
            </div>
          ) : null}
        </details>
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

          {/* The first sentence is set in Permanent Marker, the felt-tip
              hand of the hero strapline, the About page's key phrases and
              the footer, at the paragraph's own size. It is the sentence
              that says what the page is for; the two after it are the
              detail, and they stay in Inter so the hand picks out the
              opening rather than taking the block. */}
          <p className="mt-6 text-base leading-relaxed text-ink-soft">
            <span className="font-marker text-ink">
              Every ingredient we use: what it is and what it does.
            </span>{" "}
            Some have been used for centuries. Many have been studied in
            the lab.
          </p>

          {/* Lipids, not actives: "active" is a term of art for an
              ingredient with a demonstrated effect at a stated
              concentration, and these four are emollients and
              occlusives. Lipid is accurate for every one of them —
              tallow and mango butter are triglycerides, jojoba is a
              liquid wax ester and squalane is a hydrocarbon — which is
              why this says lipids rather than complex: they are four
              separate ingredients listed one by one, not a formulated
              blend sold under a name. */}
          <h2 className="rule mt-12 pt-10 display text-2xl text-ink">
            The High-Performance Lipids
          </h2>
        </div>

        {/* Two across from md. The entries no longer carry rules, so the
            gaps are the only thing separating them: gap-y is generous
            enough that an entry and the one under it do not run
            together, and items-start keeps a row from stretching its
            shorter entry to match an expanded neighbour. */}
        <div className="mt-8 grid items-start gap-x-12 gap-y-12 md:grid-cols-2 xl:grid-cols-4 xl:gap-x-6 xl:gap-y-10">
          {base.map((i) => (
            <Entry key={i.slug} ingredient={i} />
          ))}
        </div>

        <div className="measure">
          <h2 className="rule mt-12 pt-10 display text-2xl text-ink">
            The Botanical Essences
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            Every one certified organic.
          </p>
        </div>

        <div className="mt-8 grid items-start gap-x-12 gap-y-12 md:grid-cols-2 xl:grid-cols-4 xl:gap-x-6 xl:gap-y-10">
          {oils.map((i) => (
            <Entry key={i.slug} ingredient={i} />
          ))}
        </div>

        <div className="measure">
        <p className="rule mt-14 pt-12 text-sm leading-relaxed text-ink-faint">
          {LISTED_INGREDIENTS.length} materials in total. The full list for any single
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
