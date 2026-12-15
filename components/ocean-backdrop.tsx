/**
 * A moving water backdrop, drawn entirely in CSS.
 *
 * No video, no image, nothing to download: four gradient layers over a
 * base wash, each drifting at its own speed. The speeds share no common
 * factor, so the composite never lands back where it started and there
 * is no loop seam to catch.
 *
 * The palette is white, blue and cool grey, kept bright: the darkest
 * point of the base wash is light enough that the frosted cards sitting
 * on it stay well clear of AA with the site's own ink. That is the
 * constraint the colours are chosen against, not taste — see the
 * measurements in the commit.
 *
 * Motion is behind motion-safe: a reader who has asked for less motion
 * gets the same still gradient, which is why the base wash carries the
 * colour and the animated layers only add highlight.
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
          off the panel still reads as bright water rather than as a
          flat block. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(158deg, #e8f6fa 0%, #a5dcec 22%, #5fc0dc 46%, #3aa6cc 62%, #74cadf 80%, #d8f0f7 100%)",
        }}
      />

      {/* Two slow swells of light, running opposite ways. Oversized and
          inset negatively so no edge of the gradient ever enters the
          frame as the layer drifts. */}
      <div
        className="absolute -inset-1/3 opacity-55 motion-safe:animate-swell"
        style={{
          background:
            "radial-gradient(44% 36% at 26% 30%, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 60%)",
        }}
      />
      <div
        className="absolute -inset-1/3 opacity-75 motion-safe:animate-swell-slow"
        style={{
          background:
            "radial-gradient(54% 46% at 76% 70%, rgba(32,138,176,0.70) 0%, rgba(32,138,176,0) 68%)",
        }}
      />

      {/* Caustics: the bright ribbons sunlight makes on shallow water.
          A repeating gradient twice the width of the frame, translated
          exactly half its own width, so the loop closes on itself. */}
      <div
        className="absolute inset-y-0 -left-1/2 w-[200%] opacity-70 mix-blend-soft-light motion-safe:animate-caustic"
        style={{
          background:
            "repeating-linear-gradient(104deg, rgba(255,255,255,0) 0px, rgba(255,255,255,0.80) 22px, rgba(255,255,255,0) 64px, rgba(255,255,255,0.45) 96px, rgba(255,255,255,0) 150px)",
        }}
      />

      {/* Sun glint: one wide diagonal sheen that breathes rather than
          travels, so it reads as glare on the surface. */}
      <div
        className="absolute -inset-1/4 mix-blend-screen motion-safe:animate-glint"
        style={{
          opacity: 0.22,
          background:
            "linear-gradient(82deg, rgba(255,255,255,0) 36%, rgba(255,255,255,0.85) 50%, rgba(255,255,255,0) 64%)",
        }}
      />

      {/* A cool grey settling at the foot, so the panel has a floor and
          does not read as a lightbox. Static. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(120,143,160,0.34) 0%, rgba(120,143,160,0) 46%)",
        }}
      />
    </div>
  );
}
