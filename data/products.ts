/**
 * The Six catalogue.
 *
 * This file is the single source of truth for what is for sale and at what
 * price. The checkout route reads prices from here on the server, so a browser
 * can never talk Six into charging less than the listed amount.
 *
 * Three blends, each as a whipped tallow balm and as a perfume roller. To
 * change the range, edit this array — the homepage, listing, product pages
 * and cart all follow. "Six" is the brand, not a count.
 */

export type Format = "balm" | "roller" | "set";

export type Product = {
  /** URL segment. Must be unique and stable — it is the permalink. */
  slug: string;
  /** Sort order across the whole range. Balms first, then rollers. */
  order: number;
  format: Format;
  /** The blend itself, e.g. "Frankincense and Myrrh". */
  name: string;
  /**
   * Shown directly under the name, on cards and on the product page. The name
   * says what is in the jar, so this says how it reads — a few words, and not
   * a phrase already used in the description below it.
   */
  tagline: string;
  /** Price in minor units (cents). Integer only — never a float. */
  priceCents: number;
  size: string;
  /** Two or three sentences for the product page. */
  description: string;
  /**
   * The selling paragraph, above the buy button.
   *
   * It leads on what the balm does to skin and closes on what it
   * smells like, which is the order a visitor who has not decided yet
   * reads in. The scent paragraph in The Blend panel below says the
   * same thing the other way round, at length, for a visitor who has
   * decided and wants the detail.
   *
   * Optional. Where it is missing nothing is rendered and the page
   * runs from the price straight into the base points, as every
   * product did before.
   *
   * Cosmetic claims only: how skin feels and looks. Nothing here may
   * say the balm treats, heals or changes a condition.
   */
  blurb?: string;
  /**
   * Not for sale yet.
   *
   * An unlisted product is absent from PRODUCTS, which is the list the
   * whole site reads, so it is off the range page, off the home page,
   * off the other products' "the other one in this blend" link, and
   * out of generateStaticParams, and its own page 404s. getProduct
   * does not return it either, so the cart drops it from storage and
   * the checkout route refuses it: the price can never be charged for
   * something that cannot be made.
   *
   * The entry stays here in full — copy, notes, ingredients, photos —
   * so bringing it back is deleting this one line.
   */
  unlisted?: boolean;
  /**
   * On the range, but not on sale yet.
   *
   * Unlike unlisted, the product stays everywhere it is shown -- cards,
   * its own page, "Pairs well with" -- so visitors can see what is
   * coming. Only buying it is switched off: AddToCart renders a
   * disabled "Coming soon" in place of the button, the cart drops it
   * from storage and refuses to add it, the checkout route refuses it,
   * and its page tells search engines it is out of stock. isForSale,
   * below, is the one check all of those read.
   *
   * A pair is coming soon whenever either half is, so this is set on
   * the halves only. Putting a product on sale is deleting this line.
   */
  comingSoon?: boolean;
  /**
   * The small pill at the top of a card on the range page, and the
   * mood line under the blend's notes. Client copy, from their preview
   * of that page. Both optional: a card without them simply renders
   * without, which is how a blend that is not on sale yet gets onto the
   * page the day it is.
   */
  tag?: string;
  mood?: string;
  /** The oils in the blend, and what each one does. */
  notes: { name: string; note: string }[];
  /** Full ingredient list, as it would appear on the label. */
  ingredients: string;
  /**
   * Fragrance allergens that occur naturally in the essential oils. Not
   * required in the US, but it is the honest thing to publish and it is
   * required if these are ever sold into the EU or UK.
   */
  allergens: string;
  howToUse: string;
  /**
   * Photographs, served from /public, in the order they are shown. The first
   * is the one that stands in for the product everywhere else — card, cart,
   * share preview — so it is the jar, shot square on.
   *
   * Leave it off and the product falls back to the generated artwork, so the
   * range can be photographed one product at a time without the shop ever
   * looking half-finished. Shoot them 4:5 portrait to match that fallback,
   * or the grid will shift when a photo lands.
   */
  photos?: string[];
  /**
   * The photograph for the landscape 4:3 "Pairs well with" cards on
   * product pages, where photos[0] is cropped to fit. Optional: set it
   * only when the first photo is a 4:5 portrait whose subject that crop
   * would cut into. Without it the card uses photos[0].
   */
  cardPhoto?: string;
  /**
   * Drives the generated artwork, and still does for any product without
   * photographs. Two hex colors, light then deep.
   *
   * These run warm while the site's palette runs cool, and that is
   * deliberate: tallow is cream and jojoba is gold, so the products should
   * look like what is actually in the jar. Keep them muted — the contrast
   * with the blue chrome is doing the work, not saturation.
   */
  swatch: [string, string];
  bestFor: string;
};

