"use client";

import { useCallback, useEffect, useRef } from "react";

export type UserGroup = {
  /** The label on this group's large dot. */
  name: string;
  tone: string;
  /** People in this group at the start and at the end. One circle is one person. A group starting at 0 joins later. */
  start: number;
  end: number;
};

type Point = { x: number; y: number };
/** `links` are the strands to nearby people; `reach` are the long, faint ones that tie the whole web together. */
type Dot = Point & { tone: string; born: number; links: number[]; reach: Point[] };
/** `anchors` are where each group's large dot sits, and `joined` is when it appears. */
type Scene = { w: number; h: number; hub: Point; dots: Dot[]; anchors: Point[]; joined: number[] };

/** Timing, in ms: the starting users sit for a beat, then everyone else arrives. */
const PAUSE = 1200;
const REST = 5000;
const POP = 400;
/** How much of the growth passes before the first later group joins, and between one and the next. */
const STAGGER = 0.18;
const TOTAL = PAUSE + REST + POP;

/**
 * Drawing sizes: landscape on wide screens, portrait on phones. The starting groups sit evenly around the center,
 * `inner` of the way out (more sideways on phones, to keep their labels clear of the center dot);
 * `outer` gives the angle (in degrees, clockwise from three o'clock) where each later group appears near the edge.
 */
const WIDE = { w: 752, h: 540, inner: { x: 0.54, y: 0.54 }, outer: [240, 0, 120] };
const NARROW = { w: 420, h: 620, inner: { x: 0.74, y: 0.54 }, outer: [270, 50, 130] };
type Layout = typeof WIDE;

/** Seeded random numbers, so the web looks the same every time. */
const random = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let v = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  v = (v + Math.imul(v ^ (v >>> 7), 61 | v)) ^ v;
  return ((v ^ (v >>> 14)) >>> 0) / 4294967296;
};

const gap = (a: Point, b: Point) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;

/** Spreads `n` people loosely and evenly over an irregular patch: each new spot is the roomiest of a few tries. */
function scatter(n: number, { w, h }: Layout, rand: () => number) {
  const points: Point[] = [];
  const inside = (p: Point) => {
    const dx = (p.x - w / 2) / (w * 0.43);
    const dy = (p.y - h / 2) / (h * 0.43);
    const a = Math.atan2(dy, dx);
    return Math.hypot(dx, dy) < 1 + 0.09 * Math.sin(3 * a + 1) + 0.06 * Math.sin(5 * a + 2);
  };
  while (points.length < n) {
    let best: Point | null = null;
    let room = -1;
    for (let tries = 0; tries < 12; ) {
      const p = { x: rand() * w, y: rand() * h };
      if (!inside(p)) continue;
      tries++;
      let near = Infinity;
      for (const q of points) near = Math.min(near, gap(p, q));
      if (near > room) {
        room = near;
        best = p;
      }
    }
    points.push(best!);
  }
  return points;
}

/** A spot part of the way (`rx`, `ry`) from the center to the edge of the web, at an angle in radians. */
const spot = ({ w, h }: Layout, a: number, rx: number, ry = rx) => ({
  x: w / 2 + Math.cos(a) * w * 0.43 * rx,
  y: h / 2 + Math.sin(a) * h * 0.43 * ry,
});

/**
 * Decides who is which role, so each color holds together as one loose region with ragged, intermingled edges and
 * exactly the right head count. Every role pulls from its own large dot; the pull is adjusted until counts fit.
 */
