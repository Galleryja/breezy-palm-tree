import type { Metadata } from "next";
import Link from "next/link";
import { EssenceList } from "@/components/essence-list";
import { IngredientRow } from "@/components/ingredient-row";
import { ingredientsByKind } from "@/data/ingredients";
import { BASE_LEAD, BASE_LEAD_BODY, LISTED_BLENDS } from "@/data/products";

export const metadata: Metadata = {
  title: "Ingredients",
  description:
    "What each material in the range is, what it is made of, and what is documented about it — written about the ingredients themselves, not about the products.",
};

/**
 * The ingredients page, rebuilt to the client's own preview of it.
 *
 * What changed, and why it matters: the page used to print each
 * material's composition, its documented properties and its caveat in
 * full, which ran to four or five paragraphs a material. The client
 * wants a reference a customer actually reads, so a row now opens on
 * one paragraph and one fact and stops there.
 *
 * The long text is NOT deleted. composition, properties and caveat are
 * still on every entry in data/ingredients.ts, and scripts/ingredient-
 * dossier.ts prints the whole lot as Markdown. That file is the record
 * behind these rows and the thing to check a claim against; it is simply
 * not the page any more.
 *
 * The two long comments at the top of data/ingredients.ts still apply
 * word for word -- what may and may not be said about a raw material
 * does not change because the page got shorter.
 */
export default function IngredientsPage() {
  const base = ingredientsByKind("base");
  const oils = ingredientsByKind("oil");

  return (
    <>
      <section className="wrap pb-7 pt-10 lg:pt-14">
        <p className="label text-xs uppercase tracking-[0.22em] text-ink-soft">
          Reference
        </p>
        <h1 className="mt-2 display text-[2.6rem] leading-[1.02] text-ink sm:text-6xl lg:text-[4.2rem]">
          What&apos;s in it?
        </h1>
        <p className="measure mt-3.5 text-lg leading-relaxed text-ink-soft">
          Every ingredient we use, what it is, and what it does for your skin.
          Keeping it clean.
        </p>

        {/* Counted rather than written out, so the row cannot say four
            base lipids on a day the file holds five. */}
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {[
            `${base.length} base lipids`,
            `${oils.length} essences`,
            "0 synthetic fragrance",
          ].map((stat) => (
            <li
              key={stat}
              className="rounded-full bg-paper-deep px-4 py-2 label text-sm text-ink"
            >
              {stat}
            </li>
          ))}
        </ul>
      </section>

      <Section
        label="01 · The Base"
        heading="Four lipids. One job each."
        lead={`${BASE_LEAD} ${BASE_LEAD_BODY}`}
      >
        {base.map((item) => (
          <IngredientRow key={item.slug} item={item} />
        ))}
      </Section>

      <Section
        label="02 · The Essences"
        heading="Scent, from the plant."
        lead="Certified organic essential oils and extracts, blended at low levels: 1% or less in Whipped Tallow and 1–2% in Perfume Roller. Chosen for character, never synthetic."
      >
        <EssenceList items={oils} blends={LISTED_BLENDS} />
      </Section>

      {/* The closing band, on the client's photograph.

          Full-bleed: <main> carries no padding, so the section sits
          outside the .wrap cap and the div inside it puts the cap back.
          isolate keeps the -z-10 on the picture and the veil local to
          this section rather than sending them behind the page.

          A white veil rather than a dark scrim, because the page above
          is paper and the type here stays ink. The strength is measured
          on the painted glyphs over this exact crop, not guessed: the
          dark green of the wave runs straight through the middle of the
          band, which is where the small print sits. */}
      <section className="relative isolate overflow-hidden py-16 text-center lg:py-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/ingredients/wave.jpg"
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_32%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-white/62"
        />

        <div className="wrap">
          {/* The client's line, in the felt-tip hand the site keeps for
              the one phrase a page says in its own voice. */}
          <p className="font-marker text-2xl leading-snug text-ink sm:text-[1.75rem]">
            Keeping it Clean
          </p>
          <Link
            href="/products"
            className="mt-5 inline-flex min-h-11 items-center rounded-full bg-ink px-7 py-3 label text-sm text-paper transition-colors hover:bg-accent"
          >
            See the range &rarr;
          </Link>
          {/* The line that keeps this page a reference rather than
            labeling. It is why the entries may say what a material is
            documented to do at all: see the header of
            data/ingredients.ts. */}
          <p className="mx-auto mt-7 max-w-[60ch] text-sm leading-relaxed text-ink">
            This page describes raw ingredients, not finished products. Six
            products are cosmetics and are not intended to diagnose, treat, cure
            or prevent any disease. Patch test before first use.
          </p>
        </div>
      </section>
    </>
  );
}

/**
 * A numbered section: the label and heading hold the left and the lead
 * paragraph sits beside them, dropping under at 760px where the heading
 * needs the full width.
 */
function Section({
  label,
  heading,
  lead,
  children,
}: {
  label: string;
  heading: string;
  lead: string;
  children: React.ReactNode;
}) {
  return (
    <section className="wrap rule py-10 lg:py-12">
      <div className="mb-5 grid gap-3 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-7">
        <div>
          <p className="label text-xs uppercase tracking-[0.22em] text-ink-soft">
            {label}
          </p>
          <h2 className="mt-1.5 display text-3xl leading-tight text-ink md:text-[2.5rem]">
            {heading}
          </h2>
        </div>
        <p className="text-base leading-relaxed text-ink-soft md:text-[1.05rem]">
          {lead}
        </p>
      </div>
      {children}
    </section>
  );
}
