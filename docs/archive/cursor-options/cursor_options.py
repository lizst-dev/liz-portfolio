"""Draw three vector cursor sets (SVG, 32 x 32) plus a recolored pixel set, for side-by-side preview."""
import pathlib
import sys

out = pathlib.Path(sys.argv[1])
pixel_src = pathlib.Path(sys.argv[2]).read_text()
out.mkdir(parents=True, exist_ok=True)

NAVY, INK, CORAL, SAGE, MAUVE, GREY, WHITE, WOOD = "#033f63", "#10232f", "#f87666", "#b4c4ae", "#7d4e57", "#a2abab", "#ffffff", "#ecd9b6"

ARROW = "M5 3V25L10.6 19.9L14.4 28.2L19.2 26.1L15.4 18.1L23.4 17.6Z"
POINTER = "M11 18V6.2a2.2 2.2 0 0 1 4.4 0V13.6a2 2 0 0 1 4 0v.9a2 2 0 0 1 4 0v1.1a1.9 1.9 0 0 1 3.8 0V21c0 4.8-3.4 8.2-8.2 8.2h-1.6c-3 0-4.8-1.2-6.5-3.6L6.2 19.8c-1.1-1.7 1-3.5 2.5-2.1L11 20Z"
POINTER_LINES = "M15.4 13.6V18.5M19.4 14.5V18.5M23.4 15.6V19"
GRAB = "M9.2 17.5V9.6a2 2 0 0 1 4 0V7a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v2.6a1.9 1.9 0 0 1 3.8 0V21c0 4.8-3.4 8.2-8.2 8.2h-1.2c-3 0-4.7-1.2-6.3-3.5L5.4 20.2c-1.1-1.8 1-3.4 2.5-2.1L9.2 19.5Z"
GRAB_LINES = "M13.2 9.6V16M17.2 8V16M21.2 10.6V16.5"
FIST = "M9.2 19V14.6a2 2 0 0 1 4 0v-1.4a2 2 0 0 1 4 0v.5a2 2 0 0 1 4 0v1.2a1.9 1.9 0 0 1 3.8 0V21.5c0 4.5-3.4 7.7-8.2 7.7h-1.2c-3 0-4.7-1.2-6.3-3.5L7 21.6c-.9-2 .6-3.4 2.2-2.6Z"
FIST_LINES = "M13.2 14.6V18M17.2 13.7V18M21.2 14.9V18.5"
TEXT = "M11.5 5.5C14 5.500 16 6.400 16 8.200C16 6.400 18 5.500 20.500 5.500M16 8.2V23.800M11.500 26.500C14 26.500 16 25.600 16 23.800C16 25.600 18 26.500 20.500 26.500M13 16H19"
GLASS_HANDLE = "M18.600 18.600L26.500 26.500"
PLUS = "M9.500 13H16.500M13 9.500V16.500"

HOT = {"arrow": (5, 3), "pointer": (13, 4), "grab": (16, 16), "grabbing": (16, 17), "text": (16, 16), "zoom-in": (13, 13)}


def p(d, fill="none", stroke=NAVY, width=1.6, extra=""):
    return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round" {extra}/>'


def c(r, fill="none", stroke=NAVY, width=1.6):
    return f'<circle cx="13" cy="13" r="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{width}"/>'


def svg(body, defs=""):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">{defs}{body}</svg>'


def save(prefix, name, body, defs=""):
    (out / f"{prefix}-{name}.svg").write_text(svg(body, defs))


# A: die-cut stickers (white edge, soft shadow, palette fills)
SHADOW = '<defs><filter id="s" x="-40%" y="-40%" width="180%" height="190%"><feDropShadow dx="0" dy="1.1" stdDeviation="0.9" flood-color="#032840" flood-opacity="0.4"/></filter></defs>'


def sticker(name, shapes, edge):
    save("a", name, f'<g filter="url(#s)">{edge}</g>{shapes}', SHADOW)


for name, d, lines, fill in (("arrow", ARROW, "", CORAL), ("pointer", POINTER, POINTER_LINES, SAGE), ("grab", GRAB, GRAB_LINES, SAGE), ("grabbing", FIST, FIST_LINES, SAGE)):
    sticker(name, p(d, fill, NAVY, 1.3) + (p(lines, width=1.2) if lines else ""), p(d, WHITE, WHITE, 4.6))
sticker("text", p(TEXT, stroke=NAVY, width=1.8), p(TEXT, stroke=WHITE, width=4.8))
sticker("zoom-in", p(GLASS_HANDLE, width=3.4) + c(8.2, SAGE, NAVY, 1.8) + p(PLUS, width=1.8), p(GLASS_HANDLE, stroke=WHITE, width=7) + c(8.2, WHITE, WHITE, 5))

