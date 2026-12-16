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

/**
 * The photographs are cut to organic shapes rather than to a rectangle
 * or to a plain circle. Four of them, cycled by position, so a row
 * never shows the same outline twice and the grid does not look
 * stamped. Each is a border-radius with its horizontal and vertical
 * radii given separately, which is what bends a circle off true.
 *
 * They are deliberately gentle: the widest and narrowest radius in any
 * one shape are about 24 points apart, enough to read as hand-cut and
 * not so much that a jar of balm comes out pear-shaped.
 */
const BLOBS = [
  "62% 38% 47% 53% / 54% 46% 54% 46%",
  "41% 59% 57% 43% / 48% 56% 44% 52%",
  "55% 45% 39% 61% / 43% 52% 48% 57%",
  "47% 53% 61% 39% / 57% 43% 55% 45%",
];

function Entry({ ingredient, index }: { ingredient: Ingredient; index: number }) {
  return (
    /* No rule between entries. Eleven hairlines running down the
       columns read as a specification sheet; the same entries with air
       between them read as a page somebody laid out. The grids below
       carry the spacing instead.

       The photograph on top, cut to a blob, and everything written
       under it. The name and summary used to sit on the picture; off
       it they are on paper at the page's own body colour, which is one
       less thing to measure and lets the whole photograph show. */
    <div className="group flex flex-col">
      {ingredient.image ? (
        /* The wrapper carries the shape and clips to it, so the
           photograph grows inside an outline that does not move.
           motion-safe only: a reader who has asked for less motion
           gets the still image. */
        <div
          className="overflow-hidden bg-paper-deep"
          style={{ borderRadius: BLOBS[index % BLOBS.length] }}
        >
          {/* Decorative: the heading below already names the material,
              so alt text here would only repeat it to a screen
              reader. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ingredient.image}
            alt=""
            className="aspect-square w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04]"
          />
        </div>
      ) : null}

      {/* The description. Positioning context for the disclosure in its
          top-right corner, which is why this is relative. */}
      <div className="relative mt-5 min-w-0">
        {/* Reserves the corner. Padding would not do: the control is
            44px tall and overhangs the heading into the first line or
            two of the summary, and there is no way to pad only the
            lines that need it. A float is exactly the tool — the text
            wraps around this box and goes back to full width below
            it. The control itself is a <summary>, which has to stay
            inside its own <details> at the foot of the block, so it
            is positioned over this rather than being it. */}
        <div aria-hidden="true" className="float-right ml-3 h-11 w-11" />

        <h3 className="display text-lg text-ink">{ingredient.name}</h3>

        <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
          {ingredient.summary}
        </p>

        {/* The blends, as chips, and in the closed entry rather than as
            the last line of the longest hidden block. Which of the
            blends a given oil is in is the one piece of detail a
            shopper is actually here for, and "In: Floral, Suede" set
            as a sentence was the most buried thing on the page.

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

            Only the <summary> is pulled into the corner, not the
            <details> itself, so the body still opens in the flow at the
            bottom of the entry where it belongs. The element is last in
            source order for the same reason.

            A named group, group/d, because the entry itself is already
            a group for the photograph's hover. The plus turns 45
            degrees into a cross when it opens. It has no visible label
            any more, so the name it reads out has to come from
            somewhere: the sr-only span says which ingredient, which
            also stops nine controls on the page all announcing
            "More". */}
        <details className="group/d">
          <summary className="absolute right-0 top-0 flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-ink-faint/50 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent group-open/d:border-ink-faint/50 [&::-webkit-details-marker]:hidden">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-open/d:rotate-45"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            <span className="sr-only">
              More about {ingredient.name}
            </span>
          </summary>

          <p className="mt-5 text-sm italic text-ink-faint">
            {ingredient.source}
          </p>

          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            {ingredient.composition}
          </p>

          {/* The properties were four bulleted paragraphs apiece, which
              over nine entries is thirty-odd hard square markers down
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
          <h2 className="rule mt-12 pt-10 display text-4xl leading-tight text-ink">
            The High-Performance Lipids
          </h2>
          {/* A moisturization claim, which is what a cosmetic is allowed
              to say and what the disclaimer at the foot of the page
              already states. "Help support" rather than "repair" or
              "restore", which would be claims about what the skin does
              rather than about what the material is.

              Biomimetic is the trade term for a material built like
              one the skin makes for itself. It is squarely true of two
              of these — squalane is the stable form of the squalene in
              sebum, and jojoba is a wax ester as sebum's own waxes are
              — and loosest on the mango butter. It is not a regulated
              claim, and it says no more than the "skin-like" it
              replaced. */}
          <p className="mt-3 text-lg font-bold leading-relaxed text-ink">
            Biomimetic lipids that help support, protect and lock in
            moisture.
          </p>
        </div>

        {/* Two across from md. The entries no longer carry rules, so the
            gaps are the only thing separating them: gap-y is generous
            enough that an entry and the one under it do not run
            together, and items-start keeps a row from stretching its
            shorter entry to match an expanded neighbour. */}
        <div className="mt-8 grid items-start gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-6">
          {base.map((i, n) => (
            <Entry key={i.slug} ingredient={i} index={n} />
          ))}
        </div>

        <div className="measure">
          <h2 className="rule mt-12 pt-10 display text-4xl leading-tight text-ink">
            The Botanical Essences
          </h2>
          {/* Essences rather than oils, for the same reason the
              heading is not "The Essential Oils": two of the five are
              not oils. Jasmine is an absolute and vanilla is a CO2
              extract. Essences covers all five exactly.

              "Never synthetic" is a real claim and it holds: every
              material in this group is certified organic, which the
              names themselves say. */}
          <p className="mt-3 text-lg font-bold leading-relaxed text-ink">
            Pure plant essences picked for their character and natural
            properties. Blended, never loud, and never synthetic.
          </p>
        </div>

        <div className="mt-8 grid items-start gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-6">
          {oils.map((i, n) => (
            <Entry key={i.slug} ingredient={i} index={n} />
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
