/**
 * Sea spray behind Talk with Six: a wave breaking behind the two cards
 * at the top, and the mist it throws hanging over the rest of the page.
 *
 * Two pieces, because they cover two different heights.
 *
 *   SprayWave  sits behind the card row only and is sized to it. It is
 *              a picture: a breaking crest low across the frame, mist
 *              and droplets thrown up and to the right off it, lace
 *              foam on the water under the lip. It runs 6rem past the
 *              foot of the row, and both its ends are masked soft: in
 *              from the paper at the top, out into the mist at the
 *              foot, so there is no line where it starts or stops.
 *
 *   SprayMist  fills the whole block, edge to edge and down to the
 *              footer. It holds the colour the wave fades into for its
 *              first stretch, then lightens toward the footer, with soft
 *              billows so it reads as air rather than a flat fill.
 *
 * The picture is generated, not photographed (scratch script, seeded),
 * and served at three widths from public/talk: 1000, 1600 and 2400px.
 * object-cover, anchored to the bottom, keeps the crest in frame at any
 * shape of row, from a wide desktop band to the tall stack on a phone.
 *
 * Motion, all behind motion-safe: the picture swells very slowly, and
 * two fields of droplets drift up and to the right across it, the way
 * the spray is thrown. A reader who has asked for less motion gets the
 * still picture.
 *
 * Decoration: aria-hidden, alt="", no content.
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
 * Drops for the drifting fields: [x, y, radius, alpha] inside one
 * square tile, scattered by a seeded random draw. A single repeated dot
 * reads as a lattice on the plain mist; a tile of scattered ones of
 * different sizes does not, at these tile sizes.
 */
type Drop = [number, number, number, number];

const WAVE_DROPS: Drop[] = [
  [119, 225, 0.9, 0.92], [123, 119, 0.9, 0.81], [51, 209, 0.9, 0.82],
  [207, 51, 0.6, 0.71], [27, 141, 1.1, 0.84], [14, 156, 1.3, 0.94],
  [171, 193, 1.0, 0.66], [7, 216, 0.9, 0.62], [52, 229, 0.7, 0.61],
  [122, 87, 0.9, 0.89], [136, 63, 1.0, 0.77], [173, 25, 0.9, 0.7],
  [145, 219, 0.6, 0.69], [198, 62, 0.9, 0.61], [148, 200, 0.6, 0.64],
  [78, 102, 0.6, 0.61],
];

const MIST_DROPS: Drop[] = [
  [4, 113, 0.9, 0.82], [244, 196, 1.7, 0.64], [41, 293, 1.3, 0.77],
  [142, 176, 0.8, 0.62], [213, 64, 0.8, 0.75], [9, 34, 1.2, 0.67],
  [290, 100, 1.1, 0.57], [71, 218, 1.3, 0.54], [219, 112, 0.7, 0.8],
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
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/talk/sea-spray-1600.jpg"
        srcSet="/talk/sea-spray-1000.jpg 1000w, /talk/sea-spray-1600.jpg 1600w, /talk/sea-spray-2400.jpg 2400w"
        sizes="100vw"
        alt=""
        decoding="async"
        className="absolute inset-0 h-full w-full origin-bottom object-cover object-bottom motion-safe:animate-spray-swell"
      />

      {/* Droplets drifting off the crest, kept to the spray so they
          do not drift over the water under the lip. */}
      <DropField
        drops={WAVE_DROPS}
        tile={240}
        mask="radial-gradient(70% 45% at 55% 45%, #000 0%, transparent 80%)"
        className="opacity-60 blur-[0.3px] motion-safe:animate-spray-drift"
      />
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
