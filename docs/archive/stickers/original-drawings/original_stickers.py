"""Original sticker artwork, drawn from scratch as SVG. No logos, wordmarks or third-party images."""
import math
import sys

out = sys.argv[1]
INK = "#2d2330"


def path(d, fill="none", stroke=INK, width=8, extra=""):
    return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round" {extra}/>'


def circle(x, y, r, fill, stroke=INK, width=8):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{width}"/>'


def ellipse(x, y, rx, ry, fill, stroke="none", width=0):
    return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{fill}" stroke="{stroke}" stroke-width="{width}"/>'


def save(name, box, silhouette, art, border=46):
    """`silhouette` shapes are repeated in thick white underneath, which makes the die-cut edge."""
    x, y, w, h = box
    base = "".join(silhouette)
    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="{x} {y} {w} {h}">\n'
        f"<g>{base}</g>\n<g>{''.join(art)}</g>\n</svg>\n"
    )
    open(f"{out}/{name}.svg", "w").write(svg)
    print(name, w, h)


def white(d, width=46, fill="#fff"):
    return path(d, fill, "#fff", width)


def disc(x, y, r):
    return circle(x, y, r + 23, "#fff", "none", 0)


# Husky
head = (
    "M70 40C100 55 135 85 150 105C165 98 182 95 200 95C218 95 235 98 250 105C265 85 300 55 330 40"
    "C345 80 348 130 335 170C350 195 358 225 350 250L372 262C350 272 340 280 335 292L345 308"
    "C320 310 305 315 295 325C270 355 235 370 200 370C165 370 130 355 105 325C95 315 80 310 55 308"
    "L65 292C60 280 50 272 28 262L50 250C42 225 50 195 65 170C52 130 55 80 70 40Z"
)
mask = (
    "M200 150C188 176 175 182 160 173C130 160 95 175 90 215C80 250 85 285 105 313C130 348 165 362 200 362"
    "C235 362 270 348 295 313C315 285 320 250 310 215C305 175 270 160 240 173C225 182 212 176 200 150Z"
)
collar = "M112 330C160 372 240 372 288 330L296 357C245 401 155 401 104 357Z"
eyes = []
for ex in (143, 257):
    eyes += [circle(ex, 213, 18, "#8fd0ee", INK, 6), circle(ex, 215, 9, INK, "none", 0), circle(ex + 5, 208, 4, "#fff", "none", 0)]
save(
    "husky",
    (0, 12, 400, 428),
    [white(head), white(collar), disc(200, 390, 18)],
    [
        path(head, "#5f5b6e"),
        path("M83 70C105 83 123 99 134 112C114 123 98 138 87 156C78 126 77 97 83 70Z", "#eebcb2", "none", 0),
        path("M317 70C295 83 277 99 266 112C286 123 302 138 313 156C322 126 323 97 317 70Z", "#eebcb2", "none", 0),
        path(mask, "#fff", "none", 0),
        *eyes,
        path("M175 260C175 246 225 246 225 260C225 276 208 288 200 288C192 288 175 276 175 260Z", INK),
        path("M186 310C186 345 214 345 214 310Z", "#ef8a8a", INK, 6),
        path("M200 288V304M168 303C180 320 195 318 200 304C205 318 220 320 232 303", width=7),
        path(collar, "#523184"),
        circle(200, 390, 18, "#f2c14e"),
    ],
)

# Volleyball: three swirls of panels around the middle
band = "M200 200C204 132 254 82 347 115A170 170 0 0 0 288 55C214 52 163 112 168 184Z"
seams = [
    "M200 200C204 132 254 82 347 115",
    "M168 184C163 112 214 52 288 55",
    "M135 160C134 106 160 62 207 30",
]
ball = ['<clipPath id="ball"><circle cx="200" cy="200" r="170"/></clipPath>', circle(200, 200, 170, "#fffaf0", "none", 0), '<g clip-path="url(#ball)">']
for turn, tone in ((0, "#3b8e85"), (120, "#f2c14e"), (240, "#e87a6e")):
    ball.append(f'<g transform="rotate({turn} 200 200)">{path(band, tone, "none", 0)}{"".join(path(s, width=7) for s in seams)}</g>')
ball += ["</g>", circle(200, 200, 170, "none", INK, 9)]
save("volleyball", (3, 3, 394, 394), [disc(200, 200, 170)], ball)

# Foam finger in navy and bright green
hand = (
    "M150 62C150 20 216 20 216 62V190C226 170 262 172 263 198C275 183 306 190 306 216C321 204 346 215 343 240"
    "L335 322C332 350 318 365 302 374H138C119 362 105 336 90 304L55 252C39 223 69 200 96 222L150 273Z"
)
cuff = "M136 372H304L298 428H142Z"
save(
    "foam-finger",
    (14, 4, 366, 454),
    [white(hand), white(cuff)],
    [
        path(hand, "#17335f"),
        path(cuff, "#72c043"),
        path("M216 190V236M263 198V240M306 216V248", width=7),
        path("M172 62V190", "none", "#2c518a", 10),
        path("M193 292C178 280 157 286 160 301C164 316 195 311 195 327C195 343 170 348 155 335", stroke="#fff", width=13),
        path("M247 286H217V340H247M217 313H241", stroke="#fff", width=13),
        path("M265 340L288 286L311 340M274 321H302", stroke="#fff", width=13),
    ],
)

