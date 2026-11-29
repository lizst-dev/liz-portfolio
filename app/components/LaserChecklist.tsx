"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The animation, one frame at a time: how many of the six rows are showing, which machine is selected, and how long
 * the frame lasts in ms. The open section is row 4: it arrives on the dual-laser machine, switches to the quad-laser
 * one, and then the last two rows follow.
 */
const FRAMES = [
  { shown: 0, machine: 0, wait: 500 },
  { shown: 1, machine: 0, wait: 500 },
  { shown: 2, machine: 0, wait: 500 },
  { shown: 3, machine: 0, wait: 500 },
  { shown: 4, machine: 0, wait: 2000 },
  { shown: 4, machine: 1, wait: 1500 },
  { shown: 5, machine: 1, wait: 500 },
  { shown: 6, machine: 1, wait: 4000 },
];
const ROWS = 6;

/** Fades and lifts a row into place when its turn comes. It keeps its space while hidden, so nothing jumps. */
function Step({ show, children }: { show: boolean; children: React.ReactNode }) {
  return (
    <div inert={!show} className={`transition-[opacity,translate] duration-500 ease-out ${show ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>
      {children}
    </div>
  );
}

const MACHINES = [
  { name: "Dual Laser", lasers: 2 },
  { name: "Quad Laser", lasers: 4 },
] as const;

function Chevron({ open = false }: { open?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`size-4 shrink-0 ${open ? "rotate-90" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

/** A collapsed section of the checklist: a box, a line standing in for its name, and a closed chevron. */
function CollapsedRow({ done, width }: { done: boolean; width: string }) {
  return (
    <div aria-hidden="true" className={`flex h-8 items-center gap-3 rounded-md border border-line/70 bg-white px-4 text-teal-deep/50 shadow-[0_3px_8px_rgb(3_40_64/0.08)] ${done ? "" : "opacity-50"}`}>
      <span className="relative size-4 shrink-0 rounded-[4px] border-2 border-teal-deep">
        {done && (
          <svg viewBox="0 0 24 24" className="absolute -top-1 left-0 size-[18px] text-[#5f7a58]" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <path d="m4 13 5 5L21 4" />
          </svg>
        )}
      </span>
      <span className="h-1.5 rounded-full bg-teal-deep/30" style={{ width }} />
      <span className="ml-auto">
        <Chevron />
      </span>
    </div>
  );
}

function LaserInput({ n }: { n: number }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-16 shrink-0 text-[15px] font-semibold">Laser {n}</span>
      <span aria-hidden="true" className="h-10 min-w-0 flex-1 rounded-md border border-deep/30 bg-white" />
      {/* The unit, drawn as a closed dropdown */}
      <span className="flex h-10 shrink-0 items-center gap-1 rounded-md border border-deep/30 bg-card px-2.5 text-[15px] font-semibold">
        W
        <span className="text-muted">
          <Chevron open />
        </span>
      </span>
    </div>
  );
}

/**
 * An illustration of the operator checklist adapting to the machine: finished sections stay collapsed, and the open
 * "Machine Selection & Laser Power" section shows one power input per laser. While on screen the rows arrive one after
 * another, with the machine switching along the way, and the sequence repeats. Once the visitor picks a machine, every
 * row stays put on their choice. Visitors who prefer reduced motion see it complete and still.
 */
export function LaserChecklist() {
  const ref = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState<number | null>(null); // null: not animating, everything shown
  const [choice, setChoice] = useState(0); // the visitor's machine, once they pick one
  const [taken, setTaken] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hovering, setHovering] = useState(false); // hold still while the pointer is on the switch

  useEffect(() => {
    const el = ref.current;
    if (!el || taken || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.4) {
          setFrame((f) => f ?? 0);
          setPlaying(true);
        }
        else if (!entry.isIntersecting) {
          // Fully out of view: rewind, so it starts from the top next time
          setPlaying(false);
          setFrame(0);
        }
      },
      { threshold: [0, 0.4] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [taken]);

  useEffect(() => {
    if (!playing || hovering || frame === null) return;
    const timer = setTimeout(() => setFrame((frame + 1) % FRAMES.length), FRAMES[frame].wait);
    return () => clearTimeout(timer);
  }, [playing, hovering, frame]);

  const shown = frame === null ? ROWS : FRAMES[frame].shown;
  const selected = frame === null ? choice : FRAMES[frame].machine;
  const dual = MACHINES[selected].lasers === 2;
  const pick = (i: number) => {
    setTaken(true);
    setPlaying(false);
    setChoice(i);
    setFrame(null);
  };
  const label = (i: number) => (
    <button
      type="button"
      aria-pressed={selected === i}
      onClick={() => pick(i)}
      className={`min-h-10 cursor-pointer text-[15px] font-semibold transition-colors duration-500 ${selected === i ? "text-deep" : "text-muted"}`}
    >
      {MACHINES[i].name}
    </button>
  );
  const slide = "grid transition-[grid-template-rows,opacity] duration-500 ease-in-out";

  return (
    <div ref={ref} className={`mx-auto py-2 sm:w-3/4`}>
      <div className="space-y-1.5">
        <Step show={shown >= 1}>
          <CollapsedRow done width="46%" />
        </Step>
        <Step show={shown >= 2}>
          <CollapsedRow done width="32%" />
        </Step>
        <Step show={shown >= 3}>
          <CollapsedRow done width="54%" />
        </Step>

        <Step show={shown >= 4}>
          <div className="rounded-lg border border-teal-deep/15 bg-white shadow-[0_14px_32px_rgb(3_40_64/0.14)]">
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
              <span aria-hidden="true" className="size-5 shrink-0 rounded-[5px] border-2 border-teal-deep" />
              <p className="min-w-0 flex-1 font-semibold leading-snug">Machine Selection &amp; Laser Power</p>
              <span className="text-teal-deep">
                <Chevron open />
              </span>
            </div>
            <div className="p-4">
              <div role="group" aria-label="Machine selection" onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)} onPointerLeave={() => setHovering(false)} className="group relative mx-auto mb-3 flex w-fit items-center gap-2.5">
                <span aria-hidden="true" className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1.5 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full bg-deep px-3 py-1 text-[13px] font-semibold text-white opacity-0 shadow-surface transition-[opacity,translate] duration-200 after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-x-[6px] after:border-t-[6px] after:border-x-transparent after:border-t-deep group-hover:translate-y-0 group-hover:opacity-100 group-has-[:focus-visible]:translate-y-0 group-has-[:focus-visible]:opacity-100">
                  click me!
                </span>
                {label(0)}
                {/* The switch: knob on the left for the first machine, on the right for the second */}
                <button
                  type="button"
                  role="switch"
                  aria-checked={selected === 1}
                  aria-label={MACHINES[1].name}
                  onClick={() => pick(selected === 1 ? 0 : 1)}
                  className="relative h-6 w-11 shrink-0 cursor-pointer rounded-full bg-[linear-gradient(160deg,var(--color-coral),var(--color-dusk))]"
                >
                  <span aria-hidden="true" className={`absolute left-[3px] top-[3px] size-[18px] rounded-full bg-white shadow-[1px_2px_4px_rgb(3_40_64/0.3)] transition-[translate] duration-500 ease-in-out ${selected === 1 ? "translate-x-5" : "translate-x-0"}`} />
                </button>
                {label(1)}
              </div>
              <div className="grid gap-x-6 sm:grid-cols-2">
                <LaserInput n={1} />
                <div className="mt-3 sm:mt-0">
                  <LaserInput n={2} />
                </div>
              </div>
              {/* Lasers 3 and 4 fold away on the dual-laser machine */}
              <div inert={dual} className={`${slide} ${dual ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"}`}>
                <div className="overflow-hidden">
                  <div className="grid gap-3 pt-3 sm:grid-cols-2 sm:gap-x-6">
                    <LaserInput n={3} />
                    <LaserInput n={4} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Step>

        <Step show={shown >= 5}>
          <CollapsedRow done={false} width="38%" />
        </Step>
        <Step show={shown >= 6}>
          <CollapsedRow done={false} width="50%" />
        </Step>
      </div>
      {/* Takes back the height lasers 3 and 4 give up, so the page below never jumps while this loops */}
      <div aria-hidden="true" className={`${slide} ${dual ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <div className="h-[104px] sm:h-[52px]" />
        </div>
      </div>
    </div>
  );
}
