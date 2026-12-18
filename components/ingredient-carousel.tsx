"use client";

import { useRef } from "react";
import type { Ingredient } from "@/data/ingredients";

/**
 * The base and the blend as a row of cards you push sideways.
 *
 * A horizontally scrolling list rather than a slider: the native
 * scroller handles touch, trackpad, shift-wheel and keyboard on its
 * own, scroll-snap gives it the stop-per-card feel, and the two
 * buttons are a convenience for a mouse rather than the only way
 * through. Every card is in the document at once, so find-in-page and
 * a crawler see all of them.
 *
 * The copy is the short pair from data/ingredients.ts -- role and
 * blurb, the two lines the client wrote for their own preview of the
 * ingredients page. Deliberately NOT `summary`, which carries skin
 * claims the file's own header says not to put on a product page.
 */
export function IngredientCarousel({ items }: { items: Ingredient[] }) {
  const rail = useRef<HTMLDivElement>(null);

  function nudge(direction: 1 | -1) {
    const el = rail.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.getBoundingClientRect().width + 16 : 300;
    el.scrollBy({ left: step * direction, behavior: "smooth" });
  }

  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="label text-xs uppercase tracking-[0.22em] text-ink-soft">
            What&apos;s inside
          </p>
          <h2 className="mt-1.5 display text-2xl text-ink sm:text-3xl">
            The base and the blend.
          </h2>
        </div>

        {/* Hidden from touch-first widths, where the rail is pushed
            with a thumb and a pair of 46px circles is clutter. */}
        <div className="hidden shrink-0 gap-2 sm:flex">
          <RailButton onClick={() => nudge(-1)} label="Previous ingredient">
            <path d="m15 6-6 6 6 6" />
          </RailButton>
          <RailButton onClick={() => nudge(1)} label="Next ingredient">
            <path d="m9 6 6 6-6 6" />
          </RailButton>
        </div>
      </div>

      <div
        ref={rail}
        className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((it) => (
          <article
            key={it.slug}
            className="flex w-[min(78%,19rem)] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-line bg-paper-deep"
          >
            {it.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={it.image}
                alt=""
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            ) : (
              // No photograph yet: the monogram stands in, the same
              // one the ingredients page uses for this material.
              <div className="grid aspect-[4/3] w-full place-items-center bg-paper">
                <span className="display text-3xl text-ink-faint">
                  {it.monogram}
                </span>
              </div>
            )}

            <div className="flex flex-1 flex-col p-5">
              <p className="label text-[0.65rem] uppercase tracking-[0.18em] text-ink-faint">
                {it.kind === "base" ? "The base" : "The blend"}
              </p>
              <h3 className="mt-1.5 display text-lg leading-snug text-ink">
                {it.name}
              </h3>
              <p className="mt-0.5 text-sm italic text-ink-faint">
                {it.source}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {it.role} {it.blurb}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function RailButton({
  onClick,
  label,
  children,
}: {
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-full border border-ink text-ink transition-colors hover:bg-ink hover:text-paper"
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </button>
  );
}
