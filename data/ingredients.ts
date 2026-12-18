/**
 * Ingredient reference.
 *
 * These entries describe the RAW MATERIALS, not the finished products, and
 * that distinction is the whole point of the file. Keep to it:
 *
 *   - Say what a material is made of, what it has traditionally been used
 *     for, and what laboratory or published work reports about it.
 *   - Never say or imply that a Six product does any of those things.
 *   - Never name a disease or condition — no eczema, acne, inflammation,
 *     psoriasis, rosacea, dermatitis, wound healing. A cosmetic that claims
 *     to act on a condition is a drug in the FDA's reading, whichever way the
 *     sentence is arranged.
 *   - Prefer appearance and feel: "looking", "feels", "leaves skin soft".
 *
 * Safe verbs: is, contains, exhibits, has been studied for, is reported to,
 * has traditionally been used for, is documented as.
 *
 * Unsafe verbs, whatever follows them: treats, heals, cures, prevents,
 * repairs, reduces (a condition), fights, combats, soothes (irritation),
 * calms (skin).
 *
 * This page lives apart from the product pages on purpose. Regulators read
 * labeling as a whole, so the same sentence carries more risk printed beside
 * an Add to Bag button than it does in a reference list.
 */

import { LISTED_BLENDS } from "@/data/products";

export type IngredientKind = "base" | "oil";

export type Ingredient = {
  slug: string;
  /** Common name, as it appears in the ingredient lists. */
  name: string;
  /**
   * One line, in plain language, on what the material brings. It leads
   * the entry: a reader who wants the short answer gets it here and
   * stops, and the composition and properties below are for the one who
   * wants the long one.
   *
   * READ THIS BEFORE EDITING A SUMMARY.
   *
   * The scent and texture halves of these lines restate the blend notes
   * in data/products.ts and the properties directly below them.
   *
   * The skin claims in the seven oil summaries do not. They are written
   * to the client's direction and go further than the properties under
   * them support: barrier and texture support for frankincense, oil
   * balancing for neroli, calming irritation for myrrh. "Calms" and
   * "soothes" are on the unsafe list at the top of this file, and
   * irritation is among the conditions it says never to name.
   *
   * This is the line most likely to be lifted onto a product page or a
   * label, where it carries more risk than it does here. Do not copy
   * one onto a product page without raising it first.
   */
  summary: string;
  /** Botanical or source name, italicised on the page. */
  source: string;
  /**
   * Optional photograph of the RAW MATERIAL, served from /public.
   * Omit it and the entry simply renders without one, so the page is
   * never waiting on a complete set.
   *
   * Show the part that actually goes in the jar. Mango butter is pressed
   * from the kernel, not the fruit; a photograph of a ripe mango implies
   * the fruit's vitamins are in the balm, which they are not. Same trap
   * with frankincense: the resin is the honest subject, not a censer.
   */
  image?: string;
  kind: IngredientKind;
  /** Which blends it appears in. Empty for the shared base materials. */
  usedIn: string[];
  /** What the material is, compositionally. */
  composition: string;
  /**
   * What is documented about it. Each line stands on its own and is phrased
   * as a property of the material.
   */
  properties: string[];
  /**
   * An honest correction where the category routinely overstates something.
   * Optional, and more valuable than another bullet when it applies.
   */
  caveat?: string;

  /* ---- The four fields the reference page renders ----------------------
   *
   * composition, properties and caveat above are NOT on the page any more.
   * They stay here because they are the record behind these four lines and
   * because scripts/ingredient-dossier.ts prints them, but the page itself
   * shows only what follows. Client copy, from their own preview of the
   * page: keep the wording unless asked.
   */

  /** Two letters for the circular monogram at the head of a row. */
  monogram: string;
  /** The one-line job, under the botanical name. */
  role: string;
  /** The paragraph a row opens on. */
  blurb: string;
  /** The single fact under "Worth knowing". */
  worthKnowing: string;
};