export const CURRENCY = "usd";

/** Shared across all four balms. */
const TALLOW_BASE =
  "Grass-fed beef tallow, organic mango butter (Mangifera Indica), organic jojoba oil (Simmondsia Chinensis), squalane";

/** Shared by all three rollers. */
const ROLLER_BASE = "Organic jojoba oil (Simmondsia Chinensis)";

/**
 * The open jar, shot from above. The base is identical in all three balms,
 * so one photograph of the texture serves every one of them — it is the
 * whip that is being shown, not the blend.
 */
export const TEXTURE_PHOTO = "/products/whipped-texture.jpg";

/**
 * The roller bottle, shared by all three blends.
 *
 * It is one bottle, not three: the oils differ, the 10 ml vessel does
 * not, and until each blend is photographed in its own bottle a single
 * honest shot beats three tinted drawings. Replace per blend as real
 * photographs land, the way the balms were done one at a time.
 */
export const ROLLER_PHOTO = "/products/roller-bottle.jpg";

/**
 * "Coming Soon" over the roller bottle, shown instead of ROLLER_PHOTO
 * while the rollers are coming soon.
 *
 * One picture, cropped three ways, one per frame it is shown in, so
 * object-cover never takes the words or the bottle off it:
 *
 *   tall  4:5  the product page gallery, and the home page card
 *   wide  4:3  "Pairs well with" on the product pages (cardPhoto)
 *   card  5:4  the range page card, with room above the words for the
 *              tag pill in its top-left corner
 *
 * When the rollers go on sale, put ROLLER_PHOTO back in their photos
 * and drop their cardPhoto.
 */
export const ROLLER_COMING_SOON_PHOTO = {
  tall: "/products/roller-coming-soon-tall.jpg",
  wide: "/products/roller-coming-soon-wide.jpg",
  card: "/products/roller-coming-soon.jpg",
} as const;

/**
 * What the base does, in three lengths. Client copy, set as written.
 *
 * One phrase runs through all of them and goes past the rules at the top of
 * data/ingredients.ts: "supports skin's natural barrier" is a structure
 * claim, and barrier language was rewritten out of the ingredient pages for
 * that reason. It is here because the client chose it, not by oversight, so
 * do not quietly soften it.
 *
 * A "gentle for dry, normal and sensitive skin" line was dropped before it
 * shipped. It sat against our own copy, which calls jasmine a recognized
 * fragrance sensitizer and tells every reader to patch test.
 *
 * Balms only, all three. A roller is jojoba on its own, so there is no base
 * to describe.
 */
/**
 * Shown under How to Use on the balm pages, and repeated word for word on
 * the shipping page.
 *
 * It sits on the product page rather than only in the policies because the
 * person who needs it is holding a soft jar, and nobody reads a shipping
 * policy after the parcel has arrived.
 *
 * Balms only. A roller is oil and has nothing to melt.
 */
/**
 * How to Use, on every whipped tallow page. Client copy, and the same
 * on all three: it replaced three per-blend variants that each carried
 * a sentence of their own. The newline is a paragraph break -- the
 * panel splits on it.
 */
export const BALM_HOW_TO_USE =
  "Small amount. Warm it between your fingers. Press into clean, damp " +
  "skin. Face, hands, elbows, anywhere dry.\n" +
  "Patch test first.";

