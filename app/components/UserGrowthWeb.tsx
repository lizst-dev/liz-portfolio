"use client";

import { useCallback, useEffect, useRef } from "react";

export type UserGroup = {
  /** Which role this color stands for (not drawn). */
  name: string;
  tone: string;
  /** People in this group at the start and at the end. One circle is one person. */
  start: number;
  end: number;
};

type Point = { x: number; y: number };
/** `links` are the strands to nearby people; `reach` are the long, faint ones that tie the whole web together. */
type Dot = Point & { tone: string; born: number; links: number[]; reach: Point[] };
type Scene = { w: number; h: number; hub: Point; dots: Dot[] };

/** Timing, in ms: the first users arrive, a beat, then the rest. */
const FIRST = 1600;
const PAUSE = 900;
const REST = 5000;
const POP = 400;
const TOTAL = FIRST + PAUSE + REST + POP;

/** Drawing sizes: landscape on wide screens, portrait on phones. */
const WIDE = { w: 752, h: 540 };
const NARROW = { w: 420, h: 620 };

/** Seeded random numbers, so the web looks the same every time. */
const random = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let v = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  v = (v + Math.imul(v ^ (v >>> 7), 61 | v)) ^ v;
  return ((v ^ (v >>> 14)) >>> 0) / 4294967296;
};

const gap = (a: Point, b: Point) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;

/** Spreads `n` people loosely and evenly over an irregular patch: each new spot is the roomiest of a few tries. */
function scatter(n: number, { w, h }: typeof WIDE, rand: () => number) {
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

/**
 * Decides who is which role, so each color holds together as one loose region with ragged, intermingled edges and
 * exactly the right head count. Every role pulls from its own direction; the pull is adjusted until counts fit.
 */
function assign(points: Point[], groups: UserGroup[], { w, h }: typeof WIDE, rand: () => number) {
  const seeds = groups.map((_, i) => {
    const a = -Math.PI / 2 + (i / groups.length) * Math.PI * 2;
    return { x: w / 2 + Math.cos(a) * w * 0.27, y: h / 2 + Math.sin(a) * h * 0.27 };
  });
  // Bend the space a little so the borders between colors wander instead of running straight
  const bent = points.map((p) => ({
    x: p.x + 26 * Math.sin(p.y / 41 + 1.3) + (rand() - 0.5) * 26,
    y: p.y + 26 * Math.sin(p.x / 47 + 0.7) + (rand() - 0.5) * 26,
  }));
  const cost = bent.map((p) => seeds.map((s) => Math.sqrt(gap(p, s))));
  const pull = groups.map(() => 0);
  const nearest = (i: number) => cost[i].reduce((best, c, g) => (c - pull[g] < cost[i][best] - pull[best] ? g : best), 0);
  let owner = points.map((_, i) => nearest(i));
  for (let round = 0; round < 300; round++) {
    const counts = groups.map(() => 0);
    for (const g of owner) counts[g]++;
    groups.forEach((g, k) => (pull[k] += (g.end - counts[k]) * 0.06 * (1 - round / 360)));
    owner = points.map((_, i) => nearest(i));
  }
  // Settle any last few: move whoever loses least from a crowded color to a short one
  const counts = groups.map(() => 0);
  for (const g of owner) counts[g]++;
  groups.forEach((short, k) => {
    while (counts[k] < short.end) {
      let who = -1;
      let loss = Infinity;
      owner.forEach((g, i) => {
        if (counts[g] <= groups[g].end) return;
        const extra = cost[i][k] - pull[k] - (cost[i][g] - pull[g]);
        if (extra < loss) {
          loss = extra;
          who = i;
        }
      });
      if (who < 0) break;
      counts[owner[who]]--;
      counts[k]++;
      owner[who] = k;
    }
  });
  return owner;
}

/** Lays out every person: the web starts around the central point and spreads, each newcomer linking to neighbors. */
function build(groups: UserGroup[], size: typeof WIDE): Scene {
  const rand = random(7);
  const hub = { x: size.w / 2, y: size.h / 2 };
  const points = scatter(
    groups.reduce((sum, g) => sum + g.end, 0),
    size,
    rand,
  );
  const owner = assign(points, groups, size, rand);
  const dots: Dot[] = [];
  groups.forEach((g, k) => {
    // Within each color, those closest to the center arrive first (with some scatter)
    const mine = points
      .filter((_, i) => owner[i] === k)
      .map((p) => ({ p, order: Math.sqrt(gap(p, hub)) + rand() * 90 }))
      .sort((a, b) => a.order - b.order);
    mine.forEach(({ p }, i) => {
      const born =
        i < g.start
          ? (i / g.start) * FIRST
          : // Square root: arrivals speed up as the web grows
            FIRST + PAUSE + Math.sqrt((i - g.start) / Math.max(1, g.end - g.start)) * REST;
      dots.push({ ...p, tone: g.tone, born, links: [], reach: [] });
    });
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
  return { ...size, hub, dots };
}

const grow = (t: number, born: number) => Math.min(1, Math.max(0, (t - born) / POP));

function draw(ctx: CanvasRenderingContext2D, scene: Scene, t: number, hubColor: string) {
  const { w, h, hub, dots } = scene;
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

  ctx.globalAlpha = 1;
  for (const d of dots) {
    const p = grow(t, d.born);
    if (!p) continue;
    ctx.fillStyle = d.tone;
    ctx.beginPath();
    ctx.arc(d.x, d.y, 2 * p, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = hubColor;
  ctx.beginPath();
  ctx.arc(hub.x, hub.y, 9, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * A web of people, one circle each, colored by role (like colors stay together) and joined to a central point. The first time it
 * scrolls into view it grows from the starting head count to the final one, then holds; clicking it plays it again.
 * Visitors who prefer reduced motion see the finished web.
 */
export function UserGrowthWeb({ groups, label }: { groups: UserGroup[]; label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const replay = useRef<() => void>(() => {});

  const onClick = useCallback(() => replay.current(), []);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hubColor = getComputedStyle(el).getPropertyValue("--color-deep").trim() || "#10232f";
    let scene: Scene | null = null;
    let t = still ? TOTAL : 0;
    let frame = 0;
    let started = false;

    const paint = () => scene && draw(ctx, scene, t, hubColor);
    let close = false;
    const fit = () => {
      const width = el.clientWidth;
      if (!width || !close) return;
      const layout = width < 520 ? NARROW : WIDE;
      if (!scene || scene.w !== layout.w) {
        scene = build(groups, layout);
        el.style.aspectRatio = `${layout.w} / ${layout.h}`;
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
  }, [groups]);

  return (
    <button type="button" onClick={onClick} aria-label={`${label}. Click to replay.`} className="block w-full cursor-pointer">
      <canvas ref={canvas} aria-hidden="true" className="block aspect-[752/540] w-full" />
    </button>
  );
}
