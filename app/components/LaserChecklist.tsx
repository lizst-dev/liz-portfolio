"use client";

import { useRef } from "react";
import { useFrames } from "./useFrames";

/**
 * The animation, one frame at a time, as how long each lasts in ms:
 * 0 the machine step is open · 1 the quad laser is picked · 2 the step is checked off · 3 Laser power opens with two inputs ·
 * 4 the chosen machine is called out · 5 two more inputs unfold.
 */
const WAITS = [1400, 900, 1200, 1700, 1100, 4500] as const;
const PICKED = 1;
const CHECKED = 2;
const OPENED = 3;
const LINKED = 4;
const FOUR = 5;

/** Opens and closes a block by its height. */
function Fold({ open, children }: { open: boolean; children: React.ReactNode }) {
  return (
    <div className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
      <div className="overflow-hidden">{children}</div>
    </div>
  );
}

function Chevron({ open = false }: { open?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={`size-4 shrink-0 transition-[rotate] duration-300 ${open ? "rotate-90" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

/** A checklist box whose check draws itself in. */
function Box({ done }: { done: boolean }) {
  return (
    <span className="relative size-5 shrink-0 rounded-[5px] border-2 border-teal-deep">
      <svg viewBox="0 0 24 24" className="absolute -top-1.5 left-0 size-[23px] text-[#5f7a58]" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="m4 13 5 5L21 4" pathLength={1} strokeDasharray="1 1" className={`transition-[stroke-dashoffset,opacity] duration-500 ${done ? "opacity-100 [stroke-dashoffset:0]" : "opacity-0 [stroke-dashoffset:1]"}`} />
      </svg>
    </span>
  );
}

/** One section of the checklist: its box, its name and, when open, its contents. */
function Row({ title, done = false, open, children }: { title: React.ReactNode; done?: boolean; open: boolean; children: React.ReactNode }) {
  return (
    <div className={`rounded-lg border bg-white transition-[border-color,box-shadow] duration-500 ${open ? "border-teal-deep/25 shadow-[0_14px_32px_rgb(3_40_64/0.14)]" : "border-line shadow-[0_3px_8px_rgb(3_40_64/0.08)]"}`}>
      <div className="flex min-h-12 items-center gap-3 px-4 py-2">
        <Box done={done} />
        <p className="min-w-0 flex-1 font-semibold leading-snug">{title}</p>
        <span className="text-teal-deep">
          <Chevron open={open} />
        </span>
      </div>
      <Fold open={open}>{children}</Fold>
    </div>
  );
}

/** The chosen machine, in the one color that ties the choice to the inputs it adds. */
function Quad({ pulse = false }: { pulse?: boolean }) {
  return <span className={`inline-block whitespace-nowrap rounded-md bg-highlight px-1.5 transition-[scale,box-shadow] duration-500 ${pulse ? "scale-110 shadow-[0_0_0_3px_var(--color-coral)]" : ""}`}>Quad laser</span>;
}

function LaserInput({ n, added = false }: { n: number; added?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-16 shrink-0 text-[15px] font-semibold">Laser {n}</span>
      <span className={`h-9 min-w-0 flex-1 rounded-md border-2 ${added ? "border-coral bg-highlight/40" : "border-deep/20 bg-white"}`} />
      <span className="w-4 shrink-0 text-[15px] font-semibold text-muted">W</span>
    </div>
  );
}

/** A section not reached yet: faded, with a line standing in for its name. */
function LaterRow({ width }: { width: string }) {
  return (
    <div className="flex h-9 items-center gap-3 rounded-lg border border-line bg-white px-4 text-teal-deep opacity-45">
      <span className="size-5 shrink-0 rounded-[5px] border-2 border-teal-deep" />
      <span className="h-1.5 rounded-full bg-teal-deep/30" style={{ width }} />
      <span className="ml-auto">
        <Chevron />
      </span>
    </div>
  );
}

function Checklist({ frame }: { frame: number }) {
  const picked = frame >= PICKED;
  const checked = frame >= CHECKED;
  return (
    <div className="space-y-2">
      <Row done={checked} open={!checked} title={checked ? <>Machine selected: <Quad pulse={frame === LINKED} /></> : "Select machine"}>
        <div className="grid grid-cols-2 gap-3 border-t border-line p-4">
          {["Dual laser", "Quad laser"].map((name, i) => {
            const on = i === 1 && picked;
            return (
              <span key={name} className={`relative flex items-center gap-2.5 rounded-md border-2 px-3 py-2 text-[15px] font-semibold transition-colors duration-300 ${on ? "border-coral bg-highlight" : "border-deep/20 bg-white"}`}>
                <span className={`size-4 shrink-0 rounded-full border-2 transition-[border-width,border-color] duration-300 ${on ? "border-[5px] border-teal-deep" : "border-deep/35"}`} />
                {name}
                {/* The tap that picks it */}
                {i === 1 && <span className={`absolute right-5 top-1/2 size-7 -translate-y-1/2 rounded-full bg-deep/25 transition-[scale,opacity] duration-700 ${frame === 0 ? "scale-50 opacity-100" : "scale-[1.8] opacity-0"}`} />}
              </span>
            );
          })}
        </div>
      </Row>

      <Row open={frame >= OPENED} title="Laser power">
        <div className="border-t border-line p-4">
          {/* Says why the number of inputs is about to change */}
          <Fold open={frame >= LINKED}>
            {/* The padding leaves room for the pulse ring, which the fold would otherwise clip */}
            <p className="mb-2 py-1 text-center text-[15px] font-semibold leading-relaxed">
              <Quad pulse={frame === LINKED} /> <span aria-hidden="true">→</span> 4 laser inputs
            </p>
          </Fold>
          <div className="grid gap-x-6 gap-y-3 @[400px]:grid-cols-2">
            <LaserInput n={1} />
            <LaserInput n={2} />
          </div>
          <Fold open={frame >= FOUR}>
            <div className="grid gap-x-6 gap-y-3 pt-3 @[400px]:grid-cols-2">
              <LaserInput n={3} added />
              <LaserInput n={4} added />
            </div>
          </Fold>
        </div>
      </Row>

      <LaterRow width="38%" />
      <LaterRow width="50%" />
    </div>
  );
}

/**
 * An illustration of the operator checklist adapting to the machine: picking a quad laser machine checks off that step,
 * and the Laser power step goes from two inputs to four. It loops while on screen; visitors who prefer reduced motion
 * see it complete and still. It fills a narrow column when `compact`, and the laser inputs pair up where there is room.
 */
export function LaserChecklist({ compact = false }: { compact?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { frame } = useFrames(ref, WAITS);

  return (
    <div ref={ref} role="img" aria-label="A checklist: the quad laser machine is selected and that step is checked off. Because the machine is a quad laser, the Laser power step changes from 2 power inputs to 4." className={`@container mx-auto grid w-full py-2 ${compact ? "max-w-[420px] text-[16px]" : "sm:w-3/4"}`}>
      {/* Unseen copies of the tallest moments hold the space, so the page below never jumps while this loops */}
      {[0, FOUR].map((f) => (
        <div key={f} inert className="invisible [grid-area:1/1]">
          <Checklist frame={f} />
        </div>
      ))}
      <div className="[grid-area:1/1]">
        <Checklist frame={frame} />
      </div>
    </div>
  );
}
