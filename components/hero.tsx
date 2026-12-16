import Link from "next/link";

/**
 * The homepage hero, at every width: a full-bleed media panel with one
 * button centered in it, then the headline and the strapline beneath.
 *
 * The panel is taller in proportion on a phone than on a desktop, because
 * 20vh of a tall narrow screen is a deeper block than 20vh of a wide one.
 * 29vh at desktop keeps it reading as an image rather than a band, while
 * leaving the headline beneath it visible without scrolling.
 *
 * Those were 30vh and 44vh before the header moved on top of the panel,
 * then 24vh and 34vh once it had. Merged, the picture carried the bar's
 * height as well as its own and the whole thing had grown into a
 * screenful; the first cut brought the part a visitor actually sees back
 * to roughly what it used to be, and this one takes about another sixth
 * off it.
 *
 * The crop comes off the bottom rather than both edges. The media is
 * anchored at 15% down, so shortening the panel holds the sky and the
 * ridge line where they are and loses the foot of the frame, which is
 * the water — the least of the picture.
 *
 * Drop a file at one of these paths in /public and it is used automatically.
 * Video wins over image; with neither, the panel renders as a warm dark
 * field that picks up the amber of the real jars, which is a deliberate
 * placeholder rather than an accident.
 *
 *     public/hero.mp4     silent, looping, ~6-10 seconds, under about 4 MB
 *     public/hero.jpg     at least 2000px wide, landscape
 *
 * The media is anchored at 15% down rather than centered, which favours
 * the top of the frame. That only bites at desktop width: on a phone the
 * panel is narrower than the image's aspect ratio, so cover crops the
 * sides and shows the full height, and the vertical anchor has nothing
 * to do.
 *
 * A hero video must be muted to autoplay on iOS, and `playsInline` stops it
 * hijacking the screen into fullscreen. Both are set below.
 */

const HERO_VIDEO: string | null = null; // e.g. "/hero.mp4"
const HERO_IMAGE: string | null = "/hero.jpg";

