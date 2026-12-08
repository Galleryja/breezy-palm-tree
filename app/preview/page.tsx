import Link from "next/link";
import type { Metadata } from "next";

/**
 * Throwaway comparison page for the homepage intro block.
 *
 * Four treatments of the same copy, rendered at real size on the real
 * tokens so the choice is made on the thing itself rather than on a
 * description of it. Delete this route once one is picked.
 */
export const metadata: Metadata = {
  title: "Intro block — options",
  robots: { index: false, follow: false },
};

function Label({ n, name, note }: { n: number; name: string; note: string }) {
  return (
    <div className="wrap border-t border-line pb-6 pt-10">
      <p className="label text-xs uppercase tracking-[0.18em] text-accent">
        Option {n} — {name}
      </p>
      <p className="measure mt-1 text-sm leading-relaxed text-ink-faint">
        {note}
      </p>
    </div>
  );
}

/* The arrow nudges on hover. Transform only, so it costs no layout. */
function ArrowLink({ children }: { children: React.ReactNode }) {
  return (
    <Link
      href="/about"
      className="group inline-flex items-center gap-2 text-sm text-ink-soft transition-colors hover:text-ink"
    >
      <span className="underline underline-offset-4">{children}</span>
      <span
        aria-hidden="true"
        className="transition-transform duration-200 group-hover:translate-x-1"
      >
        &rarr;
      </span>
    </Link>
  );
}

function PillLink({ children }: { children: React.ReactNode }) {
  return (
    <Link
      href="/about"
      className="label inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-sm text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
    >
      {children}
      <span aria-hidden="true">&rarr;</span>
    </Link>
  );
}

export default function PreviewPage() {
  return (
    <div className="pb-24">
      <div className="wrap pt-10">
        <h1 className="display text-2xl text-ink">Intro block — four options</h1>
        <p className="measure mt-2 text-sm leading-relaxed text-ink-soft">
          Same words every time. Option 0 is what is live now, for reference.
        </p>
      </div>

      {/* ---------------------------------------------------------------- */}
      <Label n={0} name="Live now" note="Flat headline, hard line break, plain underlined link." />
      <div className="wrap pb-6 pt-2">
        <h2 className="display text-3xl leading-[1.15] text-ink md:text-5xl">
          Elevated Skincare for the everyday.
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft md:mt-6">
          Natural ingredients, chosen for what they do.
          <br />
          No fillers. No synthetic bulk.
        </p>
        <Link
          href="/about"
          className="mt-6 inline-block text-sm text-ink-soft underline underline-offset-4"
        >
          Why tallow?
        </Link>
      </div>

      {/* ---------------------------------------------------------------- */}
      <Label
        n={1}
        name="Scale"
        note="One move: make the headline much bigger and pull the leading in. The type carries the page instead of sitting on it. Strapline drops a step and lightens; the link gains an arrow that nudges on hover."
      />
      <div className="wrap pb-6 pt-2">
        <h2 className="display text-[2.75rem] leading-[0.98] text-ink sm:text-6xl md:text-7xl">
          Elevated Skincare
          <br />
          for the everyday.
        </h2>
        <p className="measure mt-7 text-base leading-relaxed text-ink-soft md:mt-8">
          Natural ingredients, chosen for what they do. No fillers, no
          synthetic bulk.
        </p>
        <div className="mt-7">
          <ArrowLink>Why tallow?</ArrowLink>
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      <Label
        n={2}
        name="Two weights"
        note="The headline carries its own hierarchy: the claim at 800, the qualifier at 500 in a softer ink. Gives the line a shape rather than one flat mass. Link becomes an outlined pill."
      />
      <div className="wrap pb-6 pt-2">
        <h2 className="text-4xl leading-[1.05] md:text-6xl">
          <span className="display text-ink">Elevated Skincare</span>{" "}
          <span className="display-soft text-ink-faint">for the everyday.</span>
        </h2>
        <p className="measure mt-6 text-base leading-relaxed text-ink-soft md:mt-7">
          Natural ingredients, chosen for what they do. No fillers, no
          synthetic bulk.
        </p>
        <div className="mt-7">
          <PillLink>Why tallow?</PillLink>
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      <Label
        n={3}
        name="Asymmetric"
        note="Headline left, supporting copy and link right, on a 7/5 split. Editorial magazine layout — currently the most common 'considered' look. Stacks on a phone, where it reads as option 1."
      />
      <div className="wrap pb-6 pt-2">
        <div className="grid items-end gap-8 md:grid-cols-12 md:gap-12">
          <h2 className="display text-4xl leading-[1.02] text-ink md:col-span-7 md:text-[3.5rem]">
            Elevated Skincare for the everyday.
          </h2>
          <div className="md:col-span-5 md:pb-2">
            <p className="text-base leading-relaxed text-ink-soft">
              Natural ingredients, chosen for what they do. No fillers, no
              synthetic bulk.
            </p>
            <div className="mt-5">
              <ArrowLink>Why tallow?</ArrowLink>
            </div>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      <Label
        n={4}
        name="Overlap"
        note="The text block rides up over the bottom of the photo on a rounded card. Ties the hero and the words into one object instead of two stacked bands. Shown with its own photo above so the overlap is visible."
      />
      <div className="pb-6 pt-2">
        <div className="relative h-[34vh] min-h-[240px] w-full overflow-hidden bg-ink md:h-[46vh]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="absolute inset-0 h-full w-full object-cover object-[50%_15%]"
            src="/hero.jpg"
            alt=""
          />
          <div className="absolute inset-0 bg-black/25" aria-hidden="true" />
        </div>
        <div className="wrap">
          <div className="relative z-10 -mt-12 rounded-t-3xl bg-paper px-6 pt-10 md:-mt-20 md:px-12 md:pt-14">
            <h2 className="display text-4xl leading-[1.05] text-ink md:text-6xl">
              Elevated Skincare
              <br />
              for the everyday.
            </h2>
            <p className="measure mt-6 text-base leading-relaxed text-ink-soft">
              Natural ingredients, chosen for what they do. No fillers, no
              synthetic bulk.
            </p>
            <div className="mt-7">
              <ArrowLink>Why tallow?</ArrowLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
