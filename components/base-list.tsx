"use client";

import { useEffect, useState } from "react";

/**
 * The four names of the base, one lit at a time.
 *
 * The homepage never listed them before: the cards above say "grass-fed
 * tallow, organic botanicals" and leave it there, and the actual four
 * only appear on the Approach and ingredients pages. So this band is the
 * one place on the front page that names them.
 *
 * Why a rotation rather than four static lines: with one line in ink and
 * three in the faint grey, a still version reads as though the first one
 * matters more than the others, which is the opposite of the point. The
 * highlight moving through the list says they are a set.
 */
const BASE = [
  "Grass-fed tallow",
  "Organic mango butter",
  "Organic jojoba",
  "Squalane",
];

const INTERVAL = 2200;

export function BaseList() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    // Someone who has asked their system for less motion gets the list
    // with the first line lit and no cycling. The lines are all legible
    // either way: the grey is a de-emphasis, not a hiding.
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    const id = window.setInterval(
      () => setActive((n) => (n + 1) % BASE.length),
      INTERVAL,
    );
    return () => window.clearInterval(id);
  }, []);

  return (
    <ul className="mt-8 space-y-1">
      {BASE.map((name, n) => (
        <li
          key={name}
          className={`display-soft text-2xl leading-snug transition-colors duration-500 md:text-3xl ${
            n === active ? "text-ink" : "text-ink-faint"
          }`}
        >
          {name}
        </li>
      ))}
    </ul>
  );
}
