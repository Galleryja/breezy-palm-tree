# Reference

Layouts and treatments worth borrowing from. Nothing in here is built or
shipped — it is a parking spot for ideas, so that a good one is not lost
between the moment it is found and the moment there is time to build it.

## key-ingredients-grid.webp

A four-across "Key Ingredients" row from another site, kept as a reference
for a possible product-page section.

What makes it work:

- **One circular photo per ingredient.** Round crops, all the same size,
  evenly spaced. The photos carry the row; the text underneath is short
  enough to stay out of their way.
- **Each photo is the ingredient itself, not the product.** Whipped butter,
  an oil drop, a lavender field, cut lemons. Literal, unstyled, close up.
- **Eyebrow over a serif headline.** A letter-spaced all-caps line
  ("WHIPPED TALLOW MOISTURIZER") above a large serif title with a full stop
  ("KEY INGREDIENTS."). Six already has both of those type roles.
- **Two lines of copy per ingredient, nine or ten words.** "Lightweight
  moisture that soaks in fast." Each one says what the ingredient does, in
  plain language, and stops.

Where it would go: the balm product page, under the description and above
the full ingredient list — a visual lead-in to /ingredients rather than a
replacement for it.

What would have to change before building it:

- The example uses a mono typeface for its body copy. Six's body face is
  the sans; mono is reserved for the `.label` eyebrows.
- "Moisturizes and softens skin" is the kind of claim Six already makes.
  "A calming scent" is not — see the verb rules at the top of
  `data/ingredients.ts`. Any copy here has to be a restatement of what
  `data/ingredients.ts` already says, so the two cannot drift.
- Four photos of this quality would need to be shot or licensed. Six has
  one usable ingredient photo per material today, and they are rectangular
  — a round crop needs the subject centred.
