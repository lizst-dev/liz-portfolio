"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PanDialog } from "./PanDialog";

export type NotebookData = {
  /** Names the notebook for screen readers. */
  label: string;
  /** Every page image has this size, in pixels. */
  width: number;
  height: number;
  pages: { src: string; alt: string }[];
};

/** The turning sheet is cut into this many narrow strips, hinged edge to edge, so it can bend. */
const STRIPS = 16;
/** How far, in degrees, the free edge trails behind the spine at the middle of a turn. */
const BEND = 55;
const TURN_MS = 850;
/** Below this width there isn't room to read two pages side by side, so one shows at a time. */
const SPREAD_FROM = 600;
const COVER = 12;
const PAPER = "#fefefd";

/**
 * A turn between a view and the one after it: `p` runs from 0 (not yet turned) to 1 (turned over). `per` is how many
 * pages a view held when it began, so a turn is dropped if the layout changes under it.
 */
type Turn = { from: number; p: number; per: number };

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const clamp = (v: number, low: number, high: number) => Math.min(high, Math.max(low, v));

/**
 * A spiral-bound notebook of page images. Click or drag a page to turn it; the sheet curls over the wire the way a
 * page does in an e-reader. Arrow keys and the buttons underneath turn pages too, and each page can be opened full
 * size to read. Wide layouts show two pages, narrow ones a single page. With reduced motion, pages simply change.
 */