export function Hero() {
  return (
    <section>
      {/* Full-bleed, and pulled up under the header: the negative margin
          is exactly the bar's height (h-16, h-20 from sm), so the
          picture starts at the very top of the window and the header
          floats on it rather than sitting in a white strip above it.
          The same amount is added back to the panel's height, so the
          vh figure describes the picture a visitor sees rather than the
          panel, half of which is behind the bar.

          The floors matter as much as the vh: a short landscape window
          falls back to min-h, and these are set so the visible strip
          below the bar never drops under about 136px on a phone or
          212px on a desktop. */}
      <div className="relative -mt-24 h-[calc(20vh+6rem)] min-h-[232px] w-full overflow-hidden bg-ink sm:-mt-[7.5rem] sm:h-[calc(20vh+7.5rem)] sm:min-h-[256px] md:h-[calc(29vh+7.5rem)] md:min-h-[332px]">
        {HERO_VIDEO ? (
          <video
            className="absolute inset-0 h-full w-full object-cover object-[50%_15%]"
            src={HERO_VIDEO}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
        ) : HERO_IMAGE ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="absolute inset-0 h-full w-full object-cover object-[50%_15%]"
            src={HERO_IMAGE}
            alt=""
          />
        ) : (
          // Placeholder: the amber of the jars against near-black, so the
          // slot reads as considered until real footage lands.
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(120% 90% at 50% 18%, #6b4a2a 0%, #2a1c12 46%, #14100c 100%)",
            }}
          />
        )}

        {/* Scrim: keeps the button legible over whatever ends up behind it. */}
        <div className="absolute inset-0 bg-black/25" aria-hidden="true" />

        {/* The padding matches the header height, so the button is
            centred in the picture a visitor can actually see rather
            than in the panel, which now runs up behind the bar.

            The label is the brand's own blackletter, Cloister Black,
            the same face as the wordmark in the bar above it. One
            word: the pill is the only button on the picture, so
            "the range" was saying what the destination already says.

            Cloister Black is drawn small on its body, so 24px here
            (28 from md) stands at about the height the 15px Permanent
            Marker did. leading-none keeps the descender of the p from
            pushing the text off centre in the pill, and the extra
            tracking in .font-cloister opens up a face that is
            otherwise a picket fence of vertical strokes. */}
        <div className="absolute inset-0 flex items-center justify-center pt-24 sm:pt-[7.5rem]">
          <Link
            href="/products"
            className="font-cloister rounded-full border border-white/70 bg-ink/40 px-10 py-3.5 text-2xl leading-none text-white backdrop-blur-sm transition-colors active:bg-white active:text-ink md:px-12 md:py-4 md:text-[28px] md:hover:bg-white md:hover:text-ink"
          >
            Shop
          </Link>
        </div>

        {/* The header watches this to know when the photograph has
            scrolled out from under it and the bar has to turn solid.
            Nothing is drawn: it marks the bottom edge of the panel. */}
        <div
          data-hero-end
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px"
        />
      </div>

      {/* Tight to the picture on purpose: pt-4/pt-6 where this was
          pt-10/pt-16. The headline is the caption to the photograph
          above it rather than the start of a separate block, and 64px
          of paper between the two read as a gap to be closed. */}
      <div className="wrap pb-6 pt-4 md:pb-8 md:pt-6">
        {/* One row, two blocks, bottoms aligned.

            The headline takes the left seven columns and the strapline
            the right four, and lg:items-end puts the foot of the link
            on the foot of "everyday." rather than letting the second
            block hang below the first. That is the whole point of the
            change: the two used to sit on separate rows, which left
            the bottom-left quarter of the band empty.

            Seven of twelve columns is 564px at the lg breakpoint and
            601px at the cap. "Elevated Skincare" sets at 8.41 times
            its font size, so 3.5rem needs 471px and clears both. The
            headline keeps its hard break — it is two lines here by
            design, not by running out of room.

            Below lg the grid does not apply and the two stack, which
            is the arrangement a phone wants anyway. */}
        <div className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-6">
          <div className="lg:col-span-7">
            {/* 2rem below 390px. "Elevated Skincare" sets at 8.41
                times its font size, so a 320px screen's 280px of
                content gives a ceiling of 33px and 2.5rem there puts
                the longer half onto a line of its own — four lines
                instead of two. */}
            <h1 className="text-[2rem] leading-[1.02] min-[390px]:text-[2.5rem] sm:text-5xl lg:text-[3.5rem]">
              {/* Two weights, so the line carries its own hierarchy: the
                claim at 800 in full ink, the qualifier at 500 in a
                softer one. Size and leading live on the h1; the faces
                live on the spans, because .display and .display-soft
                each set their own weight and tracking. */}
              <span className="display text-ink">Elevated Skincare</span>
              {/* Two lines again, and the break is hard at every width so
                it always lands where the weight changes rather than
                wherever the line happens to run out.

                The size goes back to a fixed scale. It was tied to the
                container's width while this had to be one line, which
                is what dragged the headline down to 21px on a phone;
                broken in two it has no reason to be. */}
              <br />
              <span className="display-soft text-ink-faint">
                for the everyday.
              </span>
            </h1>
          </div>

          {/* Stacked, this is tight under the headline, the same move
              as the headline being tight under the picture. The
              descender on "everyday." eats into the gap as well, so
              the measured space is smaller than the margin says. In
              the row it has no top margin at all: the bottoms are
              what line up. */}
          <div className="mt-3 lg:col-span-4 lg:col-start-9 lg:mt-0">
            {/* Client-written. One paragraph rather than two hard
                lines, so it reflows inside whatever width the column
                gives.

                It is set in Permanent Marker, the same felt-tip hand
                as the footer's columns, at the 18px it had in Inter.
                The headline above it and the "Why SIX?" link below it
                keep the brand's faces: the hand carries the one
                sentence, not the block.

                The link read "Why tallow?" until the About page grew
                past tallow. It goes to /about, which argues the whole
                brand — the short list, the small batches, the
                botanicals — and tallow is only the first section of
                it. "Why SIX?" is what the page actually answers. The
                About page's own "Why Tallow" heading stays as it is:
                that section really is about tallow, and it is paired
                with "Why Botanicals" underneath.

                The link itself is set in Cloister Black, the brand's
                blackletter, as the Shop button on the picture above
                now is. The face is drawn small on its body, so 22px
                stands at about the height the 14px Inter did; the
                arrow beside it stays in Inter at the link's own size,
                and leading-none keeps the two on the same centre
                line. */}
            <p className="font-marker text-lg leading-relaxed text-ink-soft">
              Natural ingredients, chosen for what they do. No fillers, no
              synthetic bulk.
            </p>

            {/* The arrow nudges on hover. Transform only, so it costs
                no layout and the link's hit area does not move. */}
            <Link
              href="/about"
              className="group mt-5 inline-flex items-center gap-2 text-sm text-ink-soft transition-colors hover:text-ink lg:mt-3"
            >
              {/* Two faces in one link, at the client's direction:
                  "Why" in Permanent Marker, the felt-tip hand the
                  strapline and the paragraph above use, and SIX left
                  in Cloister Black, the brand's own blackletter. The
                  sizes are set to match optically rather than
                  numerically — Cloister Black is drawn small on its
                  body, so 22px there stands at about the height 15px
                  of Permanent Marker does — and the underline is
                  carried by the wrapper so it runs under both. */}
              <span className="inline-flex items-baseline gap-1.5 leading-none underline underline-offset-4">
                <span className="font-marker text-[15px]">Why</span>
                <span className="font-cloister text-[22px]">SIX?</span>
              </span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
