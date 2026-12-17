/**
 * A slow horizontal band of short claims, for the space between a
 * section's heading and its products.
 *
 * How the loop works: the track holds the same set of phrases twice and
 * animates from 0 to -50% of its own width. At the end of a cycle the
 * second copy sits exactly where the first one started, so the reset is
 * invisible and the band reads as endless. Both copies are required —
 * one would run off and leave a gap, three would land the reset in the
 * wrong place.
 *
 * Accessibility: the visual track is aria-hidden, because a screen
 * reader would otherwise read every phrase twice and the separators
 * with them. The same claims are given once, in a sentence, in the
 * visually hidden paragraph above it.
 *
 * Motion: the animation sits behind motion-safe:, so a visitor who has
 * asked their system for less motion gets the band still, with the
 * first set of phrases in place. Hovering pauses it, so a phrase can be
 * held and read.
 */

/** The separator between phrases. */
const DOT = "✦";

export function BenefitsBand({
  items,
  summary,
  seconds = 26,
  flush = false,
}: {
  /** The phrases, in order. Keep them short: this is a band, not prose. */
  items: string[];
  /** The same claims as one sentence, for screen readers. */
  summary: string;
  /**
   * One full cycle, in seconds.
   *
   * This is a duration, not a speed, so a wider track covers more
   * ground in the same time and travels faster. Two bands on one page
   * at the same duration therefore move at visibly different rates —
   * 2310px and 2718px of track at 26s works out at 44 and 52 pixels a
   * second, about a fifth apart, which reads as a mistake when both
   * are on screen.
   *
   * So each band is given a duration in proportion to its own track:
   * roughly its width in pixels divided by 44. Change the phrases and
   * this wants changing with them.
   */
  seconds?: number;
  /**
   * Edge to edge, with its corners squared off.
   *
   * The band was built to sit inside the reading column, where a
   * rounded card is what the rest of the page does. Run full-bleed
   * under a photograph it is a strip of the page rather than a card in
   * it, and rounded corners there leave four slivers of paper against
   * the picture's own straight edge.
   */
  flush?: boolean;
}) {
  /* One set, rendered twice below. The key is the index rather than the
     phrase, because the two copies repeat every phrase and React needs
     the keys to be unique within each list. */
  function Set({ copy }: { copy: number }) {
    return (
      <div className="flex shrink-0 items-center gap-7 whitespace-nowrap pr-7">
        {items.map((item, index) => (
          <span key={`${copy}-${index}`} className="flex items-center gap-7">
            <span className="label text-[17px] text-[#2B3440]">{item}</span>
            <span aria-hidden="true" className="text-sm text-[#8A96A3]">
              {DOT}
            </span>
          </span>
        ))}
      </div>
    );
  }

  /* Colours as given, rather than the site's own tokens. #E6EBF0 is
     two points off --color-accent-soft (#e6edf4) and #2B3440 is a cool
     slate where the site's ink is warm, so these can be swapped onto
     the palette in one line if the band is kept. The phrases clear AA
     on the ground at 10.5:1; the separator is 2.5:1 and does not need
     to clear it, being aria-hidden decoration. */
  return (
    <div
      className={`group overflow-hidden bg-[#E6EBF0] py-4 ${
        flush ? "" : "rounded-xl"
      }`}
    >
      <p className="sr-only">{summary}</p>
      <div
        aria-hidden="true"
        style={{ animationDuration: `${seconds}s` }}
        className="flex w-max motion-safe:animate-six-band motion-safe:group-hover:[animation-play-state:paused]"
      >
        <Set copy={0} />
        <Set copy={1} />
      </div>
    </div>
  );
}
