/**
 * Sea spray behind Talk with Six: a wave breaking behind the two cards
 * at the top, and the mist it throws hanging over the rest of the page.
 *
 * Two pieces, because they cover two different heights.
 *
 *   SprayWave  sits behind the card row only and is sized to it. It is
 *              the client's wave: a barrel standing up and pitching
 *              over, shot side on. It runs 6rem past the foot of the
 *              row, and both its ends are masked soft: in from the
 *              paper at the top, out into the mist at the foot, so
 *              there is no line where it starts or stops.
 *
 *   SprayMist  fills the whole block, edge to edge and down to the
 *              footer. It holds the colour the wave fades into for its
 *              first stretch, then lightens toward the footer, with soft
 *              billows so it reads as air rather than a flat fill.
 *
 * The wave is a video, public/talk/wave.mp4: 1152x648, no audio,
 * 10 seconds. The client's clip is five seconds of a slow push in,
 * which would cut hard at the loop; this is that clip followed by
 * itself reversed, so the loop has no seam. object-cover anchored to
 * the bottom keeps the barrel in frame at any shape of row, from a
 * wide desktop band to the tall stack on a phone.
 *
 * The water is far darker than the painted spray it replaced, so a
 * thin veil sits over it and the cards above it were firmed from 68%
 * white to 84%. Both figures are measured against the whole loop --
 * see the note on the veil.
 *
 * A reader who has asked for less motion gets the poster frame as a
 * still, in place of the video, and the drifting mist stops. The
 * poster and the still are the same file, so that costs no second
 * download either way.
 *
 * Decoration: aria-hidden, no content.
 */

/** The colour the wave fades into, and the mist starts at. */
const MIST = "#a9c9d4";

/**
 * The wave's two soft edges, as a mask, so it fades into whatever is
 * behind it rather than into a colour that has to match: in from the
 * paper over its first 5rem, out into the mist over its last 12rem.
 */
const WAVE_FADE =
  "linear-gradient(to bottom, transparent 0, #000 5rem, #000 calc(100% - 12rem), transparent 100%)";

/**
 * Drops for the drifting field in the mist: [x, y, radius, alpha]
 * inside one square tile, scattered by a seeded random draw. A single
 * repeated dot reads as a lattice on the plain mist; a tile of
 * scattered ones of different sizes does not, at this tile size.
 *
 * There used to be a second, denser field over the wave. The video
 * throws its own spray, so it is gone.
 */
type Drop = [number, number, number, number];

const MIST_DROPS: Drop[] = [
  [4, 113, 0.9, 0.82],
  [244, 196, 1.7, 0.64],
  [41, 293, 1.3, 0.77],
  [142, 176, 0.8, 0.62],
  [213, 64, 0.8, 0.75],
  [9, 34, 1.2, 0.67],
  [290, 100, 1.1, 0.57],
  [71, 218, 1.3, 0.54],
  [219, 112, 0.7, 0.8],
  [307, 159, 1.7, 0.51],
];

function dropTile(drops: Drop[]) {
  return drops
    .map(
      ([x, y, r, a]) =>
        `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,${a}) ${r}px, rgba(255,255,255,0) ${r * 2.4}px)`,
    )
    .join(", ");
}

/**
 * A drifting field of drops. The mask sits on the outer layer, which
 * stays put, and the tile moves inside it: a mask on the moving layer
 * would travel with it and jump back when the loop restarts. The inner
 * layer overhangs by one tile on every side, which is exactly the
 * distance the keyframes move it.
 */
function DropField({
  drops,
  tile,
  mask,
  className,
}: {
  drops: Drop[];
  tile: number;
  mask: string;
  className: string;
}) {
  return (
    <div
      className="absolute inset-0"
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      <div
        className={`absolute mix-blend-screen ${className}`}
        style={{
          inset: -tile,
          backgroundImage: dropTile(drops),
          backgroundSize: `${tile}px ${tile}px`,
        }}
      />
    </div>
  );
}

export function SprayWave() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -bottom-24 overflow-hidden"
      style={{ maskImage: WAVE_FADE, WebkitMaskImage: WAVE_FADE }}
    >
      <video
        src="/talk/wave.mp4"
        poster="/talk/wave-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover object-bottom motion-reduce:hidden"
      />

      {/* The still for a reader who has asked for less motion. Same
          file as the poster, so the video's own poster request covers
          it and nothing is downloaded twice. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/talk/wave-poster.jpg"
        alt=""
        decoding="async"
        className="absolute inset-0 hidden h-full w-full object-cover object-bottom motion-reduce:block"
      />

      {/* The veil. 0.12 is as thin as it goes: the type on the cards
          is measured against the ten seconds of the loop at 390 and
          1280, and the worst any of it reaches is 7.17:1 at 1280 and
          7.27 at 390, both of them ink-soft on the On the Horizon
          card where the shadowed water runs under it. Thinner than
          this and ink-soft drops under the 7:1 the site holds to.
          The cards carry the other half of that: bg-white/84, up
          from /68, which buys more of the wave than a heavier veil
          would. */}
      <div className="absolute inset-0 bg-[rgba(238,243,246,0.12)]" />
    </div>
  );
}

export function SprayMist() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* The base. In from the paper over the same 5rem the wave
          fades in over, flat at the mist colour for the stretch the
          wave covers on every screen size, then lightening toward the
          footer. */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(to bottom, var(--color-paper) 0, ${MIST} 5rem, ${MIST} 36%, #cfe2e8 66%, #ebf2f5 100%)`,
        }}
      />

      {/* Billows: soft banks of brighter mist and one cooler shadow. */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            "radial-gradient(60% 12% at 20% 42%, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0) 70%)",
            "radial-gradient(48% 10% at 82% 56%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0) 70%)",
            "radial-gradient(56% 12% at 36% 74%, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 70%)",
            "radial-gradient(50% 10% at 70% 88%, rgba(110,150,170,0.16) 0%, rgba(110,150,170,0) 70%)",
          ].join(", "),
        }}
      />

      {/* Drops hanging in the mist below the wave, slower and sparser
          than the ones on it, thinning out toward the footer. */}
      <DropField
        drops={MIST_DROPS}
        tile={330}
        mask="linear-gradient(to bottom, #000 0%, #000 40%, transparent 70%)"
        className="opacity-50 blur-[0.5px] motion-safe:animate-spray-mist"
      />
    </div>
  );
}