# B: sketched, like the drawings: a wobbly pencil line with a second fainter pass
WOBBLE = ('<defs><filter id="w" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.32" numOctaves="2" seed="4"/>'
          '<feDisplacementMap in="SourceGraphic" scale="1.5" xChannelSelector="R" yChannelSelector="G"/></filter></defs>')


def sketch(name, d, lines, color, base=None):
    base = base if base is not None else p(d, WHITE, WHITE, 4)
    strokes = p(d, stroke=color, width=1.7) + (p(lines, stroke=color, width=1.4) if lines else "")
    second = f'<g transform="translate(0.7 0.5)" opacity="0.5">{p(d, stroke=color, width=0.9)}</g>'
    save("b", name, f'{base}<g filter="url(#w)">{strokes}{second}</g>', WOBBLE)


sketch("arrow", ARROW, "", NAVY)
sketch("pointer", POINTER, POINTER_LINES, MAUVE)
sketch("grab", GRAB, GRAB_LINES, MAUVE)
sketch("grabbing", FIST, FIST_LINES, MAUVE)
sketch("text", TEXT, "", NAVY, p(TEXT, stroke=WHITE, width=4.4))
sketch("zoom-in", GLASS_HANDLE + "M13 4.800a8.200 8.200 0 1 1 -0.100 0Z" + PLUS, "", NAVY, p(GLASS_HANDLE, stroke=WHITE, width=5) + c(8.2, WHITE, WHITE, 4))

# C: drafting desk: a pencil for the arrow, clean white tools with a navy line
tip, wood, body, band, rubber = "M3 3L7.2 4.5L4.5 7.2Z", "M3 3L13 6.8L6.8 13Z", "M13 6.8L24.2 18L18 24.2L6.8 13Z", "M24.2 18L26.2 20L20 26.2L18 24.2Z", "M26.2 20L28.4 22.2a2.6 2.6 0 0 1 0 3.7l-2.5 2.5a2.6 2.6 0 0 1 -3.7 0L20 26.2Z"
whole = "M3 3L13 6.8L28.4 22.2a2.6 2.6 0 0 1 0 3.7l-2.5 2.5a2.6 2.6 0 0 1 -3.7 0L6.8 13Z"
save("c", "arrow", p(whole, WHITE, WHITE, 3.8) + p(wood, WOOD, NAVY, 1.1) + p(body, CORAL, NAVY, 1.1) + p(band, GREY, NAVY, 1.1) + p(rubber, MAUVE, NAVY, 1.1) + p(tip, INK, INK, 0.8) + p("M10 10L21 21", stroke=WHITE, width=1, extra='opacity="0.55"'))
for name, d, lines in (("pointer", POINTER, POINTER_LINES), ("grab", GRAB, GRAB_LINES), ("grabbing", FIST, FIST_LINES)):
    save("c", name, p(d, WHITE, WHITE, 3.8) + p(d, WHITE, NAVY, 1.7) + p(lines, width=1.3) + p("M12.5 25.500H21.500", stroke=CORAL, width=2.4))
save("c", "text", p(TEXT, stroke=WHITE, width=4.4) + p(TEXT, width=1.6) + p("M16 12V20", stroke=CORAL, width=1.6))
save("c", "zoom-in", p(GLASS_HANDLE, stroke=WHITE, width=6) + c(8.2, WHITE, WHITE, 4.4) + p(GLASS_HANDLE, stroke=CORAL, width=3.4) + c(8.2, WHITE, NAVY, 1.8) + p(PLUS, width=1.6))

# D: the current pixel shapes, filled with palette colors
head = pixel_src[: pixel_src.index("for name, ((hx, hy), art) in ART.items():")]
tail = pixel_src[pixel_src.index("for name, ((hx, hy), art) in ART.items():") :]
for name, fill in (("arrow", (248, 118, 102)), ("pointer", (180, 196, 174)), ("grab", (180, 196, 174)), ("grabbing", (180, 196, 174)), ("text", (255, 255, 255)), ("zoom-in", (180, 196, 174))):
    scope = {}
    sys.argv = ["x", str(out)]
    exec(head, scope)
    scope["ART"] = {name: scope["ART"][name]}
    scope["COLORS"] = {"#": (3, 63, 99, 255), "o": (*fill, 255), "h": (255, 255, 255, 255), ".": (0, 0, 0, 0)}
    write = scope["png"]
    scope["png"] = lambda path, rows, scale, write=write: write(path.replace(f"/{name}", f"/d-{name}"), rows, scale)
    exec(tail, scope)
print(HOT)