/**
 * Opens The Base panel on a product page, above the four materials
 * themselves. Client copy. Not shown on a roller, where the panel is The
 * Carrier and names jojoba alone -- this paragraph is about the four
 * working together, which a roller has no claim to.
 */
export const BASE_LEAD = "Foundation formulated to work with your skin.";

export const BASE_LEAD_BODY =
  "Grass-fed tallow, mango butter, jojoba and squalane are each selected " +
  "for a specific role and used at deliberate levels. Together they " +
  "replenish the lipids found in skin's outer layer, help limit moisture " +
  "loss and support a smooth, resilient-looking barrier.";

/**
 * Opens the description on every whipped tallow, before the sentence
 * that says what the blend smells like. Client copy, set as written:
 * the base is the same in all three, so the case for it reads the same
 * on all three and only the scent half changes.
 */
export const WHIP_LEAD =
  "Whipped grass-fed tallow that melts into skin. Biomimetic by nature, " +
  "it leaves a velvety cushion for hours. Skin feels soft, nourished and " +
  "visibly supple.";

export const BASE_TOGETHER_HEADING = "What base + blends do:";

/** Shown on the product page, under the four base materials. */
export const BASE_TOGETHER_POINTS = [
  "Helps lock in lasting moisture",
  "Supports skin's natural barrier",
  "Leaves skin visibly smoother, softer and more supple",
  "Helps calm the feeling of dry, tight skin",
  "Leaves skin feeling nourished and comfortable",
  "Short label, no synthetic fragrance",
];

/**
 * The same thing as prose. Not rendered anywhere — it is here so the Etsy
 * listing and the website cannot drift apart, since the two have to say the
 * same thing about the same jar.
 */
export const BASE_TOGETHER =
  "Grass-fed tallow, mango butter, jojoba and squalane work like your skin's own oils. Together they help lock in lasting moisture and support skin's natural barrier, leaving skin visibly smoother, softer and more supple. They help calm the feeling of dry, tight skin and leave it feeling nourished and comfortable all day. All of it comes from a short label with no synthetic fragrance.";

/**
 * One line, for places that take a single sentence: the balm pages' search
 * description, and captions.
 */
export const BASE_SHORT =
  "Tallow, mango butter, jojoba and squalane help lock in moisture, support skin's barrier and leave skin visibly smoother and softer. Short label, no synthetic fragrance.";

/**
 * The base every balm shares, and the jojoba the rollers are built on.
 *
 * Client-written copy — keep the wording unless asked to change it.
 *
 * Tallow and squalane stay to composition and feel ("naturally carries
 * vitamins A, D, E and K", "used on skin for centuries") and never say
 * the product treats anything, which is the line that separates a
 * cosmetic from a drug claim.
 *
 * Mango butter and jojoba were rewritten from the client's second
 * preview of the product page. Both ended on "comforting for skin that
 * feels irritated" there: the rules at the top of data/ingredients.ts
 * put irritation among the conditions never to name and "calms" among
 * the unsafe verbs, and that file says not to move such a line onto a
 * product page without raising it. It was raised and the client chose
 * to soften it, so both now read "comforting on skin that feels dry and
 * tight", which is the phrasing already used in BASE_TOGETHER_POINTS.
 * Everything else in those two lines is the client's as written.
 */
const BALM_BASE_NOTES = [
  {
    name: "Grass-fed beef tallow",
    note: "Lipids your skin recognizes. Mimicking the skin's natural oils, tallow melts in easily and leaves skin soft and supple. It naturally carries vitamins A, D, E, and K, and has been used on skin for centuries.",
  },
  {
    name: "Organic mango butter",
    note: "Deeply moisturizes dry skin and supports the skin barrier. Comforting on skin that feels dry and tight, and it gives the whipped tallow its creamy structure. It carries almost no scent of its own, so it leaves the blend on top to do the talking.",
  },
  {
    name: "Organic jojoba oil",
    note: "Native to the Sonoran Desert. Sebum-like balance: it mimics skin's natural oils, so it feels light and absorbs easily. Softens and locks in moisture over damp skin. Rich in vitamin E. Comforting on skin that feels dry and tight.",
  },
  {
    name: "Squalane",
    note: "Plant-derived, from olives, and the stable form of squalene, which skin already makes for itself. Lightweight hydration, locks in moisture and helps limit water loss without leaving a greasy film. Provides barrier support and keeps skin comfortable. Softens and smooths, so dry, rough or tight skin feels softer and more supple.",
  },
];

