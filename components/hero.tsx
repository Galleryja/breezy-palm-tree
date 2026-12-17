import Link from "next/link";

/**
 * The homepage hero: one full-bleed media panel with the headline, the
 * line under it, the Shop button and the About link set over the
 * picture itself.
 *
 * It used to be a short band of media with a single button centred on
 * it and the type in a column of paper underneath. The client's own
 * layout puts the type on the picture, so the panel is now deep enough
 * to hold a headline, a line of body and a row of controls — roughly
 * two and a half times what it was — and nothing sits below it.
 *
 * Legibility over a photograph is the whole problem with this
 * arrangement, and it is handled in two places: the type is white, and
 * the scrim under it leans left, where the type is, rather than
 * flattening the whole frame. Below lg the type runs the full width of
 * the panel and the scrim is a vertical one instead. Measured worst
 * case on the painted glyphs, every element clears AAA.
 *
 * Drop a file at one of these paths in /public and it is used automatically.
 * Video wins over image; with neither, the panel renders as a warm dark
 * field that picks up the amber of the real jars, which is a deliberate
 * placeholder rather than an accident.
 *
 *     public/hero.mp4     silent, looping, ~6-10 seconds, under about 4 MB
 *     public/hero.jpg     at least 2000px wide, landscape
 *
 * The media is anchored at 40% down. It was 15% while the panel was a
 * shallow band and the sky was most of what fitted; at this depth the
 * frame holds the ridge and the bay, and favouring the top again would
 * put the horizon through the middle of the headline.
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
          panel, part of which is behind the bar.

          The floors matter as much as the vh: a short landscape window
          falls back to min-h, and these are set so the type always has
          the room it needs — the headline runs to four lines on a
          phone and two from md. */}
      <div className="relative -mt-24 flex h-[calc(66vh+6rem)] min-h-[560px] w-full items-center overflow-hidden bg-ink sm:-mt-[7.5rem] sm:h-[calc(66vh+7.5rem)] sm:min-h-[580px] md:h-[calc(70vh+7.5rem)] md:min-h-[600px]">
        {HERO_VIDEO ? (
          <video
            className="absolute inset-0 h-full w-full object-cover object-[50%_40%]"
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
            className="absolute inset-0 h-full w-full object-cover object-[50%_40%]"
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

        {/* Two scrims, not one, the same arrangement the About page's
            header band uses. Below lg the type runs the full width of
            the panel, so the scrim is vertical and weighted to the
            foot, where the type sits. From lg the type keeps the left
            half and the scrim leans that way, leaving the right of the
            frame open enough to read as a photograph. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/70 to-ink/82 lg:hidden"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden bg-gradient-to-r from-ink/85 via-ink/70 via-45% to-ink/25 lg:block"
        />

        {/* The padding matches the header height, so the block is
            centred in the picture a visitor can actually see rather
            than in the panel, which runs up behind the bar. */}
        <div className="wrap relative w-full pt-24 sm:pt-[7.5rem]">
          <div className="max-w-[34rem] lg:max-w-[44rem]">
            {/* 2rem below 390px: a 320px screen gives 280px of content,
                and the longest word here sets at about 6.2 times its
                font size, so 2.5rem would start hyphenating. */}
            <h1 className="display text-[2rem] leading-[1.06] text-white min-[390px]:text-[2.5rem] sm:text-5xl lg:text-[3.5rem]">
              Natural ingredients, chosen for what they do.
            </h1>

            {/* Client-written, and set as the client's layout has it:
                Inter rather than the Permanent Marker hand the
                strapline carried in the old arrangement. The hand is
                still on the page — the footer's columns and the "Why"
                in the link below — so dropping it here thins it rather
                than losing it. */}
            <p className="mt-4 max-w-[30rem] text-lg leading-relaxed text-white">
              No fillers. No synthetic bulk. Clean.
            </p>

            {/* The button and the link on one row, where the button
                used to be centred in the frame on its own. It keeps
                its own treatment: Cloister Black, the same face as the
                wordmark in the bar above it, outlined in white over a
                little of the picture rather than filled, because it
                sits on a photograph.

                Cloister Black is drawn small on its body, so 24px here
                stands at about the height 15px of Permanent Marker
                does. leading-none keeps the descender of the p from
                pushing the label off centre in the pill, and the extra
                tracking in .font-cloister opens up a face that is
                otherwise a picket fence of vertical strokes. */}
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link
                href="/products"
                className="font-cloister rounded-full border border-white/70 bg-ink/40 px-9 py-3 text-2xl leading-none text-white backdrop-blur-sm transition-colors active:bg-white active:text-ink md:px-10 md:py-3.5 md:hover:bg-white md:hover:text-ink"
              >
                Shop
              </Link>

              {/* The arrow nudges on hover. Transform only, so it costs
                  no layout and the link's hit area does not move.

                  The link read "Why tallow?" until the About page grew
                  past tallow, and the client has kept it at "Why SIX?":
                  that page argues the whole brand — the short list, the
                  small batches, the botanicals — and tallow is only its
                  first section. */}
              <Link
                href="/about"
                className="group inline-flex min-h-11 items-center gap-2 text-sm text-white transition-opacity hover:opacity-80"
              >
                {/* Two faces in one link, at the client's direction:
                    "Why" in Permanent Marker, the felt-tip hand, and
                    SIX left in Cloister Black, the brand's own
                    blackletter. The sizes are set to match optically
                    rather than numerically, and the underline is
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

        {/* The header watches this to know when the photograph has
            scrolled out from under it and the bar has to turn solid.
            Nothing is drawn: it marks the bottom edge of the panel. */}
        <div
          data-hero-end
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px"
        />
      </div>
    </section>
  );
}
