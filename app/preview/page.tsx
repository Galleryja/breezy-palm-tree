import type { Metadata } from "next";

/**
 * Throwaway comparison page for The Balms description.
 *
 * Three typographic treatments of the same sentence, in the same place
 * and the same measure it occupies now. No list, no layout change —
 * only how the line is set. Delete this route once one is picked.
 */
export const metadata: Metadata = {
  title: "Balms description — options",
  robots: { index: false, follow: false },
};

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

function Heading() {
  return (
    <h2 className="display text-3xl leading-tight text-ink md:text-4xl">
      The Balms
    </h2>
  );
}

export default function PreviewPage() {
  return (
    <div className="pb-24">
      <div className="wrap pt-10">
        <h1 className="display text-2xl text-ink">
          The Balms description — three options
        </h1>
        <p className="measure mt-2 text-sm leading-relaxed text-ink-soft">
          Identical words throughout. Heading and position unchanged. Option 0
          is what is live now.
        </p>
      </div>

      {/* ---------------------------------------------------------------- */}
      <Label
        n="0"
        name="Live now"
        note="16px, one grey weight throughout. Nothing in the line is emphasised over anything else."
      />
      <div className="wrap pb-8 pt-2">
        <Heading />
        <p className="measure mt-3 text-base leading-relaxed text-ink-soft">
          Whipped tallow moisturizer works naturally with your skin to help
          lock in moisture, leave it soft, and visibly supple.
        </p>
      </div>

      {/* ---------------------------------------------------------------- */}
      <Label
        n="A"
        name="Product name in full ink"
        note="The thing being sold steps forward out of the grey; the explanation stays quiet behind it. Same move as the two weights in the hero headline."
      />
      <div className="wrap pb-8 pt-2">
        <Heading />
        <p className="measure mt-3 text-base leading-relaxed text-ink-soft">
          <span className="display-soft text-ink">
            Whipped tallow moisturizer
          </span>{" "}
          works naturally with your skin to help lock in moisture, leave it
          soft, and visibly supple.
        </p>
      </div>

      {/* ---------------------------------------------------------------- */}
      <Label
        n="B"
        name="Outcomes in full ink"
        note="The three things it does are picked out of the sentence, so the benefits can be read without reading the whole line. The words and their order do not change."
      />
      <div className="wrap pb-8 pt-2">
        <Heading />
        <p className="measure mt-3 text-base leading-relaxed text-ink-soft">
          Whipped tallow moisturizer works naturally with your skin to help{" "}
          <span className="text-ink">lock in moisture</span>, leave it{" "}
          <span className="text-ink">soft</span>, and{" "}
          <span className="text-ink">visibly supple</span>.
        </p>
      </div>

      {/* ---------------------------------------------------------------- */}
      <Label
        n="C"
        name="Larger, on a tighter measure"
        note="20px on a narrower column, so it sets as a short block of three even lines rather than two long ones. Scale alone, no colour change."
      />
      <div className="wrap pb-8 pt-2">
        <Heading />
        <p className="mt-4 max-w-[30rem] text-xl leading-relaxed text-ink-soft">
          Whipped tallow moisturizer works naturally with your skin to help
          lock in moisture, leave it soft, and visibly supple.
        </p>
      </div>
    </div>
  );
}