/** The rollers are jojoba alone, so the balm-specific clause is dropped. */
const ROLLER_BASE_NOTES = [
  {
    name: "Organic jojoba oil",
    note: "Native to the Sonoran Desert. Jojoba is a liquid wax and the closest match to skin's natural oils found in any plant, so it sinks in easily and feels right at home on skin. Lightweight and naturally rich in vitamin E, it carries the blend without weighing it down.",
  },
];

/**
 * Every product, listed or not. Nothing outside this file should read
 * it: PRODUCTS, below, is the range the site actually sells.
 */
const ALL_PRODUCTS: Product[] = [
  {
    slug: "floral-balm",
    tag: "The romantic one",
    mood: "Soft, warm and quietly sweet.",
    /* The second shot is Floral's own open jar rather than the shared
       whipped-texture photo: same subject, but it is this jar, lit
       from the left with the shadow leading into it. Cropped to 4:5
       from a 16:9 original, centred on the jar, because the gallery
       is 4:5 and object-cover would otherwise have taken the sides
       off it. Suede and Balanced still use TEXTURE_PHOTO. */
    photos: ["/products/floral-balm-1.jpg", "/products/floral-balm-2.jpg"],
    order: 1,
    format: "balm",
    name: "Floral",
    tagline: "Jasmine, Vanilla & Ylang Ylang",
    priceCents: 2800,
    size: ".88 oz (25 g)",
    description:
      "Floral. Jasmine, vanilla and ylang ylang, warm and properly floral without tipping into sweetness. The vanilla sits underneath rather than on top, which is what keeps it from reading as dessert. The richest of the three, and the one to pick if florals are what you came for.",
    blurb: `${WHIP_LEAD} Jasmine and ylang ylang over vanilla. Floral, never cake.`,
    notes: [
      {
        name: "Organic jasmine absolute",
        note: "Prized in skincare and perfumery for centuries, Jasminum grandiflorum gives the whipped tallow its warm floral heart and a scent that lasts for hours. Jasmine can't be steam-distilled — the heat destroys it — so an absolute is the only honest way to get it, and it costs accordingly. What you're paying for is why this reads as a flower and not as candy.",
      },
      {
        name: "Organic ylang ylang oil",
        note: "Steam-distilled from the flowers of Cananga odorata, ylang ylang adds a creamy sweetness that balances the jasmine and rounds out the blend.",
      },
      {
        name: "Organic vanilla CO2 extract",
        note: "Extracted from cured Vanilla planifolia beans using supercritical CO2, a solvent-free method that preserves the bean's full profile. Naturally contains vanillin, an antioxidant that helps keep the oils fresh, and adds a warm base that lingers after the florals fade.",
      },
    ],
    ingredients: `${TALLOW_BASE}, organic jasmine absolute (Jasminum Grandiflorum), organic ylang ylang oil (Cananga Odorata), organic vanilla CO2 extract (Vanilla Planifolia).`,
    allergens:
      "Contains benzyl benzoate, benzyl salicylate, linalool, farnesol, geraniol and isoeugenol, occurring naturally in the essential oils.",
    howToUse: BALM_HOW_TO_USE,
    swatch: ["#f7f3ec", "#b9a07f"],
    bestFor: "All skin and anyone drawn to florals",
  },
  {
    slug: "suede-balm",
    tag: "The quiet one",
    mood: "Warm, resinous and grounding, like sun-warmed suede.",
    /* Suede's own open jar, same as Floral: cropped to 4:5 from a 16:9
       original, centred on the jar. Balanced is the last one still on
       TEXTURE_PHOTO. */
    photos: ["/products/suede-balm-1.jpg", "/products/suede-balm-2.jpg"],
    order: 2,
    format: "balm",
    name: "Suede",
    tagline: "Frankincense & Myrrh",
    priceCents: 2800,
    size: ".88 oz (25 g)",
    description:
      "Suede. Frankincense and myrrh, dry and softly resinous, with just enough lift to stay easy. The myrrh sits under the frankincense rather than beside it, which is what keeps the resin from going sharp. The most grounding thing we make, and the one to pick if florals are not what you came for.",
    blurb: `${WHIP_LEAD} Frankincense and myrrh, dry and softly resinous, with just enough lift to stay easy. If florals feel cloying to you, start here.`,
    notes: [
      {
        name: "Organic frankincense oil",
        note: "Steam-distilled from the resin of Boswellia carterii, frankincense has been prized in skincare and ritual for thousands of years. Its bright, resinous scent adds clarity to the blend, and it has long been used in traditional skincare for smooth, radiant-looking skin.",
      },
      {
        name: "Organic myrrh oil",
        note: "Steam-distilled from the resin of Commiphora myrrha, myrrh was among the most valued ingredients of ancient Egyptian and Middle Eastern skincare. Warm, earthy, and slightly smoky, it deepens the frankincense and grounds the blend.",
      },
    ],
    ingredients: `${TALLOW_BASE}, organic frankincense oil (Boswellia Carterii), organic myrrh oil (Commiphora Myrrha).`,
    allergens: "Contains limonene, occurring naturally in the essential oils.",
    howToUse: BALM_HOW_TO_USE,
    swatch: ["#f2eee7", "#8a7358"],
    bestFor: "All skin and anyone who likes incense and resin",
  },
  {
    slug: "balanced-balm",
    /* Not in stock yet. Delete this line to put it on sale. */
    unlisted: true,
    photos: ["/products/balanced-balm-1.png", TEXTURE_PHOTO],
    order: 3,
    format: "balm",
    name: "Balanced",
    tagline: "Neroli & Petitgrain",
    priceCents: 2800,
    size: ".88 oz (25 g)",
    description:
      "Balanced. Neroli comes from the blossom and petitgrain from the leaves and twigs of the same tree. Together they read light and green-edged — citrus without the sharpness of peel oils. This is the bright option in a range that otherwise leans rich.",
    blurb: `${WHIP_LEAD} Neroli and petitgrain, both from the bitter orange tree: light, green-edged citrus, easy to wear in daylight. The bright one in the range.`,
    notes: [
      {
        name: "Organic neroli oil",
        note: "Steam-distilled from Citrus aurantium blossoms and long favored for mature skin. Naturally rich in antioxidant compounds, neroli adds a bright floral note and leaves skin looking fresh and radiant.",
      },
      {
        name: "Organic petitgrain oil",
        note: "From the leaves of the same bitter orange tree. Traditionally used for clear, balanced-looking skin, petitgrain adds a crisp, green edge that keeps the blend clean.",
      },
    ],
    ingredients: `${TALLOW_BASE}, organic neroli oil (Citrus Aurantium Amara flower), organic petitgrain oil (Citrus Aurantium Amara leaf).`,
    allergens:
      "Contains linalool, limonene, geraniol and citral, occurring naturally in the essential oils.",
    howToUse: BALM_HOW_TO_USE,
    swatch: ["#f6f4e9", "#a8a56d"],
    bestFor: "All skin and anyone who wants scent kept light",
  },
  {
    slug: "floral-roller",
    /* Not ready to buy yet. Delete this line to put it on sale. */
    comingSoon: true,
    tag: "Wear alone or over the Floral whipped tallow",
    mood: "Soft, warm and quietly sweet.",
    photos: [ROLLER_COMING_SOON_PHOTO.tall],
    cardPhoto: ROLLER_COMING_SOON_PHOTO.wide,
    order: 4,
    format: "roller",
    name: "Floral",
    tagline: "Jasmine, Vanilla & Ylang Ylang",
    priceCents: 2200,
    size: "10 ml",
    description:
      "Floral. Jasmine, ylang ylang and vanilla in organic jojoba. Oil-based fragrance sits closer to the skin than an alcohol perfume and unfolds over the first twenty minutes instead of arriving all at once. Jojoba is the carrier because it is closest to what skin makes itself, so it sinks in rather than sitting on top.",
    notes: [
      {
        name: "Organic jasmine absolute",
        note: "Prized in skincare and perfumery for centuries, Jasminum grandiflorum gives the roller its warm floral heart and a scent that lasts for hours. Jasmine can't be steam-distilled — the heat destroys it — so an absolute is the only honest way to get it, and it costs accordingly. What you're paying for is why this reads as a flower and not as candy.",
      },
      {
        name: "Organic ylang ylang oil",
        note: "Steam-distilled from the flowers of Cananga odorata, ylang ylang adds a creamy sweetness that balances the jasmine and rounds out the blend.",
      },
      {
        name: "Organic vanilla CO2 extract",
        note: "Extracted from cured Vanilla planifolia beans using supercritical CO2, a solvent-free method that preserves the bean's full profile. Naturally contains vanillin, an antioxidant that helps keep the oils fresh, and adds a warm base that lingers after the florals fade.",
      },
    ],
    ingredients: `${ROLLER_BASE}, organic jasmine absolute (Jasminum Grandiflorum), organic ylang ylang oil (Cananga Odorata), organic vanilla CO2 extract (Vanilla Planifolia).`,
    allergens:
      "Contains benzyl benzoate, benzyl salicylate, linalool, farnesol, geraniol and isoeugenol, occurring naturally in the essential oils.",
    howToUse:
      "Roll onto pulse points — wrists, throat, behind the ears. Reapply through the day as you like.",
    swatch: ["#cccedb", "#c2a361"],
    bestFor: "Lush, warm and unhurried",
  },
  {
    slug: "suede-roller",
    /* Not ready to buy yet. Delete this line to put it on sale. */
    comingSoon: true,
    tag: "Wear alone or over the Suede whipped tallow",
    mood: "Warm, resinous and grounding.",
    photos: [ROLLER_COMING_SOON_PHOTO.tall],
    cardPhoto: ROLLER_COMING_SOON_PHOTO.wide,
    order: 5,
    format: "roller",
    name: "Suede",
    tagline: "Frankincense & Myrrh",
    priceCents: 2200,
    size: "10 ml",
    description:
      "Suede. The same two resins as the whipped tallow — frankincense and myrrh — in organic jojoba. Dry, warm and quiet, it stays close to the skin rather than filling a room, which is the point. Deliberately kept to two oils; the blend is stronger for not being softened.",
    notes: [
      {
        name: "Organic frankincense oil",
        note: "Steam-distilled from the resin of Boswellia carterii, frankincense has been prized in skincare and ritual for thousands of years. Its bright, resinous scent adds clarity to the blend, and it has long been used in traditional skincare for smooth, radiant-looking skin.",
      },
      {
        name: "Organic myrrh oil",
        note: "Steam-distilled from the resin of Commiphora myrrha, myrrh was among the most valued ingredients of ancient Egyptian and Middle Eastern skincare. Warm, earthy, and slightly smoky, it deepens the frankincense and grounds the blend.",
      },
    ],
    ingredients: `${ROLLER_BASE}, organic frankincense oil (Boswellia Carterii), organic myrrh oil (Commiphora Myrrha).`,
    allergens: "Contains limonene, occurring naturally in the essential oils.",
    howToUse:
      "Roll onto pulse points — wrists, throat, behind the ears. Warm it in with a fingertip; the resins open up with skin heat. Unisex, and it wears well in cold weather.",
    swatch: ["#cccedb", "#96784f"],
    bestFor: "Quiet, grounded and worn close",
  },
  {
    slug: "balanced-roller",
    /* Not in stock yet. Delete this line to put it on sale. */
    unlisted: true,
    photos: [ROLLER_PHOTO],
    order: 6,
    format: "roller",
    name: "Balanced",
    tagline: "Neroli & Petitgrain",
    priceCents: 2200,
    size: "10 ml",
    description:
      "Balanced. Neroli and petitgrain in organic jojoba — blossom and leaf from the same bitter orange tree. The lightest thing we make, and the one that wears best in warm weather. Neither oil is phototoxic, unlike the peel oils a citrus scent usually reaches for, so it is safe to wear in daylight.",
    notes: [
      {
        name: "Organic neroli oil",
        note: "Steam-distilled from Citrus aurantium blossoms and long favored for mature skin. Naturally rich in antioxidant compounds, neroli adds a bright floral note and leaves skin looking fresh and radiant.",
      },
      {
        name: "Organic petitgrain oil",
        note: "From the leaves of the same bitter orange tree. Traditionally used for clear, balanced-looking skin, petitgrain adds a crisp, green edge that keeps the blend clean.",
      },
    ],
    ingredients: `${ROLLER_BASE}, organic neroli oil (Citrus Aurantium Amara flower), organic petitgrain oil (Citrus Aurantium Amara leaf).`,
    allergens:
      "Contains linalool, limonene, geraniol and citral, occurring naturally in the essential oils.",
    howToUse:
      "Roll onto pulse points — wrists, throat, behind the ears. Lighter than the other two, so it suits daytime and reapplying without it building up. Safe to wear in sun.",
    swatch: ["#cccedb", "#a89a5e"],
    bestFor: "Clear-headed and uncomplicated",
  },
];

