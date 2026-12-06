#!/usr/bin/env python3
"""Square an ingredient photograph for the ingredients page.

The page renders these square at 160px, so anything not square gets cropped
by the browser at whatever the layout decides. Better to choose the crop
here, from the middle, where the subject is.

Some of the sources arrive with a white margin baked into the file. Left in,
it renders as a pale frame around a dark photograph. The margin fades into
the image over a few pixels, so the edge is found with a strict threshold
and then inset further, otherwise a fringe survives on one side.

Usage: frame-ingredient.py SOURCE DEST
"""
import sys
from PIL import Image

OUT = 800
DARK = 200      # a pixel this bright or darker is photograph, not margin
INSET = 6       # extra pixels dropped, to clear the fade
MARGIN_AT = 240  # corners brighter than this mean there is a margin to cut


def main(src, dst):
    im = Image.open(src).convert("RGB")
    w, h = im.size
    px = im.load()

    corners = [px[0, 0], px[w - 1, 0], px[0, h - 1], px[w - 1, h - 1]]
    has_margin = all(sum(c) / 3 > MARGIN_AT for c in corners)

    if has_margin:
        def dark(x, y):
            r, g, b = px[x, y]
            return (r + g + b) / 3 < DARK

        xs = [x for x in range(w) if any(dark(x, y) for y in range(0, h, 2))]
        ys = [y for y in range(h) if any(dark(x, y) for x in range(0, w, 2))]
        if not xs or not ys:
            raise SystemExit(f"{src}: looks blank once the margin is removed")
        x0, x1 = min(xs) + INSET, max(xs) - INSET
        y0, y1 = min(ys) + INSET, max(ys) - INSET
    else:
        x0, y0, x1, y1 = 0, 0, w - 1, h - 1

    side = min(x1 - x0 + 1, y1 - y0 + 1)
    cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
    left, top = cx - side // 2, cy - side // 2
    out = im.crop((left, top, left + side, top + side)).resize(
        (OUT, OUT), Image.LANCZOS
    )
    out.save(dst, quality=84, optimize=True, progressive=True)

    chk = Image.open(dst).convert("RGB").load()
    worst = max(sum(chk[x, y]) / 3 for x, y in
                ((0, 0), (OUT - 1, 0), (0, OUT - 1), (OUT - 1, OUT - 1)))
    note = "margin cut, " if has_margin else ""
    print(f"{dst}: {w}x{h} -> {side}x{side} -> {OUT}x{OUT} "
          f"({note}brightest corner {worst:.0f})")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    main(sys.argv[1], sys.argv[2])