export function Notebook({ label, width, height, pages }: NotebookData) {
  const box = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState({ w: 900, h: 900 });
  // The first page on show. Kept as a page (not a view) so it survives a switch between one and two pages.
  const [page, setPage] = useState(0);
  const [turning, setTurn] = useState<Turn | null>(null);
  const [reading, setReading] = useState<number | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setRoom({ w: el.clientWidth, h: window.innerHeight });
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      watch.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const spread = room.w >= SPREAD_FROM;
  const per = spread ? 2 : 1;
  const turn = turning?.per === per ? turning : null;
  const views = Math.ceil(pages.length / per);
  const view = Math.min(views - 1, Math.floor(page / per));

  const gap = spread ? 20 : 0;
  // On one page, the wire needs a little room to loop around the left edge
  const lead = spread ? 0 : 12;
  // As wide as the column allows, but never so tall that it can't be seen whole
  const tallest = Math.max(420, room.h - 190);
  const pageW = Math.max(120, Math.floor(Math.min((room.w - lead - COVER * 2 - gap) / per, (tallest * width) / height)));
  const pageH = Math.round((pageW * height) / width);
  const bookW = pageW * per + gap + COVER * 2 + lead;
  const bookH = pageH + COVER * 2;

  // The turn in progress, readable by event handlers without waiting for a render
  const live = useRef<{ from: number; p: number; to: 0 | 1 } | null>(null);
  const frame = useRef(0);

  /** Lays the sheet down on whichever side it was heading for. */
  const settle = useCallback(() => {
    cancelAnimationFrame(frame.current);
    const t = live.current;
    live.current = null;
    if (!t) return null;
    const landed = t.from + t.to;
    setPage(landed * per);
    setTurn(null);
    return landed;
  }, [per]);

  const run = useCallback(
    (from: number, start: number, to: 0 | 1) => {
      cancelAnimationFrame(frame.current);
      live.current = { from, p: start, to };
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        settle();
        return;
      }
      setTurn({ from, p: start, per });
      const ms = Math.max(180, TURN_MS * Math.abs(to - start));
      let begin: number | null = null;
      const tick = (now: number) => {
        begin ??= now;
        const k = Math.min(1, (now - begin) / ms);
        if (k >= 1) {
          settle();
          return;
        }
        const p = start + (to - start) * ease(k);
        live.current = { from, p, to };
        setTurn({ from, p, per });
        frame.current = requestAnimationFrame(tick);
      };
      frame.current = requestAnimationFrame(tick);
    },
    [settle, per],
  );

  const go = useCallback(
    (step: 1 | -1) => {
      const at = settle() ?? view;
      const next = at + step;
      if (next < 0 || next >= views) return;
      if (step === 1) run(at, 0, 1);
      else run(next, 1, 0);
    },
    [run, settle, view, views],
  );

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  // A change of layout mid-turn would leave the sheet between two different books
  useEffect(() => {
    cancelAnimationFrame(frame.current);
    live.current = null;
  }, [spread]);

  // Fetch the neighbouring pages ahead of time, so a turning sheet is never blank
  useEffect(() => {
    for (let i = (view - 1) * per; i < (view + 3) * per; i++) {
      if (pages[i]) new window.Image().src = pages[i].src;
    }
  }, [view, per, pages]);

  const drag = useRef<{ id: number; x: number; from: number; dir: 1 | -1 | 0 } | null>(null);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !e.isPrimary) return;
    const at = settle() ?? view;
    drag.current = { id: e.pointerId, x: e.clientX, from: at, dir: 0 };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    if (!d.dir) {
      if (Math.abs(dx) < 8) return;
      const dir = dx < 0 ? 1 : -1;
      if (d.from + dir < 0 || d.from + dir >= views) return;
      d.dir = dir;
    }
    const pulled = clamp((-dx * d.dir) / (pageW * (spread ? 1.5 : 1)), 0, 1);
    const from = d.dir === 1 ? d.from : d.from - 1;
    const p = d.dir === 1 ? pulled : 1 - pulled;
    live.current = { from, p, to: d.dir === 1 ? 0 : 1 };
    setTurn({ from, p, per });
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    const t = live.current;
    if (d.dir && t) {
      // Past a third of the way, the page goes over; short of that, it falls back
      const pulled = d.dir === 1 ? t.p : 1 - t.p;
      const over = pulled > 0.3;
      run(t.from, t.p, (d.dir === 1) === over ? 1 : 0);
      return;
    }
    if (Math.abs(e.clientX - d.x) >= 8) return;
    // A plain click: the right-hand page goes forward, the left-hand one back
    const r = e.currentTarget.getBoundingClientRect();
    go(e.clientX - r.left > r.width * (spread ? 0.5 : 0.3) ? 1 : -1);
  };
  const onPointerCancel = () => {
    const d = drag.current;
    drag.current = null;
    const t = live.current;
    if (d?.dir && t) run(t.from, t.p, d.dir === 1 ? 0 : 1);
  };

  // What lies flat under the turning sheet, and what is printed on its two sides
  const shownLeft = turn ? turn.from * per : view * per;
  const under = turn
    ? spread
      ? [turn.from * 2, turn.from * 2 + 3]
      : [turn.from + 1]
    : spread
      ? [shownLeft, shownLeft + 1]
      : [shownLeft];
  const front = turn ? pages[turn.from * per + per - 1] : undefined;
  const back = turn && spread ? pages[turn.from * 2 + 2] : undefined;

  const first = view * per + 1;
  const last = Math.min(pages.length, first + per - 1);
  const where = last > first ? `Pages ${first}–${last} of ${pages.length}` : `Page ${first} of ${pages.length}`;
  const control =
    "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-teal-deep px-5 text-small font-bold text-teal-deep hover:bg-sage/45 disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent";

  return (
    <div
      ref={box}
      role="group"
      aria-roledescription="notebook"
      aria-label={label}
      onKeyDown={(e) => {
        if (reading !== null || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
        e.preventDefault();
        go(e.key === "ArrowRight" ? 1 : -1);
      }}
      className="w-full"
    >
      {/* Clipped sideways: on one page the sheet swings off to the left as it turns */}
      <div className="-mx-5 -my-8 overflow-x-clip px-5 py-8">
        <div className="relative mx-auto select-none" style={{ width: bookW, height: bookH }}>
          {/* The cover */}
          <div aria-hidden="true" style={{ left: lead }} className="absolute inset-y-0 right-0 rounded-[16px] bg-teal-deep shadow-[0_2px_4px_rgb(3_40_64/0.25),0_18px_34px_rgb(3_40_64/0.22)]" />
          <div
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerCancel}
            className={`absolute touch-pan-y ${turn ? "cursor-grabbing" : "cursor-pointer"}`}
            style={{ left: lead + COVER, top: COVER, width: pageW * per + gap, height: pageH, perspective: pageW * 5 }}
          >
            {under.map((n, side) => (
              <Page key={side} page={pages[n]} left={side * (pageW + gap)} width={pageW} height={pageH} spine={spread && side === 0 ? "right" : "left"} />
            ))}
            {turn && (
              <>
                {/* The shadow the lifted sheet throws on the page beneath it */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0"
                  style={{
                    height: pageH,
                    width: pageW,
                    left: turn.p < 0.5 || !spread ? (spread ? pageW + gap : 0) : 0,
                    opacity: Math.sin(Math.PI * turn.p) * (spread || turn.p < 0.5 ? 1 : 0),
                    background: `linear-gradient(to ${turn.p < 0.5 || !spread ? "right" : "left"}, rgb(16 35 47 / 0.3), rgb(16 35 47 / 0) ${Math.round(clamp(Math.abs(Math.cos(Math.PI * turn.p)) * 100 + 18, 20, 100))}%)`,
                  }}
                />
                <Sheet turn={turn.p} front={front?.src} back={back?.src} pageW={pageW} pageH={pageH} left={spread ? pageW + gap : 0} gap={gap} fades={!spread} />
              </>
            )}
          </div>
          <Wire spread={spread} height={pageH} left={spread ? COVER + pageW + gap / 2 : lead + COVER} />
          {/* Open a page full size, from its outer bottom corner */}
          {!turn &&
            under.map((n, side) =>
              pages[n] ? (
                <button
                  key={n}
                  type="button"
                  aria-label={`Read page ${n + 1} full size`}
                  onClick={() => setReading(n)}
                  style={{ bottom: COVER + 8, ...(spread && side === 0 ? { left: COVER + 8 } : { right: COVER + 8 }) }}
                  className="absolute flex size-10 cursor-zoom-in items-center justify-center rounded-full border border-line bg-white/95 text-teal-deep shadow-[0_2px_6px_rgb(3_40_64/0.2)] hover:bg-sand"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" />
                  </svg>
                </button>
              ) : null,
            )}
        </div>
      </div>

      {/* The pages on show, described for screen readers */}
      <div className="sr-only">
        {under.map((n) => pages[n] && <p key={n}>{pages[n].alt}</p>)}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
        <button type="button" className={control} disabled={view === 0 && !turn} onClick={() => go(-1)} aria-label="Previous page">
          <span aria-hidden="true">←</span>
        </button>
        <p aria-live="polite" className="min-w-[16ch] text-center text-small font-bold">{where}</p>
        <button type="button" className={control} disabled={view === views - 1 && !turn} onClick={() => go(1)} aria-label="Next page">
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <p className="mt-3 caption text-center text-muted">All sensitive information protected by ITAR/NDA has been redacted.</p>

      <PanDialog
        open={reading !== null}
        onClose={() => {
          // Leave the notebook open at the page last read
          if (reading !== null) setPage(Math.floor(reading / per) * per);
          setReading(null);
        }}
        src={pages[reading ?? 0].src}
        width={width}
        height={height}
        alt={pages[reading ?? 0].alt}
        title={`Page ${(reading ?? 0) + 1} of ${pages.length}`}
        unit="page"
        onPrevious={() => setReading((n) => ((n ?? 0) - 1 + pages.length) % pages.length)}
        onNext={() => setReading((n) => ((n ?? 0) + 1) % pages.length)}
      />
    </div>
  );
}