/**
 * The case for tallow, shown on the approach page.
 *
 * Client-written copy — keep the wording unless asked to change it. Every
 * line here is composition ("carries vitamins A, D, E and K") or feel
 * ("helping dry, weathered skin feel comfortable again") rather than a claim
 * to treat anything.
 */
/* The four points under Why Tallow on /about, and the four under Why
   Botanicals. Client copy, rewritten against the About page preview:
   shorter than the paragraphs these carried before, because the new
   layout stands them beside the heading rather than under it, in a
   two-by-two that wants a card the eye takes in at once.

   The botanicals titles are the ingredients themselves now, where they
   used to be the benefit -- the benefit is the body. That is the
   client's call: the list is short enough to name. */
export const WHY_TALLOW: { title: string; body: string }[] = [
  {
    title: "Works like your skin's own oils",
    body: "Its fats closely resemble the ones your skin makes, so it melts in and softens without feeling greasy.",
  },
  {
    title: "Helps hold moisture in",
    body: "Its fatty acids help seal in moisture and support your skin's natural barrier.",
  },
  {
    title: "Vitamins your skin knows",
    body: "Grass-fed tallow naturally contains fat-soluble vitamins A, D, E and K.",
  },
  {
    title: "Comforting for dry skin",
    body: "It's rich in CLA and palmitoleic acid, especially comforting for dry or sensitive skin.",
  },
];

