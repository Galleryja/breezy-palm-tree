/**
 * A moving water backdrop, drawn entirely in CSS.
 *
 * No video, no image, nothing to download: gradient layers over a base
 * wash, each drifting at its own speed. The speeds share no common
 * factor, so the composite never lands back where it started.
 *
 * Reading from the bottom up: a base wash, two slow swells that give
 * the water depth, swell lines rolling toward the foot of the page,
 * caustics, two crests that gather and break, two fields of spray, a
 * sun glint, and a cool floor.
 *
 * No seams. Every animation here closes on itself in one of three
 * ways, and the rule is written out in app/globals.css above the
 * keyframes: alternate, symmetric keys, or — for a travelling
 * repeating-gradient — a translation of a whole number of its own
 * periods, in pixels, never a percentage of the viewport.
 *
 * The palette is white, blue and cool grey, kept bright: the darkest
 * point of the water is light enough that the frosted cards on it, and
 * the headings sitting straight on it, stay clear of AA with the site's
 * own ink. That is the constraint the colours are chosen against, not
 * taste — see the measurements in the commit.
 *
 * Motion is behind motion-safe: a reader who has asked for less motion
 * gets the still gradient, which is why the base wash carries the
 * colour and every animated layer only adds highlight.
 *
 * Decoration: aria-hidden, and it renders no content.
 */
export function OceanBackdrop({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* The base. Everything above this is highlight, so with motion
          off the water still reads as water rather than a flat block. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(162deg, #f1f7fa 0%, #d6e9ef 20%, #abd0dc 42%, #8abecf 58%, #a9cfdb 76%, #e7f2f6 100%)",
        }}
      />

      {/* Two slow swells of light, running opposite ways. Oversized and
          inset negatively so no edge of the gradient ever enters the
          frame as the layer drifts. */}
      <div
        className="absolute -inset-1/3 opacity-40 motion-safe:animate-swell"
        style={{
          background:
            "radial-gradient(44% 36% at 26% 30%, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 60%)",
        }}
      />
      <div
        className="absolute -inset-1/3 opacity-60 motion-safe:animate-swell-slow"
        style={{
          background:
            "radial-gradient(58% 50% at 76% 70%, rgba(74,139,163,0.38) 0%, rgba(74,139,163,0) 70%)",
        }}
      />

      {/* Swell lines: long, soft bands rolling down the page, the shape
          water takes before it breaks. Nearly horizontal at 172deg, and
          soft-light so they shade the water rather than paint on it.
          Twice the height of the frame, travelling three whole periods
          of its own tile. */}
      <div
        className="absolute inset-x-0 -top-full h-[300%] opacity-25 mix-blend-soft-light motion-safe:animate-roll"
        style={{
          background:
            "repeating-linear-gradient(172deg, rgba(255,255,255,0) 0px, rgba(255,255,255,0.42) 48px, rgba(255,255,255,0.10) 104px, rgba(42,88,110,0.09) 150px, rgba(255,255,255,0) 210px)",
        }}
      />

      {/* Caustics: the bright ribbons sunlight makes on shallow water.
          Six whole periods of a 104deg tile, so the loop closes. */}
      <div
        className="absolute inset-y-0 -left-1/2 w-[200%] opacity-32 mix-blend-soft-light motion-safe:animate-caustic"
        style={{
          background:
            "repeating-linear-gradient(104deg, rgba(255,255,255,0) 0px, rgba(255,255,255,0.80) 22px, rgba(255,255,255,0) 64px, rgba(255,255,255,0.45) 96px, rgba(255,255,255,0) 150px)",
        }}
      />

      {/* Two crests. Each gathers, goes white along its length, then
          runs out and fades — a wave breaking, not a shape sliding past.
          Blurred, because the edge of real foam is not a gradient stop,
          and screen-blended so they only ever lighten the water. */}
      <div
        className="absolute inset-0 opacity-0 mix-blend-screen blur-[6px] motion-safe:animate-surf"
        style={{
          background:
            "radial-gradient(92% 5% at 30% 72%, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.26) 44%, rgba(255,255,255,0) 78%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-0 mix-blend-screen blur-[7px] motion-safe:animate-surf-late"
        style={{
          background:
            "radial-gradient(86% 4% at 66% 22%, rgba(255,255,255,0.64) 0%, rgba(255,255,255,0.22) 46%, rgba(255,255,255,0) 80%)",
        }}
      />

      {/* Spray. Two dot fields at different grids and different speeds,
          so they never line up into a visible lattice, each masked to
          fade out top and bottom so the mist sits with the crests
          instead of covering the page. Travel is a whole number of each
          field's own background-size, which is what keeps them
          seamless. */}
      <div
        className="absolute -inset-1/4 opacity-22 mix-blend-screen blur-[0.4px] motion-safe:animate-spray"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.75) 0.7px, rgba(255,255,255,0) 1.7px)",
          backgroundSize: "27px 27px",
          maskImage:
            "radial-gradient(70% 46% at 38% 56%, #000 0%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(70% 46% at 38% 56%, #000 0%, transparent 78%)",
        }}
      />
      <div
        className="absolute -inset-1/4 opacity-16 mix-blend-screen blur-[0.6px] motion-safe:animate-spray-far"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.6) 0.9px, rgba(255,255,255,0) 2.2px)",
          backgroundSize: "41px 41px",
          maskImage:
            "radial-gradient(64% 40% at 70% 34%, #000 0%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(64% 40% at 70% 34%, #000 0%, transparent 80%)",
        }}
      />

      {/* Sun glint: one wide diagonal sheen that breathes rather than
          travels, so it reads as glare on the surface. */}
      <div
        className="absolute -inset-1/4 mix-blend-screen motion-safe:animate-glint"
        style={{
          opacity: 0.14,
          background:
            "linear-gradient(82deg, rgba(255,255,255,0) 36%, rgba(255,255,255,0.85) 50%, rgba(255,255,255,0) 64%)",
        }}
      />

      {/* A cool grey settling at the foot, so the water has a floor and
          does not read as a lightbox. Static. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(130,150,164,0.22) 0%, rgba(130,150,164,0) 48%)",
        }}
      />
    </div>
  );
}
