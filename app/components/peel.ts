/**
 * The sticker peel: picking a sticker up folds one corner back a little along a straight crease, showing the pale
 * backing; putting it down lays the corner flat again. Nothing else moves. Plain DOM work, so nothing re-renders
 * while it moves.
 */

/** The elements a peel paints: the whole sticker, the box holding the art, the printed face and the backing flap. */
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

/** How much of a sticker's art a held curl lifts, as a share of its painted area. */
const CURL_SHARE = 0.07;
/** Pictures are read at this many pixels across, which is plenty to find an outline. */
const SAMPLE = 64;
const outlines = new Map<string, Point[]>();

/** The painted points of a sticker's picture, as shares across and down it. Null until the picture can be read. */
function outline(img: HTMLImageElement) {
  const known = outlines.get(img.src);
  if (known) return known;
  if (!img.complete || !img.naturalWidth) return null;
  const canvas = document.createElement("canvas");
  canvas.width = SAMPLE;
  canvas.height = Math.max(1, Math.round((SAMPLE * img.naturalHeight) / img.naturalWidth));
  const pen = canvas.getContext("2d", { willReadFrequently: true });
  if (!pen) return null;
  pen.drawImage(img, 0, 0, canvas.width, canvas.height);
  const { data } = pen.getImageData(0, 0, canvas.width, canvas.height);
  const points: Point[] = [];
  for (let i = 3; i < data.length; i += 4) {
    if (data[i] < 128) continue;
    const n = (i - 3) / 4;
    points.push([((n % canvas.width) + 0.5) / canvas.width, (Math.floor(n / canvas.width) + 0.5) / canvas.height]);
  }
  outlines.set(img.src, points);
  return points;
}

/**
 * How far from a corner, along the line to the far one, the art begins (`start`) and a held curl creases (`held`).
 * Round and ragged stickers leave the corners of their pictures empty, so a crease placed by the box alone would miss
 * them.
 */
function creaseRange(art: HTMLElement, [cx, cy]: Point, [dx, dy]: Point, reach: number) {
  const img = art.querySelector("img");
  const points = img && outline(img);
  if (!points?.length) return { start: 0, held: HELD.fold * reach };
  const w = art.offsetWidth;
  const h = art.offsetHeight;
  const far = points.map(([u, v]) => (u * w - cx) * dx + (v * h - cy) * dy).sort((a, b) => a - b);
  return { start: far[0], held: far[Math.floor(far.length * CURL_SHARE)] };
}

export function paintPeel({ button, art, face, flap }: PeelParts, corner: Corner, { fold, lift }: Pose) {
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
    const { start, held } = creaseRange(art, c, d, reach);
    const crease = start + (fold / HELD.fold) * (held - start);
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
    const at = (crease / reach) * 100;
    const depth = Math.max(1, at - (start / reach) * 100);
    const angle = (Math.atan2(d[0], -d[1]) * 180) / Math.PI;
    flap.style.background = `linear-gradient(${angle}deg, #cfd5ce ${at - depth}%, #ffffff ${at - depth * 0.55}%, #e6eae5 ${at - depth * 0.25}%, #a9b1a8 ${at}%)`;
  }
  if (fold <= 0.002 && lift <= 0.002) {
    // Flat again: hand the look back to the stylesheet
    button.style.filter = "";
    button.style.transition = "";
  } else {
    // Only the shadow deepens while the sticker is off the page; its size stays the same
    button.style.transition = "none";
    button.style.filter = `drop-shadow(0 ${1 + lift}px ${1 + lift}px rgb(3 40 64 / 0.26)) drop-shadow(0 ${7 + 5 * lift}px ${10 + 4 * lift}px rgb(3 40 64 / ${0.16 + 0.04 * lift}))`;
  }
}

const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/** The small curl a held sticker keeps, so it reads as loose. */
const HELD: Pose = { fold: 0.14, lift: 1 };
const FLAT: Pose = { fold: 0, lift: 0 };

/** Eases from however the sticker is posed now to the target pose. */
const toward = (target: Pose) => (start: Pose) => ({
  ms: 200,
  at: (k: number) => ({ fold: mix(start.fold, target.fold, ease(k)), lift: mix(start.lift, target.lift, ease(k)) }),
});

/** Picking up peels the corner back a little; putting down lays it flat. */
export const pickUp = toward(HELD);
export const pressDown = toward(FLAT);

export const POSES = { flat: FLAT };
