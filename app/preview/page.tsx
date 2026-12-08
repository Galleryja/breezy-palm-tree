import type { Metadata } from "next";

/**
 * Throwaway comparison page for the homepage section descriptions.
 *
 * Three treatments of the copy under "The Balms" and "The Rollers",
 * rendered at real size on the real tokens. The headings are left
 * exactly as they are live, since only the description is in question.
 * Delete this route once one is picked.
 */
export const metadata: Metadata = {
  title: "Section descriptions — options",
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

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="display text-3xl leading-tight text-ink md:text-4xl">
      {children}
    </h2>
  );
}

/** Small-caps fact row, middot separated. */
function Specs({ items }: { items: string[] }) {
  return (
    <p className="label mt-4 text-xs uppercase tracking-[0.16em] text-ink-faint">
      {items.join("  ·  ")}
    </p>
  );
}

export default function PreviewPage() {
  return (
    <div className="pb-24">
      <div className="wrap pt-10">
        <h1 className="display text-2xl text-ink">
          Section descriptions — three options
        </h1>
        <p className="measure mt-2 text-sm leading-relaxed text-ink-soft">
          Headings unchanged. Option 0 is what is live now.
        </p>
      </div>

      {/* ---------------------------------------------------------------- */}
      <Label
        n="0"
        name="Live now"
        note="One grey paragraph. The balms line says the product 'works naturally with your skin', which asserts nothing a reader can picture."
      />
      <div className="wrap pb-8 pt-2">
        <Heading>The Balms</Heading>
        <p className="measure mt-4 text-base leading-relaxed text-ink-soft">
          Whipped tallow moisturizer works naturally with your skin to help
          lock in moisture, leave it soft, and visibly supple.
        </p>
        <div className="mt-10" />
        <Heading>The Rollers</Heading>
        <p className="measure mt-4 text-base leading-relaxed text-ink-soft">
          The same three blends in organic jojoba, to carry. They wear longest
          layered over their matching balm.
        </p>
      </div>

      {/* ---------------------------------------------------------------- */}
      <Label
        n="A"
        name="Tighter copy"
        note="Same shape, better words. Mechanism first, then the result. Nothing changes structurally, so it is the smallest possible edit."
      />
      <div className="wrap pb-8 pt-2">
        <Heading>The Balms</Heading>
        <p className="measure mt-4 text-base leading-relaxed text-ink-soft">
          Melts on contact and absorbs rather than sitting on top, sealing
          moisture in and leaving skin soft and visibly smoother.
        </p>
        <div className="mt-10" />
        <Heading>The Rollers</Heading>
        <p className="measure mt-4 text-base leading-relaxed text-ink-soft">
          The same three blends in organic jojoba. No alcohol, no synthetic
          fragrance. Wears longest layered over its matching balm.
        </p>
      </div>

      {/* ---------------------------------------------------------------- */}
      <Label
        n="B"
        name="Lead line and specs"
        note="One short sentence, then the facts as a small-caps row. The current shop pattern — it lets someone scan the section without reading a sentence."
      />
      <div className="wrap pb-8 pt-2">
        <Heading>The Balms</Heading>
        <p className="measure mt-4 text-base leading-relaxed text-ink-soft">
          Melts on contact, absorbs rather than sitting on top, and seals
          moisture in.
        </p>
        <Specs
          items={["Four-ingredient base", "Grass-fed tallow", ".88 oz (25 g)"]}
        />
        <div className="mt-10" />
        <Heading>The Rollers</Heading>
        <p className="measure mt-4 text-base leading-relaxed text-ink-soft">
          Essential oils in organic jojoba, nothing else. It sits close to the
          skin rather than filling a room.
        </p>
        <Specs items={["No alcohol", "No synthetic fragrance", "10 ml"]} />
      </div>

      {/* ---------------------------------------------------------------- */}
      <Label
        n="C"
        name="Confident lead, quiet detail"
        note="The claim at 18px in full ink, the supporting detail dropped to a smaller, softer second line. Gives the description its own hierarchy."
      />
      <div className="wrap pb-8 pt-2">
        <Heading>The Balms</Heading>
        <p className="measure mt-4 text-lg leading-relaxed text-ink">
          Melts on contact and absorbs rather than sitting on top.
        </p>
        <p className="measure mt-2 text-sm leading-relaxed text-ink-faint">
          A four-ingredient base of grass-fed tallow, mango butter, jojoba and
          squalane. It seals moisture in and leaves skin soft and visibly
          smoother.
        </p>
        <div className="mt-10" />
        <Heading>The Rollers</Heading>
        <p className="measure mt-4 text-lg leading-relaxed text-ink">
          Essential oils in organic jojoba. No alcohol, no synthetic fragrance.
        </p>
        <p className="measure mt-2 text-sm leading-relaxed text-ink-faint">
          It sits close to the skin rather than filling a room, and wears
          longest layered over its matching balm.
        </p>
      </div>
    </div>
  );
}