export const INGREDIENTS: Ingredient[] = [
  {
    slug: "tallow",
    monogram: "Tl",
    role: "The lipid foundation.",
    blurb:
      "Rendered from grass-fed suet and purified until clean and nearly scentless. Its fatty acid profile, rich in oleic, palmitic and stearic acids, closely resembles the lipids in skin's outer layer, so it absorbs and softens without a greasy feel.",
    worthKnowing:
      "Grass-fed tallow naturally contains fat-soluble vitamins A, D, E and K, plus CLA.",
    image: "/ingredients/tallow.jpg",
    name: "Grass-fed beef tallow",
    summary: "Deep moisture. Carries vitamins A, D, E and K.",
    source: "Bos taurus",
    kind: "base",
    usedIn: [],
    composition:
      "Dry rendered grass-fed beef suet, made up mainly of oleic, palmitic and stearic acids, with smaller amounts of conjugated linoleic acid and palmitoleic acid.",
    properties: [
      "Its fatty acid profile is close to that of human sebum, which is the usual explanation offered for how readily it absorbs.",
      "It is occlusive: it forms a layer that slows the rate at which water leaves the skin's surface.",
      "Grass-fed tallow carries the fat-soluble vitamins A, D, E and K, which come from the animal's diet.",
      "It has been used as a topical preparation for centuries across many cultures, long predating modern lotions.",
    ],
    caveat:
      "Vitamin content varies considerably with the animal's diet and with how the fat was rendered. Grass-fed tallow carries more than grain-fed, but no batch should be treated as a standardized source of any vitamin.",
  },
  {
    slug: "mango-butter",
    monogram: "Mb",
    role: "Richness and structure.",
    /* Client copy, from their second preview of the product page, with
       its closing clause softened off "skin that feels irritated" at
       the client's direction: see the note on BALM_BASE_NOTES in
       data/products.ts. */
    blurb:
      "Deeply moisturizes dry skin and supports the skin barrier. Comforting on skin that feels dry and tight, and it gives the whipped tallow its creamy structure.",
    worthKnowing: "Contains natural vitamin E.",
    image: "/ingredients/mango-butter.jpg",
    name: "Organic mango butter",
    summary: "Softens and smooths. Velvety, and slow to fade.",
    source: "Mangifera indica",
    kind: "base",
    usedIn: [],
    composition:
      "Oils pressed from the mango stone — the part nobody eats. Chiefly oleic and stearic acids, with naturally occurring tocopherols.",
    properties: [
      "It is solid at room temperature and softens at skin temperature, which is what gives the whip its body.",
      "It contains naturally occurring tocopherols, the vitamin E family.",
      "Published work puts it forward as a substitute for cocoa butter in cosmetic formulation, on the strength of that fatty acid profile.",
      "It carries polyphenols and catechins, and has traditionally been used in preparations for firm, smooth-looking skin and where skin felt uncomfortable.",
      "It carries almost no smell of its own. Unrefined shea has a distinct nutty, faintly smoky scent that competes with a delicate blend; mango butter leaves the essential oils to do the talking.",
      "It is silky, and absorbs without the drag that heavier butters can leave, while still providing rich nourishment.",
      "Mango belongs to the Anacardiaceae family, alongside cashew and pistachio. The butter comes from the kernel rather than the skin and reactions are rare, but patch test first if you have a known cashew or pistachio allergy.",
    ],
    caveat:
      "Vitamin C, fiber and beta carotene belong to the mango, not to a fat pressed from its stone, so treat any list of those as being about the fruit. You will also see mango butter credited with sun protection, on the strength of a study that treated wool rather than skin. Nothing here is a sunscreen.",
  },
  {
    slug: "jojoba",
    monogram: "Jo",
    role: "The skin-matching lipid.",
    /* Client copy, from their second preview of the product page. */
    blurb:
      "Sebum-like balance: mimics skin's natural oils, so it feels light and absorbs easily. Softens and locks in moisture over damp skin. Rich in vitamin E. Comforting on skin that feels dry and tight.",
    worthKnowing: "Wax esters make up roughly a quarter of human sebum.",
    image: "/ingredients/jojoba.jpg",
    name: "Organic jojoba oil",
    summary: "Light and absorbs fast. No greasy feel.",
    source: "Simmondsia chinensis",
    kind: "base",
    usedIn: [],
    composition:
      "A liquid wax rather than a triglyceride oil, composed almost entirely of long-chain wax esters. Native to the Sonoran Desert.",
    properties: [
      "Its wax esters resemble those in human sebum more closely than any other plant material in common use.",
      "Being a wax rather than an oil, it is markedly resistant to oxidation, so it keeps far longer than most plant oils before turning.",
      "It is silky and light, absorbing easily and maintaining hydration, and is widely used to lighten heavier butters and fats without diluting their occlusive effect.",
      "Traditional use has been to provide moisture. It carries antioxidants and has been used in preparations for supple, comfortable-looking skin, and it contains vitamin E, which helps skin maintain moisture and leaves it feeling softer.",
    ],
  },
  {
    slug: "squalane",
    monogram: "Sq",
    role: "The silky finish.",
    /* Client copy, their own rewrite of the three points they sent
       for squalane. It keeps the two softenings they were shown and
       agreed to: "helps limit water loss" rather than "prevent",
       which is a verb on the unsafe list at the top of this file and
       the form BASE_LEAD_BODY already uses, and "provides barrier
       support" rather than "keeps out irritants", which named
       irritation. Identical to the squalane note in data/products.ts,
       on purpose. The oxidation line moved out to make room; it is
       still in properties below. */
    blurb:
      "Plant-derived, from olives, and the stable form of squalene, which skin already makes for itself. Lightweight hydration, locks in moisture and helps limit water loss without leaving a greasy film. Provides barrier support and keeps skin comfortable. Softens and smooths, so dry, rough or tight skin feels softer and more supple.",
    worthKnowing: "Well tolerated and rarely irritating.",
    image: "/ingredients/squalane.jpg",
    name: "Squalane",
    summary:
      "From olives — something skin makes, but we lose with age. Hydrating, light, and non-comedogenic.",
    source: "Olea europaea, hydrogenated",
    kind: "base",
    usedIn: [],
    composition:
      "A single saturated hydrocarbon. Ours is made from olives: squalene is isolated from the oil and hydrogenated to squalane, which is the stable form of the same molecule.",
    properties: [
      "Squalene — the unsaturated version — is already present in human sebum, where it makes up roughly a tenth of what skin puts out on its own.",
      "Saturating it removes the double bonds that make squalene go off. Squalane is among the most oxidation-resistant materials in cosmetics and will outlast everything else in the jar.",
      "It is remarkably light and dry to the touch, which is what lets it take the weight out of butters without diluting what they do.",
      "Traditionally used for deep hydration and for protection against environmental stressors, and it is non-comedogenic. It has also been used on skin that felt uncomfortable, and in preparations for smooth, unlined-looking skin.",
    ],
    caveat:
      "Worth saying plainly, because the industry spent decades not saying it: squalane was historically rendered from shark liver, and some still is. Ours is from olives. If a brand does not tell you which, it is worth asking.",
  },
  {
    slug: "jasmine",
    monogram: "Ja",
    role: "The heart of Floral.",
    blurb: "Rich, heady and luminous: the classic note of fine perfumery.",
    worthKnowing: "Potent even in tiny amounts, so it is used sparingly.",
    image: "/ingredients/jasmine.jpg",
    name: "Organic jasmine absolute",
    summary: "Supporting skin, uplifting compounds, floral.",
    source: "Jasminum grandiflorum",
    kind: "oil",
    usedIn: ["Floral"],
    composition:
      "An absolute rather than a distilled oil, rich in benzyl acetate, benzyl benzoate, linalool and indole.",
    properties: [
      "It has been valued in perfumery and in traditional preparation for centuries, with a long documented history in Ayurvedic and traditional Chinese use.",
      "It cannot be steam-distilled — heat destroys the scent — so it is solvent-extracted to a concrete and then to an absolute. That is why it is an absolute and why it costs what it does.",
      "The flowers are picked before dawn, when their scent is strongest.",
      "Its heavier aromatic molecules evaporate slowly, which is why a jasmine note persists on skin for hours rather than minutes.",
    ],
    caveat:
      "Jasmine is a fragrance material first. Its documented work is aromatic rather than topical, and it is listed here for what it does to a blend rather than for anything it does to skin. It is also a recognized fragrance sensitizer, which is why its allergen components are published on every product containing it and why we say to patch test.",
  },
  {
    slug: "vanilla",
    monogram: "Va",
    role: "Warmth and softness.",
    blurb:
      "Extracted with carbon dioxide for a clean, true vanilla that rounds out the blend.",
    worthKnowing: "CO2 extraction uses no harsh solvents.",
    image: "/ingredients/vanilla.jpg",
    name: "Organic vanilla CO2 extract",
    summary: "Helps add a buffer to skin stress. Calming. Warm, not sweet.",
    source: "Vanilla planifolia",
    kind: "oil",
    usedIn: ["Floral"],
    composition:
      "Vanilla is an orchid, native to Mexico and Central America. Extracted from cured beans with supercritical carbon dioxide, a solvent-free method that leaves no residue. Its principal aromatic compound is vanillin, with eugenol and piperonal underneath it.",
    properties: [
      "Traditionally used for its antioxidant and stress-soothing character, and for supporting skin against free radicals.",
      "It was first cultivated by the Totonac people of what is now Veracruz, and later taken up by the Aztecs.",
      "The flower opens for about a day and is pollinated in the wild by a single kind of bee that lives only in Mexico. Everywhere else, every flower is pollinated by hand — a technique worked out in 1841 by Edmond Albius, a twelve-year-old boy enslaved on Réunion, and still the method used today. It is the reason vanilla can be grown at all outside Mexico.",
      "It is the second most expensive spice in the world, after saffron, and the hand-pollination is most of why.",
      "Vanilla will not steam-distil — the beans do not give up their aromatics to steam — so it has to be extracted another way.",
      "The CO2 extract is thick and close to solid at room temperature, and has to be warmed before it will blend.",
      "Vanillin exhibits antioxidant activity in laboratory testing.",
      "That activity is most usefully understood as a formulation property: antioxidants slow the oxidation of the oils around them, which is how an oil-based product stays fresh.",
    ],
    caveat:
      "Vanilla's long history is as a fragrance. Worth knowing when comparing suppliers: most vanilla sold for perfumery is an oleoresin, pulled out of the bean with ethanol. This is the CO2 extract, which uses no solvent at all. They are different materials at different prices, and most of what is written about vanilla describes the oleoresin.",
  },
  {
    slug: "ylang-ylang",
    monogram: "Yy",
    role: "Sweet, creamy floral.",
    blurb: "A tropical flower note that adds depth and sweetness to jasmine.",
    worthKnowing:
      "Like jasmine, it is kept at low levels. Patch test if your skin is reactive to florals.",
    image: "/ingredients/ylang-ylang.jpg",
    name: "Organic ylang ylang oil",
    summary: "Adds to softness. Balancing. Rounds the florals out.",
    source: "Cananga odorata",
    kind: "oil",
    usedIn: ["Floral"],
    composition:
      "Steam-distilled from the flowers. Contains linalool, geranyl acetate, benzyl benzoate and caryophyllene.",
    properties: [
      "It has traditionally been used in skin preparations across Southeast Asia.",
      "Small human studies of inhaled ylang ylang have measured lowered blood pressure and heart rate in participants.",
    ],
    caveat:
      "Those measurements come from inhalation studies of the isolated oil, not from wearing a scented product that contains it. Ylang ylang is also a recognized fragrance sensitizer, which is why its allergen components are published on every product that contains it.",
  },
  {
    slug: "frankincense",
    monogram: "Fr",
    role: "Resinous and grounding.",
    blurb:
      "Bright, slightly citrusy resin that gives Suede its clean, quiet warmth.",
    worthKnowing: "Treasured in perfumery since ancient times.",
    image: "/ingredients/frankincense.jpg",
    name: "Organic frankincense oil",
    summary:
      "Bright and resinous. Barrier and texture support. Adds clarity to Suede.",
    source: "Boswellia carterii",
    kind: "oil",
    usedIn: ["Suede"],
    composition:
      "Steam-distilled from the gum resin of Boswellia trees, which grow in Oman, Yemen and Somalia. Also sold as olibanum. The distilled oil is mainly monoterpenes — alpha-pinene and limonene among them.",
    properties: [
      "It has been used on skin for at least four thousand years, ground into the perfumed unguents and salves that Egyptian and Arabian cosmetic practice was built on.",
      "It smells rich, warm and woody, with citrus at the top and something faintly spicy under it.",
      "It has long been used in traditional skincare for smooth, radiant-looking skin, and in preparations for firm, supple-looking skin and where skin felt uncomfortable. In aromatherapy it is associated with grounding and with easing a busy mind.",
      "Being rich in monoterpenes, it oxidizes over time, and oxidized monoterpenes are more sensitizing than fresh ones. This is the reason for the storage advice on the jar rather than a formality.",
      "Like any essential oil it can disagree with some people. Patch test first, and stop using anything that leaves skin uncomfortable.",
    ],
    caveat:
      "Worth knowing, because the category gets this wrong constantly: boswellic acids, the compounds behind almost all published frankincense research, are non-volatile. They stay in the resin and do not carry over into the steam-distilled essential oil in meaningful amounts. Any claim that rests on boswellic acids does not apply to frankincense oil.",
  },
  {
    slug: "myrrh",
    monogram: "My",
    role: "Deep, warm resin.",
    blurb:
      "Smoky, earthy and soft, the base note that makes Suede feel like sun-warmed leather.",
    worthKnowing:
      "Pairs naturally with frankincense; the two have been blended together for millennia.",
    image: "/ingredients/myrrh.jpg",
    name: "Organic myrrh oil",
    summary:
      "Warm, earthy, slightly smoky. Helps calm irritation and dryness. Grounds the blend.",
    source: "Commiphora myrrha",
    kind: "oil",
    usedIn: ["Suede"],
    composition:
      "Steam-distilled from the resin. Rich in sesquiterpenes, chiefly furanoeudesma-1,3-diene and curzerene.",
    properties: [
      "It was among the most valued materials of ancient Egyptian and Middle Eastern skincare, and was blended into salves and perfumed oils alongside frankincense.",
      "Laboratory studies report antimicrobial activity for its sesquiterpene fraction.",
      "Its heavy sesquiterpenes evaporate slowly, which is why myrrh gives a blend weight and a long finish.",
      "It has traditionally been used as an astringent, on dry and weathered skin, and where skin looked uneven in tone. It is also noted for grounding character in aromatherapy.",
      "The oil is thick, dark and nearly solid at room temperature. It has to be warmed before it will pour, let alone blend.",
      "It is conventionally classed as an emmenagogue, and aromatherapy practice is to avoid it during pregnancy and breastfeeding. We pass that on rather than leave anyone to find it elsewhere.",
    ],
    caveat:
      "Antimicrobial activity measured in a dish is not a preservative system, and it is not a claim about skin. It is reported here as a property of the material.",
  },
  {
    slug: "neroli",
    monogram: "Ne",
    role: "The lift in Balanced.",
    blurb:
      "Steam-distilled from bitter orange blossom: bright and green at the top, softly floral underneath.",
    worthKnowing:
      "It carries no furocoumarins, so unlike oils pressed from citrus peel it does not make skin sensitive to sunlight.",
    image: "/ingredients/neroli.jpg",
    name: "Organic neroli oil",
    summary:
      "Bright orange blossom. Helps balance oils and support the barrier. The lift in Balanced.",
    source: "Citrus aurantium amara, flower",
    kind: "oil",
    usedIn: ["Balanced"],
    composition:
      "Steam-distilled from bitter orange blossom. Contains linalool, linalyl acetate, limonene and nerolidol.",
    properties: [
      "It has long been favored in preparation for mature skin.",
      "It contains naturally occurring antioxidant compounds.",
      "It carries no furocoumarins, so unlike oils pressed from citrus peel it does not make skin sensitive to sunlight.",
    ],
  },
  {
    slug: "petitgrain",
    monogram: "Pe",
    role: "Crisp and green-edged.",
    blurb:
      "Distilled from the leaves and twigs of the same tree that gives neroli, which is why the two sit so naturally together.",
    worthKnowing:
      "Like neroli, it is free of furocoumarins and is not phototoxic.",
    image: "/ingredients/petitgrain.jpg",
    name: "Organic petitgrain oil",
    summary:
      "Crisp and green-edged. Supports balanced skin and stress. Keeps the blend clean.",
    source: "Citrus aurantium amara, leaf",
    kind: "oil",
    usedIn: ["Balanced"],
    composition:
      "Steam-distilled from the leaves and twigs of the same tree that gives neroli. Chiefly linalyl acetate and linalool.",
    properties: [
      "It has traditionally been used for clear, balanced-looking skin.",
      "Like neroli, it is free of furocoumarins and is not phototoxic.",
      "It shares much of neroli's character, which is why the two are so often distilled and blended together.",
    ],
  },
];

/**
 * The oils of a blend that is not on sale are dropped here, so the
 * ingredients page never describes a material as "the lift in
 * Balanced" while the range page shows no Balanced to buy. A base
 * material has an empty usedIn and is always kept.
 */
export const LISTED_INGREDIENTS: Ingredient[] = INGREDIENTS.filter(
  (i) =>
    i.usedIn.length === 0 || i.usedIn.some((b) => LISTED_BLENDS.includes(b)),
);

export function ingredientsByKind(kind: IngredientKind): Ingredient[] {
  return LISTED_INGREDIENTS.filter((i) => i.kind === kind);
}
