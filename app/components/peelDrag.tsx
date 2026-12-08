"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { paintPeel, pickUp, pressDown, POSES, type Corner, type PeelParts, type Pose } from "./peel";

/** A mouse has to travel this far before a press counts as a drag, so a plain click still shows the blurb. */
const SLOP = 4;
/** On touch screens a sticker comes loose after a short hold, so an ordinary swipe still scrolls the page. */
const HOLD_MS = 220;
const HOLD_SLOP = 8;
/** Let go this close to where it started (in pixels, or as a share of its shorter side), a sticker snaps back. */
const SNAP_MIN = 28;
const SNAP_SHARE = 0.4;

/** Moved stickers stack in the order they were handled, logos and sketches alike; the latest sits on top. */
let handled = 1;
export const nextOrder = () => Math.min(29, ++handled);

/** A move across the screen, as a transform. */
const shift = (x: number, y: number) => `translate(${x}px, ${y}px)`;

/**
 * Lets a sticker be dragged around: it peels a little as it is picked up and lies flat where it is put down, and one
 * put down on or near its starting place snaps back into it. `holder` is the element that moves. `homeAt` gives the
 * middle of the starting place in page coordinates, and `onDrop` receives where the sticker's middle ended up on
 * screen.
 */
export function usePeelDrag<H extends HTMLElement>({ tilt, onLift, homeAt, onDrop, onHome }: {
  tilt: number;
  onLift: () => void;
  homeAt: (from: { x: number; y: number }, holder: H) => { x: number; y: number };
  onDrop: (to: { x: number; y: number; dx: number; dy: number }, holder: H) => void;
  onHome: () => void;
}) {
  const holder = useRef<H>(null);
  const button = useRef<HTMLElement | null>(null);
  const art = useRef<HTMLSpanElement>(null);
  const face = useRef<HTMLSpanElement>(null);
  const flap = useRef<HTMLSpanElement>(null);
  const pose = useRef<Pose>(POSES.flat);
  const corner = useRef<Corner>([1, 1]);
  const frame = useRef(0);
  const holding = useRef(false); // true while the sticker is off the page in someone's hand
  const dragged = useRef(false); // swallows the click that follows a drag
  const release = useRef<() => void>(() => {});
  const [held, setHeld] = useState(false);
  const setButton = useCallback((el: HTMLElement | null) => {
    button.current = el;
  }, []);

  const parts = useCallback((): PeelParts | null => {
    if (!button.current || !art.current || !face.current || !flap.current) return null;
    return { button: button.current, art: art.current, face: face.current, flap: flap.current };
  }, []);

  /** Runs a pick-up or press-down from however the sticker is posed right now. */
  const animate = useCallback(
    (move: typeof pickUp) => {
      cancelAnimationFrame(frame.current);
      const el = parts();
      if (!el) return;
      const { ms, at } = move(pose.current);
      // Reduced motion: no curling, the sticker is simply up or down
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const end = at(1);
        pose.current = { fold: 0, lift: end.lift };
        paintPeel(el, corner.current, pose.current);
        return;
      }
      let begin: number | null = null;
      const tick = (now: number) => {
        begin ??= now;
        const k = Math.min(1, (now - begin) / ms);
        pose.current = at(k);
        paintPeel(el, corner.current, pose.current);
        if (k < 1) frame.current = requestAnimationFrame(tick);
      };
      frame.current = requestAnimationFrame(tick);
    },
    [parts],
  );

  // A touch drag must not also scroll the page. This has to be a non-passive listener to be allowed to say so.
  useEffect(() => {
    const el = button.current;
    if (!el) return;
    const still = (e: Event) => {
      if (holding.current) e.preventDefault();
    };
    el.addEventListener("touchmove", still, { passive: false });
    return () => {
      el.removeEventListener("touchmove", still);
      release.current();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const press = (down: React.PointerEvent) => {
    if (down.button !== 0 || !down.isPrimary) return;
    release.current();
    dragged.current = false;
    const li = holder.current!;
    const touch = down.pointerType !== "mouse";
    const startX = down.pageX;
    const startY = down.pageY;
    const clamp = (v: number, low: number, high: number) => Math.min(high, Math.max(low, v));
    // Set as it comes loose: where its middle is and where it started (page coordinates), and half its size
    let from = { x: 0, y: 0 };
    let home = from;
    let half = from;
    let to = from;
    // Any offset it already carries, which the drag adds to
    let before = "";
    let hold = 0;

    const lift = () => {
      holding.current = true;
      dragged.current = true;
      document.body.style.userSelect = "none";
      // Drawn before measuring, since coming loose can settle whatever the sticker sits inside
      flushSync(() => {
        setHeld(true);
        onLift();
      });
      const rect = li.getBoundingClientRect();
      from = { x: rect.left + rect.width / 2 + window.scrollX, y: rect.top + rect.height / 2 + window.scrollY };
      to = from;
      half = { x: rect.width / 2, y: rect.height / 2 };
      home = homeAt(from, li);
      before = li.style.transform;
      // Peel from whichever corner was grabbed (measured in the sticker's own tilted frame)
      const turn = (-tilt * Math.PI) / 180;
      const dx = startX - from.x;
      const dy = startY - from.y;
      corner.current = [dx * Math.cos(turn) - dy * Math.sin(turn) > 0 ? 1 : 0, dx * Math.sin(turn) + dy * Math.cos(turn) > 0 ? 1 : 0];
      animate(pickUp);
    };

    const move = (e: PointerEvent) => {
      if (e.pointerId !== down.pointerId) return;
      const dx = e.pageX - startX;
      const dy = e.pageY - startY;
      if (!holding.current) {
        if (touch) {
          if (Math.hypot(dx, dy) > HOLD_SLOP) release.current(); // a swipe: leave it to the page
          return;
        }
        if (Math.hypot(dx, dy) < SLOP) return;
        lift();
      }
      const area = (li.closest("section") ?? li.closest("main") ?? document.body).getBoundingClientRect();
      // Within the section and clear of the nav, though always able to get back to where it started
      to = {
        x: clamp(from.x + dx, Math.min(half.x, home.x), Math.max(document.documentElement.clientWidth - half.x, home.x)),
        y: clamp(from.y + dy, Math.min(area.top + window.scrollY + 64 + half.y, home.y), Math.max(area.bottom + window.scrollY - half.y, home.y)),
      };
      li.style.transform = `${shift(to.x - from.x, to.y - from.y)} ${before}`;
    };

    const end = (e?: PointerEvent) => {
      if (e && e.pointerId !== down.pointerId) return;
      window.clearTimeout(hold);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
      release.current = () => {};
      if (!holding.current) return;
      holding.current = false;
      document.body.style.userSelect = "";
      const off = { x: to.x - home.x, y: to.y - home.y };
      const back = Math.hypot(off.x, off.y) <= Math.max(SNAP_MIN, SNAP_SHARE * 2 * Math.min(half.x, half.y));
      // Save the new spot and drop the drag offset in the same frame, so it doesn't jump
      li.style.transform = before;
      flushSync(() => {
        if (back) onHome();
        else onDrop({ x: to.x - window.scrollX, y: to.y - window.scrollY, dx: to.x - from.x, dy: to.y - from.y }, li);
        setHeld(false);
      });
      // Snapping home: it starts where it was let go and springs the last of the way
      if (back && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        li.animate([{ transform: shift(off.x, off.y) }, { transform: "translate(0px, 0px)" }], { duration: 260, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" });
      }
      animate(pressDown);
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
    release.current = () => end();
    if (touch) hold = window.setTimeout(lift, HOLD_MS);
  };

  /** Whether the click now arriving is the tail end of a drag. */
  const wasDragged = useCallback(() => {
    const was = dragged.current;
    dragged.current = false;
    return was;
  }, []);

  return { holder, setButton, art, face, flap, held, wasDragged, press };
}

/** The art of a sticker, with the backing that shows where it is peeled: its own silhouette, folded over. */
export function Peelable({ art, face, flap, src, children }: {
  art: React.Ref<HTMLSpanElement>;
  face: React.Ref<HTMLSpanElement>;
  flap: React.Ref<HTMLSpanElement>;
  src: string;
  children: React.ReactNode;
}) {
  return (
    <span ref={art} className="relative block">
      <span ref={face} className="block">{children}</span>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 [filter:drop-shadow(0_2px_3px_rgb(3_40_64/0.25))]">
        <span ref={flap} style={{ maskImage: `url(${src})`, maskSize: "100% 100%" }} className="absolute inset-0 hidden origin-top-left" />
      </span>
    </span>
  );
}

/** The soft shadow left where a sticker began: its silhouette, in faint navy. */
export function Footprint({ src, className = "" }: { src: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      data-footprint=""
      style={{ maskImage: `url(${src})`, maskSize: "100% 100%" }}
      className={`pointer-events-none block bg-deep/15 ${className}`}
    />
  );
}

/**
 * A sticker that sits in the page's own layout and is moved by an offset from there. It leaves its shadow behind, and
 * goes home when put back on it. `tilt` is in degrees. `children` is the art, and `src` its file, for the shape of
 * the shadow and the backing. A `tip` is a short note under the sticker, shown on hover, keyboard focus or a tap.
 */
export function LooseSticker({ src, tilt, className, shadow, tip, children }: {
  tip?: string;
  src: string;
  tilt: number;
  className: string;
  shadow: string;
  children: React.ReactNode;
}) {
  const [spot, setSpot] = useState<{ x: number; y: number; order: number } | null>(null);
  const [open, setOpen] = useState(false);
  const tipId = useId();
  const { holder, setButton, art, face, flap, held, press } = usePeelDrag<HTMLSpanElement>({
    tilt,
    onLift: () => setSpot((s) => ({ x: s?.x ?? 0, y: s?.y ?? 0, order: nextOrder() })),
    homeAt: (from) => ({ x: from.x - (spot?.x ?? 0), y: from.y - (spot?.y ?? 0) }),
    onDrop: ({ dx, dy }) => setSpot((s) => ({ x: (s?.x ?? 0) + dx, y: (s?.y ?? 0) + dy, order: s?.order ?? 1 })),
    onHome: () => setSpot(null),
  });

  // A tap shows the note, so a tap anywhere else or Escape puts it away
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!holder.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", escape);
    };
  }, [open, holder]);
  const shown = Boolean(tip) && open && !held;

  // The offset is in pixels from its place in the layout, so a change of window width sends it home.
  useEffect(() => {
    let width = window.innerWidth;
    const home = () => {
      if (window.innerWidth === width) return; // phones resize in height alone as their toolbars come and go
      width = window.innerWidth;
      setSpot(null);
    };
    window.addEventListener("resize", home);
    return () => window.removeEventListener("resize", home);
  }, []);

  return (
    <span className={className}>
      {(held || spot) && (
        <span style={{ rotate: `${tilt}deg` }} className="absolute inset-0">
          <Footprint src={src} className="size-full" />
        </span>
      )}
      <span
        ref={holder}
        style={{ transform: spot ? shift(spot.x, spot.y) : "", zIndex: held ? 40 : shown ? 30 : spot?.order }}
        className="relative block"
      >
        <span
          ref={setButton}
          onPointerDown={press}
          tabIndex={tip ? 0 : undefined}
          aria-describedby={tip ? tipId : undefined}
          onPointerEnter={(e) => e.pointerType === "mouse" && e.buttons === 0 && setOpen(true)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
          onClick={() => setOpen(true)}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onMouseDown={(e) => e.preventDefault()}
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
          style={{ rotate: `${tilt}deg` }}
          className={`pointer-events-auto block select-none transition-[filter] duration-200 [-webkit-touch-callout:none] ${held ? "cursor-grabbing" : "cursor-grab"} ${shadow}`}
        >
          <Peelable art={art} face={face} flap={flap} src={src}>
            {children}
          </Peelable>
        </span>
        {tip && (
          <span
            role="tooltip"
            id={tipId}
            className={`pointer-events-none absolute left-1/2 top-full mt-2 w-max -translate-x-1/2 rounded-xl bg-teal-deep px-3.5 py-2 text-[15px] font-semibold leading-snug text-white transition-[opacity,visibility] duration-200 ${shown ? "visible opacity-100" : "invisible opacity-0"}`}
          >
            <span aria-hidden="true" className="absolute bottom-full left-1/2 -translate-x-1/2 border-x-[7px] border-b-[7px] border-x-transparent border-b-teal-deep" />
            {tip}
          </span>
        )}
      </span>
    </span>
  );
}