export const WHY_BOTANICALS: { title: string; body: string }[] = [
  {
    title: "Organic mango butter",
    body: "Rich, lasting softness, with natural vitamin E.",
  },
  {
    title: "Organic jojoba",
    body: "A light feel that absorbs easily.",
  },
  {
    title: "Olive-derived squalane",
    body: "A silky, weightless finish.",
  },
  {
    title: "Scented with intention",
    body: "Every essential oil in our blends is certified organic. Never synthetic fragrance.",
  },
];

/**
 * The Pair: a blend's whipped tallow and its perfume roller, sold together.
 *
 * Derived rather than written out twice. Everything a set says about
 * the blend — the oils, the allergens, what it is for — belongs to the
 * two products it is made of, so it is read off them here and cannot
 * drift from what their own pages say. Only what is true of the pair
 * alone is written: the price, the two sizes, and the order to use
 * them in.
 *
 * $50 is the two bought separately, to the dollar. The set is a way to
 * buy the blend whole rather than a discount, and the price is the
 * client's.
 *
 * A blend gets a pair only when both halves are on sale, so an
 * unlisted blend brings no set with it and nothing has to be
 * remembered when one is brought back.
 */
const PAIR_PRICE_CENTS = 5000;

function pairFor(name: string, order: number): Product[] {
  const balm = ALL_PRODUCTS.find(
    (p) => p.format === "balm" && p.name === name && !p.unlisted,
  );
  const roller = ALL_PRODUCTS.find(
    (p) => p.format === "roller" && p.name === name && !p.unlisted,
  );
  if (!balm || !roller) return [];

  const slug = `${name.toLowerCase()}-pair`;
  return [
    {
      ...balm,
      slug,
      order,
      format: "set",
      // A pair cannot be bought before both of its halves can.
      comingSoon: balm.comingSoon || roller.comingSoon || undefined,
      tagline: "Whipped tallow and perfume roller, one blend",
      tag: "Gift-ready",
      priceCents: PAIR_PRICE_CENTS,
      size: `${balm.size} + ${roller.size}`,
      description: `${name} in both forms \u2014 the whipped tallow and the perfume roller, blended from the same oils. The whipped tallow goes on skin, the oil goes on pulse points, and the two read as one scent rather than as two.`,
      blurb:
        "Whipped tallow first, scent second. The whipped tallow leaves skin soft and cushioned; the oil carries the same blend in jojoba, with no alcohol and no spray. Better together, and an easy gift.",
      ingredients: `Whipped tallow \u2014 ${balm.ingredients} Perfume roller \u2014 ${roller.ingredients}`,
      howToUse:
        "Whipped tallow first, oil second. Warm a little between your fingers and press it into damp skin. Then roll the oil at the pulse points \u2014 wrists, throat, behind the ears. Patch test both on a small area before first use.",
      photos: [`/products/${slug}-1.jpg`],
    },
  ];
}