/** One page lying flat, shaded a little where it runs into the binding. */
function Page({ page, left, width, height, spine }: { page?: { src: string }; left: number; width: number; height: number; spine: "left" | "right" }) {
  return (
    <div aria-hidden="true" className="absolute top-0 overflow-hidden rounded-[4px]" style={{ left, width, height, background: PAPER }}>
      {page && (
        // A plain <img>: the turning sheet slices this same file, so both must load it from one address.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={page.src} alt="" draggable={false} className="size-full" />
      )}
      <span className="absolute inset-0" style={{ background: `linear-gradient(to ${spine === "left" ? "right" : "left"}, rgb(16 35 47 / 0.14), rgb(16 35 47 / 0) 9%)` }} />
    </div>
  );
}

/**
 * The sheet in mid-air. It is a chain of strips, each hinged on the one before: together they swing from the right
 * side of the binding to the left, the free edge trailing behind so the paper bows.
 */
function Sheet({ turn, front, back, pageW, pageH, left, gap, fades }: {
  turn: number;
  front?: string;
  back?: string;
  pageW: number;
  pageH: number;
  left: number;
  gap: number;
  /** On one page the sheet leaves the book, fading as it goes. */
  fades: boolean;
}) {
  const w = pageW / STRIPS;
  const bend = BEND * Math.sin(Math.PI * turn);
  /** The angle of the paper a fraction `s` of the way from the binding to the free edge. */
  const angle = (s: number) => clamp(180 * turn - bend * (s - 0.35), 0, 180);
  /** How much shadow paper at that angle picks up: most when it stands on edge. */
  const shade = (a: number) => (Math.sin((a * Math.PI) / 180) * 0.26).toFixed(3);
  const opacity = fades ? clamp((1 - turn) / 0.4, 0, 1) : 1;

  const strip = (i: number): React.ReactNode => {
    const here = angle((i + 0.5) / STRIPS);
    const before = i ? angle((i - 0.5) / STRIPS) : 0;
    const light = `rgb(16 35 47 / ${shade(angle(i / STRIPS))}), rgb(16 35 47 / ${shade(angle((i + 1) / STRIPS))})`;
    const face = (src: string | undefined, x: number, flipped: boolean) => (
      <span
        className="absolute left-0 top-0 block [backface-visibility:hidden]"
        style={{
          // A hair wider than the strip, so no seam shows between neighbours
          width: w + 0.8,
          height: pageH,
          opacity,
          transform: flipped ? "rotateY(180deg)" : undefined,
          backgroundColor: PAPER,
          backgroundImage: `linear-gradient(to ${flipped ? "left" : "right"}, ${light})${src ? `, url("${src}")` : ""}`,
          backgroundSize: `100% 100%, ${pageW}px ${pageH}px`,
          backgroundPosition: `0 0, ${-x}px 0`,
          backgroundRepeat: "no-repeat",
        }}
      />
    );
    return (
      <div
        className="absolute top-0 [transform-style:preserve-3d]"
        style={{
          left: i ? w : left,
          width: w,
          height: pageH,
          // The first strip swings about the middle of the binding; the rest about the edge they share
          transformOrigin: i ? "0 50%" : `${-gap / 2}px 50%`,
          transform: `rotateY(${before - here}deg)`,
        }}
      >
        {face(front, i * w, false)}
        {face(back, pageW - (i + 1) * w, true)}
        {i < STRIPS - 1 && strip(i + 1)}
      </div>
    );
  };

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 [transform-style:preserve-3d]">
      {strip(0)}
    </div>
  );
}

