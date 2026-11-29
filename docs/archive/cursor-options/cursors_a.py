"""Render sticker-style cursors (option A) to PNG at 1x and 2x, adding the soft shadow ourselves. macOS `sips` draws the SVG."""
import pathlib
import re
import subprocess
import sys

S = pathlib.Path(sys.argv[1])
dest = pathlib.Path(sys.argv[2])
code = (S / "cursor_options.py").read_text()
head = code[: code.index("# B: sketched")]
stick = (S / "stickers.py").read_text()
io = {}
exec(stick[: stick.index("def sticker(")].replace('work, out, uw_svg = sys.argv[1], sys.argv[2], sys.argv[3]', ""), io)

work = S / "cursor_a"
work.mkdir(exist_ok=True)
scope = {}
argv = sys.argv
sys.argv = ["x", str(work), str(S / "cursors.py")]
exec(head, scope)
sys.argv = argv
p, c, sticker = scope["p"], scope["c"], scope["sticker"]
NAVY, SAGE, WHITE, CORAL = scope["NAVY"], scope["SAGE"], scope["WHITE"], scope["CORAL"]

# The three the preview didn't need
sticker("zoom-out", p(scope["GLASS_HANDLE"], width=3.4) + c(8.2, SAGE, NAVY, 1.8) + p("M9.500 13H16.500", width=1.8),
        p(scope["GLASS_HANDLE"], stroke=WHITE, width=7) + c(8.2, WHITE, WHITE, 5))
MOVE = "M16 3.500L20.500 8.500H17.500V14.500H23.500V11.500L28.500 16L23.500 20.500V17.500H17.500V23.500H20.500L16 28.500L11.500 23.500H14.500V17.500H8.500V20.500L3.500 16L8.500 11.500V14.500H14.500V8.500H11.500Z"
sticker("move", p(MOVE, SAGE, NAVY, 1.3), p(MOVE, WHITE, WHITE, 4.4))
GLASS = "M10 5H22V7.500C22 11.500 18 13.500 18 16C18 18.500 22 20.500 22 24.500V27H10V24.500C10 20.500 14 18.500 14 16C14 13.500 10 11.500 10 7.500Z"
SAND = "M12.500 9.500H19.500L16 13.500ZM12 24.500L16 20.500L20 24.500Z"
sticker("wait", p(GLASS, SAGE, NAVY, 1.4) + p(SAND, CORAL, CORAL, 0.8) + p("M8.500 5H23.500M8.500 27H23.500", width=2.2),
        p(GLASS, WHITE, WHITE, 4.6) + p("M8.500 5H23.500M8.500 27H23.500", stroke=WHITE, width=5))


def blur(a, w, h, r):
    for _ in range(2):
        a = [sum(a[y * w + max(0, min(w - 1, x + d))] for d in range(-r, r + 1)) / (2 * r + 1) for y in range(h) for x in range(w)]
        a = [sum(a[max(0, min(h - 1, y + d)) * w + x] for d in range(-r, r + 1)) / (2 * r + 1) for y in range(h) for x in range(w)]
    return a


for name in ("arrow", "pointer", "grab", "grabbing", "text", "zoom-in", "zoom-out", "move", "wait"):
    svg = (work / f"a-{name}.svg").read_text()
    svg = re.sub(r"<defs>.*?</defs>", "", svg).replace(' filter="url(#s)"', "")
    for scale, suffix in ((1, ""), (2, "@2x")):
        size = 32 * scale
        src = work / f"{name}{suffix}.svg"
        src.write_text(svg.replace('width="32" height="32"', f'width="{size}" height="{size}"'))
        raw = work / f"{name}{suffix}.raw.png"
        subprocess.run(["sips", "-s", "format", "png", str(src), "--out", str(raw)], check=True, capture_output=True)
        w, h, px = io["read_png"](str(raw))
        assert (w, h) == (size, size), (name, w, h)
        drop = round(1.1 * scale)
        alpha = [px[(y - drop) * w + x][3] / 255 if y >= drop else 0 for y in range(h) for x in range(w)]
        shade = blur(alpha, w, h, scale)
        out = []
        for (r, g, b, a), s in zip(px, shade):
            top, under = a / 255, s * 0.4
            total = top + under * (1 - top)
            mix = lambda v, base: round((v * top + base * under * (1 - top)) / total) if total else 0
            out.append((mix(r, 3), mix(g, 40), mix(b, 64), round(total * 255)))
        io["write_png"](str(dest / f"{name}{suffix}.png"), w, h, out)
    print(name, "ok")
