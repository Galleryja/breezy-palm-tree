/**
 * Copy for the long half of a product page: everything below the buy
 * block.
 *
 * From the client's preview of the Floral page, with the whipped tallow
 * written for one blend and generalised here so every blend gets the
 * same page. The per-blend parts are the scent question in the FAQ and
 * the layering step, both of which read the product they are shown on.
 *
 * CLAIMS. The same rules as data/ingredients.ts apply to every line in
 * this file, because these are on a page that sells a product rather
 * than on a reference page: say what the material is or does, never
 * that the product treats, heals, repairs or prevents anything, and
 * never name a condition. Where the client's preview went past that it
 * has been pulled back to wording already used elsewhere on the site,
 * and each of those is noted where it happens.
 */

import type { Product } from "@/data/products";

/**
 * The pills under the buy button. Four short claims, each one a
 * shortening of a line in BASE_TOGETHER_POINTS rather than a new claim.
 *
 * "Supports skin's natural barrier" is a structure claim and is on the
 * page at the client's choice -- see the note on BASE_TOGETHER_POINTS in
 * data/products.ts. It is repeated here in exactly that form, not in the
 * preview's looser "Supports the skin barrier".
 *
 * Balms and sets. A roller is scent and makes none of these claims.
 */
export const BALM_CHIPS = [
  "Locks in moisture",
  "Supports skin's natural barrier",
  "Visibly softer skin",
  "No synthetic fragrance",
];

/* The two texture frames, under the buy block. Balms and sets.
   They had a "The texture / Whipped, cloud-like." head over them
   until the client took it off, so there is no heading constant
   here any more: the captions carry it. */

/**
 * The jar, then the same whip on skin. Client photographs.
 *
 * These carry real alt text rather than the empty string the site
 * gives decorative pictures: the second one is the only place that
 * shows what the product looks like once it is on, which is
 * information and not decoration.
 */
export const TEXTURE_FRAMES: { src: string; alt: string }[] = [
  {
    src: "/products/whip-jar-open.jpg",
    alt: "An open jar seen from above, showing the white whipped texture",
  },
  {
    src: "/products/swatch-on-skin.jpg",
    alt: "A swatch of the whip on a forearm, before it is rubbed in",
  },
];
/* One line each, sitting on the bottom right of its picture. They
   were a title and a note in a box under the frame until the client
   moved them onto the photographs, which left room for the line and
   not the note. */
export const TEXTURE_CAPTIONS: string[] = ["Light whip.", "Soft, melts in."];

/**
 * The material-to-benefit map: what each of the four does, in one line.
 *
 * These restate BALM_BASE_NOTES in data/products.ts in a few words each.
 * Nothing here says anything those notes do not.
 */
export const BASE_MAP: { material: string; does: string }[] = [
  {
    material: "Tallow",
    does: "Seals in moisture. Naturally carries vitamins A, D, E and K.",
  },
  { material: "Mango butter", does: "Rich softness and structure." },
  {
    material: "Jojoba",
    does: "Resembles skin oils, locks in moisture, rich in vitamin E.",
  },
  {
    material: "Squalane",
    does: "Silky, lightweight finish. Softens, smooths, and supports.",
  },
];

/**
 * The three steps, plus a fourth that only appears where the blend is
 * also sold as a perfume roller. The fourth's copy names that product at
 * render time, so it is a function of the sibling rather than a string.
 */
export const RITUAL: { step: string; title: string; note: string }[] = [
  {
    step: "1",
    title: "Scoop",
    note: "A small amount, about the size of a pea for your face.",
  },
  {
    step: "2",
    title: "Warm",
    note: "Rub between your fingertips until it melts.",
  },
  {
    step: "3",
    title: "Press in",
    note: "On clean, damp skin. Let it soak in.",
  },
];

export type Faq = { q: string; a: string };

/**
 * The questions under a whipped tallow, in the felt-tip hand the site
 * keeps for questions.
 *
 * Two of the client's five were rewritten rather than used as written:
 *
 * - "What if it arrives warm?" is answered with the site's own
 *   instruction (cool it, then let it sit overnight), not the preview's
 *   "it usually firms up within a few hours", because the two
 *   contradicted each other and the site's is the one on the shipping
 *   page and in WARM_JAR_NOTE.
 * - The same answer says we will sort it out rather than promising a
 *   replacement. The returns policy says the first and not the second,
 *   and a product page is not the place to widen a policy.
 */
const SHARED_FAQ: Faq[] = [
  {
    q: "Will it feel greasy?",
    a: "No. Whipping makes it light, and jojoba and squalane help it absorb. Start small; you can always add more.",
  },
  {
    q: "Day or night?",
    a: "Both. Morning or night, or after a day outside.",
  },
  {
    q: "Can I use it on my body?",
    a: "Yes: hands, elbows, heels, anywhere that feels dry.",
  },
  {
    /* Client copy. Two fixes: "It maintains full functional" is
       written "It stays fully functional", and the word balm stands
       because here it means the set, unwhipped state of the product
       and not the product's name, which is Whipped Tallow. The
       newline is a paragraph break; the FAQ splits on it. */
    q: "What if it arrives warm?",
    a:
      "Fridge, 30 minutes. Counter, overnight. Done.\n" +
      "No waxes, no hardeners. Just real ingredients, which softens in " +
      "heat. It stays fully functional, as a balm. Rewhip if you want the " +
      "fluff.",
  },
];

/** The scent question, which is the one answer that is per blend. */
const SCENT_ANSWER: Record<string, string> = {
  Floral:
    "Soft by design. It is strongest in the jar and settles into a quiet, skin-close floral once it warms on you.",
  Suede:
    "Soft by design. The resins open with skin heat over the first half hour rather than announcing themselves.",
  Balanced:
    "The lightest of the three. It stays close and fades sooner than the other two, which is the point of it.",
};

export function faqFor(product: Product): Faq[] {
  const scent = SCENT_ANSWER[product.name];
  return scent
    ? [
        ...SHARED_FAQ.slice(0, 3),
        { q: "How strong is the scent?", a: scent },
        SHARED_FAQ[3],
      ]
    : SHARED_FAQ;
}