function assign(points: Point[], seeds: Point[], counts: number[], rand: () => number) {
  // Bend the space a little so the borders between colors wander instead of running straight
  const bent = points.map((p) => ({
    x: p.x + 26 * Math.sin(p.y / 41 + 1.3) + (rand() - 0.5) * 26,
    y: p.y + 26 * Math.sin(p.x / 47 + 0.7) + (rand() - 0.5) * 26,
  }));
  const cost = bent.map((p) => seeds.map((s) => Math.sqrt(gap(p, s))));
  const pull = counts.map(() => 0);
  const nearest = (i: number) => cost[i].reduce((best, c, g) => (c - pull[g] < cost[i][best] - pull[best] ? g : best), 0);
  const tally = (owner: number[]) => {
    const have = counts.map(() => 0);
    for (const g of owner) have[g]++;
    return have;
  };
  let owner = points.map((_, i) => nearest(i));
  for (let round = 0; round < 300; round++) {
    const have = tally(owner);
    counts.forEach((want, k) => (pull[k] += (want - have[k]) * 0.06 * (1 - round / 360)));
    owner = points.map((_, i) => nearest(i));
  }
  // Settle any last few: move whoever loses least from a crowded color to a short one
  const have = tally(owner);
  counts.forEach((want, k) => {
    while (have[k] < want) {
      let who = -1;
      let loss = Infinity;
      owner.forEach((g, i) => {
        if (have[g] <= counts[g]) return;
        const extra = cost[i][k] - pull[k] - (cost[i][g] - pull[g]);
        if (extra < loss) {
          loss = extra;
          who = i;
        }
      });
      if (who < 0) break;
      have[owner[who]]--;
      have[k]++;
      owner[who] = k;
    }
  });
  return owner;
}

/** Lays out every person: each group gathers around its large dot and spreads, each newcomer linking to neighbors. */
function build(groups: UserGroup[], size: Layout): Scene {
  const rand = random(7);
  const hub = { x: size.w / 2, y: size.h / 2 };
  const points = scatter(
    groups.reduce((sum, g) => sum + g.end, 0),
    size,
    rand,
  );

  const first = groups.map((g, k) => (g.start ? k : -1)).filter((k) => k >= 0);
  const later = groups.map((g, k) => (g.start ? -1 : k)).filter((k) => k >= 0);
  const anchors: Point[] = [];
  first.forEach((k, i) => (anchors[k] = spot(size, -Math.PI / 2 + (i / first.length) * Math.PI * 2, size.inner.x, size.inner.y)));
  later.forEach((k, i) => (anchors[k] = spot(size, (size.outer[i % size.outer.length] * Math.PI) / 180, 0.84)));

  // Later groups take the patch around their own dot at the edge; the starting groups share out everyone else
  const owner: number[] = points.map(() => -1);
  for (const k of later) {
    points
      .map((p, i) => ({ i, d: gap(p, anchors[k]) }))
      .filter(({ i }) => owner[i] < 0)
      .sort((a, b) => a.d - b.d)
      .slice(0, groups[k].end)
      .forEach(({ i }) => (owner[i] = k));
  }
  const rest = points.map((_, i) => i).filter((i) => owner[i] < 0);
  assign(
    rest.map((i) => points[i]),
    first.map((k) => anchors[k]),
    first.map((k) => groups[k].end),
    rand,
  ).forEach((g, i) => (owner[rest[i]] = first[g]));

  const dots: Dot[] = [];
  const joined: number[] = [];
  groups.forEach((g, k) => {
    // Within each color, those closest to its large dot arrive first (with some scatter)
    const mine = points
      .filter((_, i) => owner[i] === k)
      .map((p) => ({ p, order: Math.sqrt(gap(p, anchors[k])) + rand() * 40 }))
      .sort((a, b) => a.order - b.order);
    // A later group waits its turn, then catches up by the end
    const wait = g.start ? 0 : (later.indexOf(k) + 1) * STAGGER;
    mine.forEach(({ p }, i) => {
      // The starting users are there, fully drawn, from the outset. The square root makes later arrivals speed up as the
      // web grows.
      const born = i < g.start ? -POP : PAUSE + (wait + Math.sqrt((i - g.start + 1) / Math.max(1, mine.length - g.start)) * (1 - wait)) * REST;
      dots.push({ ...p, tone: g.tone, born, links: [], reach: [] });
    });
    joined[k] = g.start ? 0 : PAUSE + wait * REST;
  });
  dots.sort((a, b) => a.born - b.born);

  dots.forEach((d, i) => {
    // Strands to the nearest two or three people already there, whatever their color
    const wanted = i % 3 === 0 ? 3 : 2;
    const near: { j: number; d: number }[] = [];
    const far: number[] = [];
    for (let j = 0; j < i; j++) {
      const dist = gap(dots[j], d);
      if (i % 11 === 5 && dist > 55 ** 2 && dist < 120 ** 2) far.push(j);
      if (near.length < wanted || dist < near[near.length - 1].d) {
        near.push({ j, d: dist });
        near.sort((a, b) => a.d - b.d);
        if (near.length > wanted) near.pop();
      }
    }
    d.links = near.map((n) => n.j);
    // Now and then a long strand across the web
    if (far.length) d.reach.push(dots[far[Math.floor(rand() * far.length)]]);
    if (i % 31 === 0) d.reach.push(hub);
  });
  return { w: size.w, h: size.h, hub, dots, anchors, joined };
}