const PAIRS: Product[] = [...pairFor("Floral", 10), ...pairFor("Suede", 11)];

/**
 * The range on sale: every product that is not unlisted.
 *
 * Everything on the site goes through this — the grids, the product
 * pages, the cart and the checkout route — so an unlisted product is
 * hidden everywhere at once rather than in each place that renders a
 * card.
 */
export const PRODUCTS: Product[] = [...ALL_PRODUCTS, ...PAIRS].filter(
  (p) => !p.unlisted,
);

/**
 * The blend names a visitor can actually buy, e.g. "Floral".
 *
 * data/ingredients.ts reads this to drop the oils that belong only to
 * a blend that is not on sale, so the ingredients page never points at
 * something the range page does not show.
 */
export const LISTED_BLENDS: string[] = [
  ...new Set(PRODUCTS.map((p) => p.name)),
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

/**
 * Whether a slug can go in the bag and through checkout: it is on the
 * range and not coming soon. The button, the cart and the checkout
 * route all ask this, so they cannot disagree.
 */
export function isForSale(slug: string): boolean {
  const product = getProduct(slug);
  return Boolean(product) && !product!.comingSoon;
}

export function productsByFormat(format: Format): Product[] {
  return PRODUCTS.filter((p) => p.format === format);
}

/**
 * What the product is built on, before any blend goes in.
 *
 * A set is given the balm's base: it holds a jar as well as a bottle,
 * and the jar is the one with a base worth reading. The jojoba the oil
 * is carried in is named in the set's own ingredient list.
 */
export function baseNotesFor(format: Format): { name: string; note: string }[] {
  return format === "roller" ? ROLLER_BASE_NOTES : BALM_BASE_NOTES;
}

export function formatLabel(format: Format): string {
  if (format === "balm") return "Whipped tallow";
  if (format === "roller") return "Perfume roller";
  return "Whipped tallow and perfume roller";
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: CURRENCY.toUpperCase(),
  }).format(cents / 100);
}