/** The spiral binding: a row of wire loops through punched holes, drawn over the pages. */
function Wire({ spread, height, left }: { spread: boolean; height: number; left: number }) {
  const loops = Math.max(8, Math.round(height / 26));
  const step = (height - 12) / loops;
  // Horizontal positions, measured from the middle of the binding (two pages) or the page's left edge (one page)
  const [from, to] = spread ? [-19, 19] : [13, -9];
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute overflow-visible" style={{ left, top: COVER }} width="1" height={height}>
      {Array.from({ length: loops }, (_, i) => {
        const y = 6 + step * (i + 0.5);
        const arc = spread
          ? `M${from} ${y + 2} C${from + 8} ${y - 8}, ${to - 8} ${y - 8}, ${to} ${y + 2}`
          : `M${from} ${y + 2} C${from - 8} ${y - 7}, ${to + 2} ${y - 8}, ${to} ${y - 1}`;
        return (
          <g key={i}>
            <rect x={from - 3.5} y={y - 2} width="7" height="8" rx="2.5" fill="#22323d" />
            {spread && <rect x={to - 3.5} y={y - 2} width="7" height="8" rx="2.5" fill="#22323d" />}
            <path d={arc} transform="translate(0 2.5)" fill="none" stroke="rgb(16 35 47 / 0.22)" strokeWidth="4" strokeLinecap="round" />
            <path d={arc} fill="none" stroke="#7b8891" strokeWidth="4.5" strokeLinecap="round" />
            <path d={arc} transform="translate(0 -0.9)" fill="none" stroke="#e6ebee" strokeWidth="1.4" strokeLinecap="round" />
          </g>
        );
      })}
    </svg>
  );
}
