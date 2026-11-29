/**
 * The sticker peel: one corner folds back along a straight crease, showing the pale backing, while the sticker lifts
 * off the page. Putting it down runs the other way, from lifted to pressed flat. Plain DOM work, so nothing re-renders
 * while it moves.
 */

/** The elements a peel paints: the whole sticker button, the box holding the art, the printed face and the backing flap. */
export type PeelParts = { button: HTMLElement; art: HTMLElement; face: HTMLElement; flap: HTMLElement };
/** The corner being peeled: 0 or 1 across (left, right) and 0 or 1 down (top, bottom). */
export type Corner = [0 | 1, 0 | 1];
/** `fold` is how far the crease has travelled from the corner (0 flat, 1 the far corner); `lift` is height off the page. */
export type Pose = { fold: number; lift: number };

type Point = [number, number];

/** Cuts a polygon down to the side of a line where `side` is zero or less. */
function cut(points: Point[], side: (p: Point) => number) {
  const out: Point[] = [];
  points.forEach((a, i) => {
    const b = points[(i + 1) % points.length];
    const sa = side(a);
    const sb = side(b);
    if (sa <= 0) out.push(a);
    if (sa * sb < 0) {
      const k = sa / (sa - sb);
      out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]);
    }
  });
  return out;
}

const polygon = (points: Point[]) =>
  points.length < 3 ? "polygon(0 0, 0 0, 0 0)" : `polygon(${points.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(", ")})`;

export function paintPeel({ button, art, face, flap }: PeelParts, corner: Corner, { fold, lift }: Pose, squash = 1) {
  const w = art.offsetWidth;
  const h = art.offsetHeight;
  if (fold <= 0.002) {
    face.style.clipPath = "";
    flap.style.display = "none";
  } else {
    const c: Point = [corner[0] * w, corner[1] * h];
    const toFar: Point = [w - 2 * c[0], h - 2 * c[1]];
    const length = Math.hypot(...toFar);
    const d: Point = [toFar[0] / length, toFar[1] / length]; // from the corner towards the far one
    const reach = toFar[0] * d[0] + toFar[1] * d[1];
    const crease = fold * reach;
    // Negative on the corner's side of the crease (the part that has come up)
    const past = ([x, y]: Point) => (x - c[0]) * d[0] + (y - c[1]) * d[1] - crease;
    const box: Point[] = [[0, 0], [w, 0], [w, h], [0, h]];
    face.style.clipPath = polygon(cut(box, (p) => -past(p)));
    flap.style.display = "block";
    flap.style.clipPath = polygon(cut(box, past));
    // Mirror the lifted part across the crease, so it lies folded back over the rest
    const offset = 2 * (c[0] * d[0] + c[1] * d[1] + crease);
    flap.style.transform = `matrix(${1 - 2 * d[0] * d[0]}, ${-2 * d[0] * d[1]}, ${-2 * d[0] * d[1]}, ${1 - 2 * d[1] * d[1]}, ${offset * d[0]}, ${offset * d[1]})`;
    // Shade the backing like curved paper: a highlight just short of the crease, darker right in it
    const at = fold * 100;
    const angle = (Math.atan2(d[0], -d[1]) * 180) / Math.PI;
    flap.style.background = `linear-gradient(${angle}deg, #dfe3de ${at - 45}%, #ffffff ${at - 16}%, #f1f3f0 ${at - 7}%, #b9c0b8 ${at}%)`;
  }
  if (fold <= 0.002 && lift <= 0.002 && squash === 1) {
    // Flat again: hand the look back to the stylesheet
    button.style.scale = "";
    button.style.filter = "";
    button.style.transition = "";
  } else {
    button.style.transition = "none";
    button.style.scale = String((1 + 0.14 * lift) * squash);
    button.style.filter = `drop-shadow(0 ${1 + 3 * lift}px ${1 + 2 * lift}px rgb(3 40 64 / 0.24)) drop-shadow(0 ${7 + 17 * lift}px ${10 + 14 * lift}px rgb(3 40 64 / ${0.16 + 0.1 * lift}))`;
  }
}

const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** How far through the stretch from `from` to `to` the whole animation is, eased. */
const span = (k: number, from: number, to: number) => ease(Math.min(1, Math.max(0, (k - from) / (to - from))));

/** The curl a held sticker keeps, so it still reads as loose. */
const HELD: Pose = { fold: 0.14, lift: 1 };
const FLAT: Pose = { fold: 0, lift: 0 };
/** How far the corner rolls back at most: far enough to read as peeling, with some of the picture still showing. */
const PEAK = 0.4;

/** Peeling up: the corner rolls well back, then the sticker comes free and floats with a small curl left in it. */
export const pickUp = (start: Pose) => ({
  ms: 460,
  at: (k: number) => ({
    fold: k < 0.65 ? mix(start.fold, PEAK, span(k, 0, 0.65)) : mix(PEAK, HELD.fold, span(k, 0.65, 1)),
    lift: mix(start.lift, HELD.lift, ease(k)),
    squash: 1,
  }),
});

/** Pressing down, the reverse: the far edge lands first while the corner is still up, then it is smoothed flat. */
export const pressDown = (start: Pose) => ({
  ms: 520,
  at: (k: number) => ({
    fold: k < 0.32 ? mix(start.fold, PEAK, span(k, 0, 0.32)) : mix(PEAK, FLAT.fold, span(k, 0.32, 0.9)),
    lift: mix(start.lift, FLAT.lift, span(k, 0, 0.85)),
    // A last little push into the page
    squash: k > 0.82 ? 1 - 0.045 * Math.sin((Math.PI * (k - 0.82)) / 0.18) : 1,
  }),
});

export const POSES = { held: HELD, flat: FLAT };
