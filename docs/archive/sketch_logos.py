"""Redraw the three 'Previously @' logos in a colored-pencil style: wobbly outlines, grain and light hatching.
Standard library only."""
import math
import random
import sys

S = sys.argv[1]
src = open(f"{S}/stickers.py").read()
src = src[: src.index("def sticker(")]
argv = sys.argv
sys.argv = ["x", "", "", ""]
exec(src)
sys.argv = argv

SS = 2  # drawn at twice the output size, then averaged down


def noise(seed, cell):
    """Smooth value noise in -1..1 with features about `cell` pixels across."""
    table = {}

    def at(ix, iy):
        if (ix, iy) not in table:
            table[ix, iy] = random.Random(f"{seed}:{ix}:{iy}").uniform(-1, 1)
        return table[ix, iy]

    def f(x, y):
        gx, gy = x / cell, y / cell
        ix, iy = math.floor(gx), math.floor(gy)
        tx, ty = gx - ix, gy - iy
        tx, ty = tx * tx * (3 - 2 * tx), ty * ty * (3 - 2 * ty)
        top = at(ix, iy) * (1 - tx) + at(ix + 1, iy) * tx
        low = at(ix, iy + 1) * (1 - tx) + at(ix + 1, iy + 1) * tx
        return top * (1 - ty) + low * ty

    return f


def draw(name, out_h, layers):
    """`layers` are (test, color, style) where style gives stroke width and how solid the inside is (in output pixels)."""
    w0, h0, px = read_png(f"public/images/logos/{name}.png")
    out_w = round(w0 * out_h / h0)
    W, H = (out_w + 8) * SS, (out_h + 8) * SS
    scale = h0 / (out_h * SS)

    def source(x, y):
        sx, sy = int((x - 4 * SS) * scale), int((y - 4 * SS) * scale)
        return (*px[sy * w0 + sx], sx, sy) if 0 <= sx < w0 and 0 <= sy < h0 else (0, 0, 0, 0, sx, sy)

    canvas = [(0.0, 0.0, 0.0, 0.0)] * (W * H)  # premultiplied
    for n, (test, color, style) in enumerate(layers):
        wob = style.get("wobble", 1.0) * SS
        dx, dy = noise(f"{name}{n}x", 9 * SS), noise(f"{name}{n}y", 9 * SS)
        mask = bytearray(W * H)
        for y in range(H):
            for x in range(W):
                mask[y * W + x] = 1 if test(source(x + dx(x, y) * wob, y + dy(x, y) * wob)) else 0
        inward = distance(W, H, bytearray(not m for m in mask))
        grain = noise(f"{name}{n}g", 1.3 * SS)
        press = noise(f"{name}{n}p", 7 * SS)
        stroke, fill = style["stroke"] * SS, style["fill"]
        # a second, fainter pass of the outline, slightly off, as when a line is gone over twice
        ex, ey = noise(f"{name}{n}ex", 6 * SS), noise(f"{name}{n}ey", 6 * SS)
        for y in range(H):
            for x in range(W):
                i = y * W + x
                alpha = 0.0
                if mask[i]:
                    edge = inward[i] <= stroke
                    hatch = 0.5 + 0.5 * math.sin((x + y * 1.1 + 2 * SS * press(x, y)) * 2 * math.pi / (3.4 * SS))
                    alpha = 0.97 if edge else fill * (0.72 + 0.28 * hatch)
                j_x, j_y = int(x + ex(x, y) * 1.3 * SS), int(y + ey(x, y) * 1.3 * SS)
                if 0 <= j_x < W and 0 <= j_y < H and mask[j_y * W + j_x] and inward[j_y * W + j_x] <= stroke * 0.7:
                    alpha = max(alpha, 0.5)
                if alpha:
                    alpha *= min(1.0, max(0.0, 0.9 + 0.38 * grain(x, y) + 0.08 * press(x, y)))
                    r, g, b, a = canvas[i]
                    keep = 1 - alpha
                    canvas[i] = (color[0] * alpha + r * keep, color[1] * alpha + g * keep, color[2] * alpha + b * keep, alpha + a * keep)
    ow, oh = W // SS, H // SS
    out = []
    for y in range(oh):
        for x in range(ow):
            block = [canvas[(y * SS + j) * W + x * SS + i] for j in range(SS) for i in range(SS)]
            r, g, b, a = (sum(v[k] for v in block) / len(block) for k in range(4))
            out.append((round(r / a), round(g / a), round(b / a), round(a * 255)) if a > 0.004 else (0, 0, 0, 0))
    write_png(f"public/images/logos/sketch-{name}.png", ow, oh, out)
    print(name, ow, oh)


opaque = lambda p: p[3] > 128
white = lambda p: p[3] > 128 and min(p[:3]) > 185 and 40 < p[4] < 232 and 70 < p[5] < 190  # the letters only, not the shine
blue = lambda p: p[3] > 110 and p[2] > p[0] + 60
grey = lambda p: p[3] > 110 and max(p[:3]) - min(p[:3]) < 30 and p[0] < 160
dark = lambda p: p[3] > 110 and max(p[:3]) < 150

SHAFT = [(150, 366), (260, 345), (370, 312), (470, 276), (560, 236), (650, 190), (740, 138), (815, 88)]
# Short strokes running off the shaft toward the tip, as the barbs do
BARBS = []
for (ax, ay), (bx, by) in zip(SHAFT[2:], SHAFT[3:]):
    for k in (0.0, 0.5):
        x, y = ax + (bx - ax) * k, ay + (by - ay) * k
        BARBS += [((x, y), (x + 62, y - 74)), ((x, y), (x + 96, y - 2))]


def near(p, segments, reach):
    x, y = p[4], p[5]
    for (ax, ay), (bx, by) in segments:
        vx, vy = bx - ax, by - ay
        k = max(0.0, min(1.0, ((x - ax) * vx + (y - ay) * vy) / (vx * vx + vy * vy)))
        if (x - ax - k * vx) ** 2 + (y - ay - k * vy) ** 2 <= reach * reach:
            return True
    return False


# P&G: an outlined, lightly shaded disc with the letters penciled in
draw("pg", 132, [
    (lambda p: opaque(p) and not white(p), (0, 70, 170), {"stroke": 3.4, "fill": 0.26, "wobble": 1.3}),
    (white, (0, 45, 135), {"stroke": 1.6, "fill": 0.9, "wobble": 0.6}),
])
draw("zimmer-biomet", 84, [
    (blue, (16, 118, 190), {"stroke": 2.4, "fill": 0.55, "wobble": 1.0}),
    (grey, (62, 62, 66), {"stroke": 1.6, "fill": 0.78, "wobble": 0.7}),
])
draw("blue-origin", 150, [
    (lambda p: blue(p) and not dark(p), (15, 25, 215), {"stroke": 2.2, "fill": 0.72, "wobble": 0.8}),
    (dark, (28, 28, 34), {"stroke": 2.0, "fill": 0.36, "wobble": 1.2}),
    (lambda p: dark(p) and near(p, list(zip(SHAFT, SHAFT[1:])), 6.5), (16, 16, 20), {"stroke": 3.0, "fill": 0.95, "wobble": 0.7}),
    (lambda p: dark(p) and near(p, BARBS, 2.6), (24, 24, 30), {"stroke": 1.2, "fill": 0.7, "wobble": 1.0}),
])
