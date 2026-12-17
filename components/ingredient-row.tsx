import type { Ingredient } from "@/data/ingredients";

/**
 * One ingredient, as a row that opens.
 *
 * A native <details> rather than state, the same choice the product
 * page's Panel makes: it needs no JavaScript, it is open to find-in-page,
 * and the keyboard behaviour is the browser's rather than mine.
 *
 * The monogram is two letters in a circle, not a photograph. The page
 * used to carry a picture of each raw material; at the size a row gives
 * it, a jar of pale butter and a jar of pale wax are the same picture,
 * and nine of them down the page read as a texture rather than as
 * information. The letters are unmistakable at any size and cost nothing
 * to load.
 *
 * The chip names the blend an oil belongs to. Base materials are in
 * everything, so they carry none.
 */
export function IngredientRow({ item }: { item: Ingredient }) {
  const blend = item.usedIn[0];

  return (
    <details className="group mb-2.5 overflow-hidden rounded-2xl bg-paper-deep">
      <summary className="grid cursor-pointer list-none grid-cols-[2.75rem_minmax(0,1fr)_auto] items-center gap-4 p-4 sm:grid-cols-[3.25rem_minmax(0,1fr)_auto] sm:px-5 [&::-webkit-details-marker]:hidden">
        <span
          aria-hidden="true"
          className="grid h-11 w-11 place-items-center rounded-full bg-paper label text-sm text-ink-soft sm:h-13 sm:w-13 sm:text-base"
        >
          {item.monogram}
        </span>

        <span>
          <span className="display text-[1.1rem] leading-snug text-ink sm:text-[1.2rem]">
            {item.name}
            {blend ? (
              <span className="ml-2 inline-block rounded-full bg-paper px-2.5 py-0.5 align-[2px] label text-[0.7rem] text-ink-soft">
                {blend}
              </span>
            ) : null}
          </span>
          <span className="mt-0.5 block text-sm italic text-ink-soft">
            {item.source}
          </span>
          <span className="mt-0.5 block label text-sm text-ink-soft">
            {item.role}
          </span>
        </span>

        {/* One glyph that turns, rather than two that swap: no second
            character to keep in step, and it animates for free. */}
        <span
          aria-hidden="true"
          className="w-7 text-center display text-xl text-ink-soft transition-transform duration-200 group-open:rotate-45"
        >
          +
        </span>
      </summary>

      <div className="max-w-[52rem] px-4 pb-5 sm:pl-[4.5rem] sm:pr-5">
        <p className="text-base leading-relaxed text-ink">{item.blurb}</p>
        <p className="mt-3 rounded-xl bg-paper p-3.5 text-sm leading-relaxed text-ink-soft">
          <span className="label text-ink">Worth knowing:</span>{" "}
          {item.worthKnowing}
        </p>
      </div>
    </details>
  );
}
