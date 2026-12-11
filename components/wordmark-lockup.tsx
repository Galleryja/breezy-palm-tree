import { Wordmark } from "@/components/wordmark";

/**
 * The Six wordmark with TALLOW set underneath it, and a small amount of
 * motion in both.
 *
 * The mark drifts about two pixels on a seven-second cycle. TALLOW is
 * set letter by letter and each letter runs the same short rise on a
 * staggered delay, so the word reads as one wave passing along it. Both
 * animations are behind motion-safe:, so the lockup is still for a
 * visitor whose system asks for reduced motion, and both are defined in
 * app/globals.css.
 *
 * The letters are laid out with justify-between across the width the
 * mark sets, rather than with a fixed tracking value. That is what
 * keeps TALLOW exactly as wide as SIX at every size, including the two
 * different sizes the header uses, without a magic letter-spacing
 * number per breakpoint.
 */
const TALLOW = ["T", "A", "L", "L", "O", "W"];

export function WordmarkLockup({
  className = "",
  markClassName = "h-8 w-auto sm:h-11",
  /** Accessible name for the whole lockup. */
  title = "Six Tallow",
}: {
  className?: string;
  markClassName?: string;
  title?: string;
}) {
  return (
    <span className={`inline-flex flex-col items-stretch ${className}`}>
      <Wordmark
        className={`${markClassName} motion-safe:animate-mark-float`}
        title={title}
      />

      {/* aria-hidden, and the name of the lockup lives on the mark
          above: split into six elements this would otherwise be
          announced letter by letter, and the word is already in the
          mark's label. */}
      <span
        aria-hidden="true"
        className="mt-0.5 flex justify-between px-[3%] label text-[0.5rem] leading-none text-ink-soft sm:mt-1 sm:text-[0.62rem]"
      >
        {TALLOW.map((letter, i) => (
          <span
            key={i}
            // inline-block: a transform does nothing to an inline box.
            className="inline-block motion-safe:animate-mark-wave"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            {letter}
          </span>
        ))}
      </span>
    </span>
  );
}