const grow = (t: number, born: number) => Math.min(1, Math.max(0, (t - born) / POP));

function draw(ctx: CanvasRenderingContext2D, scene: Scene, t: number, groups: UserGroup[]) {
  const { w, h, hub, dots, anchors, joined } = scene;
  ctx.clearRect(0, 0, w, h);
  ctx.lineCap = "round";

  // The long strands, kept faint
  ctx.lineWidth = 0.6;
  ctx.globalAlpha = 0.22;
  for (const d of dots) {
    const p = grow(t, d.born);
    if (!p || !d.reach.length) continue;
    ctx.strokeStyle = d.tone;
    ctx.beginPath();
    for (const from of d.reach) {
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(from.x + (d.x - from.x) * p, from.y + (d.y - from.y) * p);
    }
    ctx.stroke();
  }

  // The web: each line reaches out from an existing person to the newcomer
  ctx.lineWidth = 0.7;
  ctx.globalAlpha = 0.55;
  for (const d of dots) {
    const p = grow(t, d.born);
    if (!p) continue;
    ctx.strokeStyle = d.tone;
    ctx.beginPath();
    for (const j of d.links) {
      const from = dots[j];
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(from.x + (d.x - from.x) * p, from.y + (d.y - from.y) * p);
    }
    ctx.stroke();
  }

  // A heavier strand from the center out to each group's large dot
  ctx.lineWidth = 1.8;
  ctx.globalAlpha = 0.6;
  groups.forEach((g, k) => {
    const p = g.start ? 1 : grow(t, joined[k]);
    if (!p) return;
    ctx.strokeStyle = g.tone;
    ctx.beginPath();
    ctx.moveTo(hub.x, hub.y);
    ctx.lineTo(hub.x + (anchors[k].x - hub.x) * p, hub.y + (anchors[k].y - hub.y) * p);
    ctx.stroke();
  });

  ctx.globalAlpha = 1;
  for (const d of dots) {
    const p = grow(t, d.born);
    if (!p) continue;
    ctx.fillStyle = d.tone;
    ctx.beginPath();
    ctx.arc(d.x, d.y, 2 * p, 0, Math.PI * 2);
    ctx.fill();
  }
}

/**
 * A web of people, one circle each, colored by group (like colors stay together), each group around a large labeled dot
 * joined to a central head count. It shows the starting users from the outset; the first time it scrolls into view,
 * the count climbs to the final number as new circles are added with it and later groups join; clicking it plays it again. Visitors who prefer
 * reduced motion see the finished web.
 */
