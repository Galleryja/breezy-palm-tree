import Link from "next/link";
import type { Metadata } from "next";

/**
 * Throwaway comparison page for the hero strapline.
 *
 * Four ways of setting the same three claims as a series, each shown
 * in the five-column well the strapline actually occupies, so the
 * line lengths are the real ones. Delete this route once one is
 * picked.
 */
export const metadata: Metadata = {
  title: "Strapline — options",
  robots: { index: false, follow: false },
};

const CLAIMS = [
  "Natural ingredients, chosen for what they do",
  "No fillers",
  "No synthetic bulk",
];

function Label({ n, name, note }: { n: string; name: string; note: string }) {
  return (
    <div className="wrap border-t border-line pb-6 pt-10">
      <p className="label text-xs uppercase tracking-[0.18em] text-accent">
        {n} — {name}
      </p>
      <p className="measure mt-1 text-sm leading-relaxed text-ink-faint">
        {note}
      </p>
    </div>
  );
}

function ArrowLink() {
  return (
    <Link
      href="/about"
      className="group mt-6 inline-flex items-center gap-2 text-sm text-ink-soft transition-colors hover:text-ink"
    >
      <span className="underline underline-offset-4">Why tallow?</span>
      <span
        aria-hidden="true"
        className="transition-transform duration-200 group-hover:translate-x-1"
      >
        &rarr;
      </span>
    </Link>
  );
}

/** The real hero frame: headline left in seven columns, slot right in five. */
function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="wrap pb-8 pt-2">
      <div className="grid gap-7 lg:grid-cols-12 lg:items-end lg:gap-12">
        <h2 className="text-[2.5rem] leading-[1.02] sm:text-5xl lg:col-span-7 lg:text-[3.5rem]">
          <span className="display text-ink">Elevated Skincare</span>
          <br className="hidden md:inline" />{" "}
          <span className="display-soft text-ink-faint">for the everyday.</span>
        </h2>
        <div className="lg:col-span-5 lg:pb-2">{children}</div>
      </div>
    </div>
  );
}

export default function PreviewPage() {
  return (
    <div className="pb-24">
      <div className="wrap pt-10">
        <h1 className="display text-2xl text-ink">Strapline — four options</h1>
        <p className="measure mt-2 text-sm leading-relaxed text-ink-soft">
          Same words throughout, split into the three claims they already
          contain. Option 0 is what is live now.
        </p>
      </div>

      {/* ---------------------------------------------------------------- */}
      <Label n="0" name="Live now" note="One 18px sentence. The three claims inside it are not distinguished." />
      <Frame>
        <p className="text-lg leading-relaxed text-ink-soft">
          Natural ingredients, chosen for what they do. No fillers, no
          synthetic bulk.
        </p>
        <ArrowLink />
      </Frame>

      {/* ---------------------------------------------------------------- */}
      <Label
        n="A"
        name="Ruled list"
        note="Each claim on its own row, separated by a hairline. Quiet, and it makes the three countable at a glance."
      />
      <Frame>
        <ul className="border-t border-line">
          {CLAIMS.map((c) => (
            <li
              key={c}
              className="border-b border-line py-3 text-base leading-snug text-ink-soft"
            >
              {c}
            </li>
          ))}
        </ul>
        <ArrowLink />
      </Frame>

      {/* ---------------------------------------------------------------- */}
      <Label
        n="B"
        name="Numbered"
        note="01 / 02 / 03 in the accent blue, echoing the numbered tiles already on the Approach page. The most deliberate-looking of the four."
      />
      <Frame>
        <ul className="space-y-3">
          {CLAIMS.map((c, i) => (
            <li key={c} className="flex gap-4">
              <span className="label mt-[0.2rem] text-xs tabular-nums text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-base leading-snug text-ink-soft">{c}</span>
            </li>
          ))}
        </ul>
        <ArrowLink />
      </Frame>

      {/* ---------------------------------------------------------------- */}
      <Label
        n="C"
        name="Dashed"
        note="A short rule in place of a bullet. Lighter than numbering, still clearly a list."
      />
      <Frame>
        <ul className="space-y-3">
          {CLAIMS.map((c) => (
            <li key={c} className="flex items-baseline gap-3">
              <span
                aria-hidden="true"
                className="mt-2 h-px w-4 shrink-0 self-start bg-ink-faint"
              />
              <span className="text-base leading-snug text-ink-soft">{c}</span>
            </li>
          ))}
        </ul>
        <ArrowLink />
      </Frame>

      {/* ---------------------------------------------------------------- */}
      <Label
        n="D"
        name="Small-caps row"
        note="The claims as a wrapping row of small-caps labels. Most compact, and it reads as a spec strip rather than a sentence."
      />
      <Frame>
        <p className="label text-xs uppercase leading-[2] tracking-[0.16em] text-ink-faint">
          Natural ingredients
          <span className="mx-2 text-line">/</span>
          Chosen for what they do
          <span className="mx-2 text-line">/</span>
          No fillers
          <span className="mx-2 text-line">/</span>
          No synthetic bulk
        </p>
        <ArrowLink />
      </Frame>
    </div>
  );
}
