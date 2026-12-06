#!/usr/bin/env python3
"""Frame a jar photograph to 4:5, at a consistent size across the range.

The jars were shot at slightly different distances and angles, so no two
raw frames put the jar on screen at the same size. Normalising on the
jar's WIDTH does not fix it, because the angle changes how much of the lid
ellipse is visible and therefore how wide the jar reads. Height is the
stable dimension and the one the eye compares when two jars sit side by
side on the grid, so that is what is held constant here.

The sources are landscape and the jar is wider than any 4:5 crop of them,
so the frame is the jar with margin and the backdrop repeated above and
below to make up the height. Both edges are smooth sweeps of seamless, so
the repeat is invisible; a crop that cut into the glass would not be.

Usage: frame-jar.py SOURCE DEST
"""
import sys
from PIL import Image

# Jar height as a fraction of frame height. Every jar in the range is
# framed to this, so they are the same size next to each other.
JAR_HEIGHT = 0.55
ASPECT = 0.8          # 4:5 portrait, matching the generated artwork
OUT = (1200, 1500)
DARK = 60             # the jars are near-black; the backdrop is not


def jar_box(im):
    """Bounding box of the jar itself, excluding its much lighter shadow."""
    w, h = im.size
    px = im.load()

    def dark(x, y):
        r, g, b = px[x, y]
        return (r + g + b) / 3 < DARK

    xs = [x for x in range(w) if any(dark(x, y) for y in range(0, h, 3))]
    ys = [y for y in range(h) if any(dark(x, y) for x in range(0, w, 3))]
    if not xs or not ys:
        raise SystemExit("no jar found — is the backdrop darker than DARK?")
    return min(xs), max(xs), min(ys), max(ys)


def main(src, dst):
    im = Image.open(src).convert("RGB")
    w, h = im.size
    x0, x1, y0, y1 = jar_box(im)
    jar_h = y1 - y0 + 1
    cx, cy = (x0 + x1) // 2, (y0 + y1) // 2

    frame_h = int(round(jar_h / JAR_HEIGHT))
    frame_w = int(round(frame_h * ASPECT))
    if frame_w > w:
        raise SystemExit(
            f"{src}: need {frame_w}px of width for this jar size, source has {w}"
        )

    # Columns around the jar, full source height.
    left = max(0, min(w - frame_w, cx - frame_w // 2))
    strip = im.crop((left, 0, left + frame_w, h))

    # Drop the strip onto the canvas so the jar lands dead centre, then
    # grow the backdrop into whatever is left above and below.
    canvas = Image.new("RGB", (frame_w, frame_h))
    dy = frame_h // 2 - cy
    canvas.paste(strip, (0, dy))
    if dy > 0:
        canvas.paste(strip.crop((0, 0, frame_w, 1)).resize((frame_w, dy)), (0, 0))
    below = frame_h - (dy + h)
    if below > 0:
        canvas.paste(
            strip.crop((0, h - 1, frame_w, h)).resize((frame_w, below)),
            (0, dy + h),
        )

    canvas.resize(OUT, Image.LANCZOS).save(
        dst, quality=82, optimize=True, progressive=True
    )
    print(f"{dst}: {w}x{h} -> {frame_w}x{frame_h} -> {OUT[0]}x{OUT[1]}")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    main(sys.argv[1], sys.argv[2])