# Lion, front on, with a blue mane
N = 14


def at(r, i):
    a = 2 * math.pi * i / N - math.pi / 2
    return f"{200 + r * math.cos(a):.1f} {205 + r * math.sin(a):.1f}"


mane = f"M{at(162, 0)}" + "".join(f"Q{at(206, i + 0.5)} {at(162, i + 1)}" for i in range(N)) + "Z"
face = "M200 100C268 100 308 150 308 215C308 285 262 335 200 335C138 335 92 285 92 215C92 150 132 100 200 100Z"
lion = [path(mane, "#1c78bd"), circle(120, 125, 34, "#f6c463"), circle(280, 125, 34, "#f6c463"), circle(120, 125, 15, "#e9806e", "none", 0), circle(280, 125, 15, "#e9806e", "none", 0), path(face, "#f6c463")]
for ex in (157, 243):
    lion += [ellipse(ex, 200, 12, 16, INK), circle(ex + 4, 193, 4.5, "#fff", "none", 0), ellipse(ex + (-24 if ex < 200 else 24), 234, 15, 9, "#ef9a7c")]
lion += [
    path("M137 169C147 160 163 160 173 168M227 168C237 160 253 160 263 169", width=7),
    circle(178, 266, 31, "#fdeccd", "none", 0),
    circle(222, 266, 31, "#fdeccd", "none", 0),
    path("M177 236C190 226 210 226 223 236C219 251 208 258 200 260C192 258 181 251 177 236Z", "#8a4a3c", INK, 6),
    path("M200 260V277M172 285C185 301 197 294 200 277C203 294 215 301 228 285", width=7),
    *[circle(x, y, 3.5, INK, "none", 0) for x, y in ((164, 260), (174, 270), (236, 260), (226, 270))],
]
save("lion", (-6, -2, 412, 414), [white(mane, 44)], lion)

# Gold medal
left = "M95 24H170L238 188L166 218Z"
right = "M305 24H230L162 188L234 218Z"


def star(cx, cy, outer, inner):
    pts = []
    for i in range(10):
        r = outer if i % 2 == 0 else inner
        a = math.pi * i / 5 - math.pi / 2
        pts.append(f"{cx + r * math.cos(a):.1f} {cy + r * math.sin(a):.1f}")
    return "M" + "L".join(pts) + "Z"


save(
    "medal",
    (56, -6, 288, 432),
    [white(left), white(right), disc(200, 285, 112)],
    [
        path(right, "#2f5597"),
        path(left, "#c8454e"),
        circle(200, 285, 112, "#eab53f"),
        circle(200, 285, 82, "#f7d578", INK, 6),
        path(star(200, 288, 55, 24), "#fff6d8", INK, 6),
        path("M122 255C130 233 145 214 165 203", stroke="#fff6d8", width=9),
    ],
)

# Paper airplane with a looping trail
wing = "M380 40L40 166L162 226Z"
under = "M380 40L162 226L174 320L222 256Z"
far = "M380 40L222 256L306 300Z"
trail = "M135 288C120 345 82 300 68 322C52 346 68 362 38 364"
save(
    "paper-plane",
    (6, 6, 408, 392),
    [white(wing), white(under), white(far), white(trail, 52, "none")],
    [
        path(trail, "none", "#1f3765", 11, 'stroke-dasharray="6 25"'),
        path(under, "#8f2633"),
        path(wing, "#e5535c"),
        path(far, "#cb3944"),
    ],
)

# Crossed skis and a snowflake
ski = (
    "M0-176C13-163 25-142 25-116C25-88 16-42 16 0C16 52 22 112 23 158Q23 170 11 170H-11Q-23 170-23 158"
    "C-22 112-16 52-16 0C-16-42-25-88-25-116C-25-142-13-163 0-176Z"
)
flake = []
for k in range(3):
    angle = math.pi * k / 3 + math.pi / 2
    dx, dy = math.cos(angle), math.sin(angle)
    flake.append(f"M{200 - 32 * dx:.1f} {88 - 32 * dy:.1f}L{200 + 32 * dx:.1f} {88 + 32 * dy:.1f}")
flake = "".join(flake)
base, skis = [], []
for turn, tone in ((-34, "#2f5597"), (34, "#d8404a")):
    place = f'<g transform="translate(200 234) rotate({turn})">'
    base.append(place + white(ski) + "</g>")
    skis.append(
        place
        + path(ski, tone)
        + path("M0-142V-62", stroke="#fff", width=7)
        + path("M0 100V146", stroke="#fff", width=7)
        + f'<rect x="-21" y="30" width="42" height="40" rx="8" fill="{INK}"/>'
        + "</g>"
    )
save("skis", (48, 28, 304, 390), [*base, white(flake, 40, "none")], [*skis, path(flake, stroke="#4ba3d3", width=11)])
