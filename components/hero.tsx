import Link from "next/link";

/**
 * The homepage hero, at every width: a full-bleed media panel with one
 * button centered in it, then the headline and the strapline beneath.
 *
 * The panel is taller in proportion on a phone than on a desktop, because
 * 24vh of a tall narrow screen is a deeper block than 24vh of a wide one.
 * 34vh at desktop keeps it reading as an image rather than a band, while
 * leaving the headline beneath it visible without scrolling.
 *
 * Those were 30vh and 44vh before the header moved on top of the panel.
 * Merged, the picture carried the bar's height as well as its own and
 * the whole thing had grown into a screenful; this brings the part a
 * visitor actually sees back to roughly what it used to be.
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
          visible picture is the size it always was. */}
      <div className="relative -mt-24 h-[calc(24vh+6rem)] min-h-[256px] w-full overflow-hidden bg-ink sm:-mt-[7.5rem] sm:h-[calc(24vh+7.5rem)] sm:min-h-[280px] md:h-[calc(34vh+7.5rem)] md:min-h-[370px]">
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
            than in the panel, which now runs up behind the bar. */}
        <div className="absolute inset-0 flex items-center justify-center pt-24 sm:pt-[7.5rem]">
          <Link
            href="/products"
            className="label rounded-full border border-white/70 bg-ink/40 px-9 py-4 text-sm text-white backdrop-blur-sm transition-colors active:bg-white active:text-ink md:px-11 md:py-5 md:hover:bg-white md:hover:text-ink"
          >
            Shop the range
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
        {/* The headline runs the full width on its own row and the
            strapline sits under it in the right-hand five columns, so
            the asymmetry survives. It used to be the other way round
            — headline in the left seven, strapline beside it — but
            seven of twelve columns is about 590px and
            "Elevated Skincare for the everyday." cannot be one line
            in that at any size worth setting it at. */}
        {/* @container, so the size below can be set as a fraction of
            this element's own width. The obvious unit is vw, but 100vw
            counts the scrollbar on the platforms that still take space
            for one, which would put the line a dozen pixels wider than
            the room it has and break it in two on exactly the machines
            hardest to check. cqw is the container's content box. */}
        <div className="@container">
          <h1 className="leading-[1.02] text-[min(6cqw,3.9rem)]">
            {/* Two weights, so the line carries its own hierarchy:
                the claim at 800 in full ink, the qualifier at 500 in a
                softer one. Size and leading live on the h1; the faces
                live on the spans, because .display and .display-soft
                each set their own weight and tracking.

                No break of any kind now, hard or soft. The string sets
                at 16.08 times its font size, so one line needs a size
                of at most a 16.08th of the width available: 6cqw
                leaves about 3% in hand against that, and the 3.9rem
                cap holds it under the 65.2px ceiling the 1048px
                content box sets from 1088px up.

                The cost is at the other end. At 320px that arithmetic
                gives a 17px headline, which is the size of the body
                copy under it, and the line stops reading as a
                headline well before a phone gets that narrow. One
                line everywhere is what was asked for; a floor on the
                size would buy the headline back and break the line on
                small screens. */}
            <span className="display text-ink">Elevated Skincare</span>{" "}
            <span className="display-soft text-ink-faint">
              for the everyday.
            </span>
          </h1>
        </div>

        <div className="mt-7 lg:mt-9 lg:grid lg:grid-cols-12">
          <div className="lg:col-span-5 lg:col-start-8">
            {/* Client-written. One paragraph rather than two hard
                lines, so it reflows inside whatever width the column
                gives. */}
            <p className="text-lg leading-relaxed text-ink-soft">
              Natural ingredients, chosen for what they do. No fillers, no
              synthetic bulk.
            </p>

            {/* The arrow nudges on hover. Transform only, so it costs
                no layout and the link's hit area does not move. */}
            <Link
              href="/about"
              className="group mt-5 inline-flex items-center gap-2 text-sm text-ink-soft transition-colors hover:text-ink"
            >
              <span className="underline underline-offset-4">Why tallow?</span>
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