export function UserGrowthWeb({ groups, label }: { groups: UserGroup[]; label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const marks = useRef<(HTMLSpanElement | null)[]>([]);
  const replay = useRef<() => void>(() => {});

  const onClick = useCallback(() => replay.current(), []);
  const start = groups.reduce((sum, g) => sum + g.start, 0);
  const names = (later: boolean) => groups.filter((g) => !g.start === later).map((g) => g.name).join(", ");

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let scene: Scene | null = null;
    let t = still ? TOTAL : 0;
    let frame = 0;
    let started = false;

    /** Draws the web at time `t`, and brings the count and the large dots up to date with it. */
    const paint = () => {
      if (!scene) return;
      draw(ctx, scene, t, groups);
      let here = 0;
      for (const d of scene.dots) if (d.born <= t) here++;
      if (count.current) count.current.textContent = t >= TOTAL ? `${scene.dots.length}+` : String(Math.max(start, here));
      scene.joined.forEach((at, k) => marks.current[k]?.toggleAttribute("data-on", t >= at));
    };
    let close = false;
    const fit = () => {
      const width = el.clientWidth;
      if (!width || !close) return;
      const layout = width < 520 ? NARROW : WIDE;
      if (!scene || scene.w !== layout.w) {
        scene = build(groups, layout);
        el.style.aspectRatio = `${layout.w} / ${layout.h}`;
        scene.anchors.forEach((a, k) => {
          const mark = marks.current[k];
          if (!mark) return;
          mark.style.left = `${(a.x / layout.w) * 100}%`;
          mark.style.top = `${(a.y / layout.h) * 100}%`;
        });
      }
      const ratio = window.devicePixelRatio || 1;
      el.width = Math.round(width * ratio);
      el.height = Math.round((width * layout.h * ratio) / layout.w);
      ctx.setTransform(el.width / layout.w, 0, 0, el.height / layout.h, 0, 0);
      paint();
    };
    const play = () => {
      cancelAnimationFrame(frame);
      if (still) return;
      started = true;
      const begin = performance.now();
      const tick = (now: number) => {
        t = Math.min(TOTAL, now - begin);
        paint();
        if (t < TOTAL) frame = requestAnimationFrame(tick);
      };
      t = 0;
      paint();
      frame = requestAnimationFrame(tick);
    };
    replay.current = play;

    const resize = new ResizeObserver(fit);
    resize.observe(el);
    const approach = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        close = true;
        approach.disconnect();
        fit();
      },
      { rootMargin: "800px" },
    );
    approach.observe(el);
    const view = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.4 && !started) play();
      },
      { threshold: 0.4 },
    );
    view.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      approach.disconnect();
      view.disconnect();
    };
  }, [groups, start]);

  return (
    <button type="button" onClick={onClick} aria-label={`${label}. It starts with ${start} users in ${names(false)}, then ${names(true)} join. Click to replay.`} className="relative block w-full cursor-pointer">
      <canvas ref={canvas} aria-hidden="true" className="block aspect-[752/540] w-full" />
      {groups.map((g, k) => (
        <span
          key={g.name}
          ref={(node) => {
            marks.current[k] = node;
          }}
          aria-hidden="true"
          className="pointer-events-none absolute size-0 scale-50 opacity-0 transition-[opacity,scale] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] data-[on]:scale-100 data-[on]:opacity-100"
        >
          <span className={`absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white shadow-[0_2px_8px_rgb(3_40_64/0.25)] ${g.start ? "size-6 sm:size-7" : "size-[18px] sm:size-5"}`} style={{ background: g.tone }} />
          <span className="absolute left-0 top-4 -translate-x-1/2 whitespace-nowrap rounded-full border-[1.5px] bg-white/95 px-2 py-0.5 text-[11px] font-bold leading-tight text-deep sm:text-[13px]" style={{ borderColor: g.tone }}>
            {g.name}
          </span>
        </span>
      ))}
      {/* The head count, on the center dot */}
      <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 flex size-[76px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-deep leading-none text-white ring-4 ring-white sm:size-[96px]">
        <span ref={count} className="text-[21px] font-bold tabular-nums sm:text-[27px]">
          {start}
        </span>
        <span className="mt-1 text-[12px] font-semibold sm:text-[14px]">users</span>
      </span>
    </button>
  );
}
