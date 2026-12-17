"use client";

import { useState } from "react";
import { IngredientRow } from "@/components/ingredient-row";
import type { Ingredient } from "@/data/ingredients";

/**
 * The oils, with a filter by blend above them.
 *
 * The only interactive thing on the page, so it is the only part that
 * ships JavaScript. Rendering is still the server's: the rows arrive
 * from the page and every one of them is in the markup whatever the
 * filter says, hidden rather than removed, so find-in-page and a crawler
 * see the whole list.
 *
 * The buttons are real buttons with aria-pressed rather than tabs: there
 * is one panel, not several, and nothing here is a navigation.
 */
export function EssenceList({
  items,
  blends,
}: {
  items: Ingredient[];
  blends: string[];
}) {
  const [filter, setFilter] = useState<string>("All");
  const options = ["All", ...blends];

  return (
    <>
      <div
        role="group"
        aria-label="Filter by blend"
        className="mb-4 flex flex-wrap gap-2"
      >
        {options.map((option) => {
          const on = option === filter;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(option)}
              className={`min-h-10 rounded-full border border-ink px-4 label text-sm transition-colors ${
                on ? "bg-ink text-paper" : "text-ink hover:bg-paper-deep"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {items.map((item) => (
        <div
          key={item.slug}
          hidden={filter !== "All" && !item.usedIn.includes(filter)}
        >
          <IngredientRow item={item} />
        </div>
      ))}
    </>
  );
}
