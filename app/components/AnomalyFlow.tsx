"use client";

import { useRef } from "react";
import { useFrames } from "./useFrames";

export type Flow = {
  /** The names of the six steps, in order: submission, triage, ownership, containment, root cause and closing. */
  steps: string[];
};

/**
 * The animation, one frame at a time, as how long each lasts in ms:
 * 0 a page drops into Unassigned · 1 it shows up as a new anomaly · 2 it is assigned to a team and its record opens ·
 * 3 the owner menu drops down · 4 the owner is chosen · 5 a maintenance ticket is added · 6 containment is signed off ·
 * 7 the root cause is recorded · 8 it is closed · 9 the finished screen rests.
 */
export const ANOMALY_WAITS = [1500, 1700, 2300, 1600, 1600, 1800, 1900, 2300, 1900, 3500] as const;
const ARRIVED = 1;
const TRIAGED = 2;
const MENU = 3;
const OWNED = 4;
const TICKET = 5;
const CONTAINED = 6;
const ANALYZED = 7;
const CLOSED = 8;
/** Which step each frame belongs to; one past the last step means all are finished. */
const STEP_OF_FRAME = [0, 0, 1, 2, 2, 2, 3, 4, 5, 6];

function Check({ className = "size-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <path d="m5 13 4 4L19 7" />
    </svg>
  );
}

/** A grey line standing in for text. `show` draws it in from the left. */
function Line({ width, show = true }: { width: string; show?: boolean }) {
  return <span className={`block h-1.5 origin-left rounded-full bg-teal-deep/25 transition-[scale] duration-700 ${show ? "scale-x-100" : "scale-x-0"}`} style={{ width }} />;
}

/** The progress bar above the screen: one button per step, which jumps there. Phones name only the current step. */
function Steps({ steps, at, onPick }: { steps: string[]; at: number; onPick: (step: number) => void }) {
  const current = Math.min(at, steps.length - 1);
  return (
    <div className="mb-3">
      <ol aria-label="Steps. Choose one to jump to it." className="grid auto-cols-fr grid-flow-col gap-1.5">
        {steps.map((step, i) => (
          <li key={step} className="grid">
            <button type="button" aria-label={step} aria-current={current === i ? "step" : undefined} onClick={() => onPick(i)} className="group flex cursor-pointer flex-col justify-start py-2.5 text-center sm:py-1">
              <span className={`block h-1.5 w-full rounded-full transition-colors duration-500 ${at > i ? "bg-teal-deep" : at === i ? "bg-coral" : "bg-line group-hover:bg-grey"}`} />
              <span className={`mt-1.5 hidden min-h-9 w-full text-[13px] font-bold leading-snug underline decoration-transparent underline-offset-4 transition-colors duration-300 group-hover:decoration-current sm:block ${at >= i ? "text-deep" : "text-muted"}`}>
                {at > i && <Check className="mr-1 inline size-3 align-[-1px]" />}
                {step}
              </span>
            </button>
          </li>
        ))}
      </ol>
      <p aria-hidden="true" className="text-center text-[13px] font-bold sm:hidden">
        {current + 1}. {steps[current]}
      </p>
    </div>
  );
}

/** A little page falling into the tab it is drawn in: the anomaly form being submitted. */
function FallingPage({ large = false }: { large?: boolean }) {
  return (
    <svg viewBox="0 0 34 42" className={`anomaly-drop pointer-events-none absolute left-1/2 top-1/2 z-30 drop-shadow-[0_6px_8px_rgb(3_40_64/0.3)] ${large ? "h-[80px] w-[65px]" : "h-[46px] w-[37px]"}`}>
      <path d="M3 2h20l9 9v27a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#fff" stroke="#033f63" strokeWidth="2" strokeLinejoin="round" />
      <path d="M23 2v9h9" fill="#fdd5cf" stroke="#033f63" strokeWidth="2" strokeLinejoin="round" />
      <path d="M7 13h10" stroke="#f87666" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M7 21h20M7 27h20M7 33h13" stroke="#a2abab" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function Tab({ name, active, count = 0, children }: { name: string; active: boolean; count?: number; children?: React.ReactNode }) {
  return (
    <span className={`relative flex min-w-0 flex-auto items-center justify-center gap-1 border-b-[3px] px-1 py-2 text-[12px] font-bold transition-colors duration-500 first:rounded-tl-[12px] last:rounded-tr-[12px] @xl:basis-0 @xl:text-[14px] ${active ? "border-coral bg-white text-deep" : "border-transparent text-muted"}`}>
      <span className="truncate">{name}</span>
      <span className={`flex h-4 min-w-4 items-center justify-center rounded-full bg-coral px-1 text-[11px] leading-none text-deep transition-[scale] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${count ? "scale-100" : "hidden scale-0 @xl:flex"}`}>{count || ""}</span>
      {children}
    </span>
  );
}

/** Narrow screens leave out the equipment column, so the two menus fit. */
const COLUMNS = "grid grid-cols-[1fr_1fr_64px_84px] items-center gap-2 px-2 @xl:grid-cols-[1fr_0.8fr_1.4fr_84px_104px] @xl:gap-3 @xl:px-3";

/** A closed drop-down: `value` once chosen, the placeholder until then. `live` rings it while it is being used. */
function Select({ value, placeholder, live = false, done = false, className = "h-6" }: { value?: string | false; placeholder: string; live?: boolean; done?: boolean; className?: string }) {
  return (
    <span className={`flex w-full items-center justify-between gap-1 whitespace-nowrap rounded border-[1.5px] px-1.5 text-[12px] font-bold transition-[border-color,background-color,box-shadow] duration-500 ${done ? "border-[#6c8a60] bg-sage" : "bg-white"} ${live ? "border-coral shadow-[0_0_0_3px_rgb(248_118_102/0.3)]" : done ? "" : "border-deep/20"} ${className}`}>
      <span className={value ? "" : "text-muted"}>{value || placeholder}</span>
      <span className="text-[9px]">▼</span>
    </span>
  );
}

/** A named field of the opened anomaly. */
function Field({ label, className = "", children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={`flex min-w-0 flex-col gap-1 ${className}`}>
      <span className="truncate text-[12px] font-bold text-muted">{label}</span>
      {children}
    </div>
  );
}

const input = "flex h-8 items-center gap-1.5 rounded-md border-[1.5px] border-deep/20 bg-white px-2 text-[12px] font-bold transition-colors duration-500";

/** Someone assigned to part of the work: an "@" until then, afterwards a colored dot and a name line. */
function Owner({ set, tone, signed = false }: { set: boolean; tone: string; signed?: boolean }) {
  return (
    <span className={`${input} ${signed ? "!border-[#6c8a60] !bg-sand" : ""}`}>
      {set ? (
        <>
          <span className="size-4 shrink-0 rounded-full" style={{ background: tone }} />
          <span className="flex-1">
            <Line width="70%" />
          </span>
          {signed && <Check className="size-3.5 text-[#5f7a58]" />}
        </>
      ) : (
        <span className="text-muted">@</span>
      )}
    </span>
  );
}

function Button({ on = false, children }: { on?: boolean; children: React.ReactNode }) {
  return (
    <span className={`flex h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border-[1.5px] px-2.5 text-[12px] font-bold transition-colors duration-500 ${on ? "border-[#6c8a60] bg-sage text-deep" : "border-teal-deep text-teal-deep"}`}>
      {children}
    </span>
  );
}

/**
 * The screen itself at one moment of the animation. It takes its wide or narrow layout from the width of the nearest
 * `@container`. `bare` drops its own outline and fills the height it is given, for showing inside a device.
 */
export function AnomalyScreen({ frame, run, playing, bare = false }: { frame: number; run: number; playing: boolean; bare?: boolean }) {
  const arrived = frame >= ARRIVED;
  const triaged = frame >= TRIAGED;
  // Triage opens the record, over on the team's tab
  const opened = triaged;
  const owned = frame >= OWNED;
  const ticket = frame >= TICKET;
  const contained = frame >= CONTAINED;
  const analyzed = frame >= ANALYZED;
  const closed = frame >= CLOSED;
  const menu = frame === MENU;
  return (
    <div className={`bg-white text-left ${bare ? "flex h-full flex-col rounded-[13px]" : "rounded-[14px] border-2 border-teal-deep shadow-[0_14px_32px_rgb(3_40_64/0.14)]"}`}>
      <div className="flex rounded-t-[12px] border-b border-line bg-card">
        <Tab name="A&P" active={opened} />
        <Tab name="Maintenance" active={false} count={ticket ? 1 : 0} />
        <Tab name="Process" active={false} />
        <Tab name="Unassigned" active={!opened} count={arrived && !triaged ? 1 : 0}>
          {/* Drawn larger inside a device, which shrinks it */}
          {frame === 0 && playing && <FallingPage key={run} large={bare} />}
        </Tab>
      </div>

      {/* The table of new anomalies */}
      <div className="p-3 @xl:px-4">
        <p className="mb-2 text-[14px] font-bold">New anomalies</p>
        <div className="rounded-md border border-line">
          <div className={`${COLUMNS} rounded-t-[5px] bg-card py-1.5 text-[12px] font-bold text-muted`}>
            <span className="truncate">Anomaly</span>
            <span className="hidden truncate @xl:block">Equip.</span>
            <span className="truncate">What?</span>
            <span>Team</span>
            <span>Owner</span>
          </div>
          {/* The new one, which appears, gets a team and an owner, and is finally closed */}
          <div className={`${COLUMNS} relative z-10 border-t border-line py-1.5 transition-[background-color,box-shadow,opacity,translate] duration-500 ${arrived ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"} ${closed ? "bg-sand shadow-[inset_4px_0_0_#6c8a60]" : opened ? "bg-highlight/60 shadow-[inset_4px_0_0_var(--color-coral)]" : "bg-highlight/30"}`}>
            <Line width="80%" />
            <span className="hidden @xl:block">
              <Line width="60%" />
            </span>
            <Line width="90%" />
            <Select value={triaged && "A&P"} placeholder="Assign" live={frame === TRIAGED} />
            <span className="relative">
              {triaged ? <Select value={owned && "Jane Doe"} placeholder="Assign" live={menu || frame === OWNED} /> : <span className="flex h-6 items-center px-1.5 text-[12px] text-muted">—</span>}
              {/* The open owner menu, with the choice lighting up */}
              <span className={`absolute right-0 top-full z-20 mt-1 block w-[112px] origin-top rounded-md border-[1.5px] border-teal-deep bg-white p-1 text-[12px] font-bold shadow-[0_10px_22px_rgb(3_40_64/0.22)] transition-[opacity,scale,visibility] duration-300 ${menu ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0"}`}>
                <span className={`flex h-7 items-center rounded px-1.5 transition-colors duration-300 ${menu ? "bg-highlight delay-700" : ""}`}>Jane Doe</span>
                {["70%", "55%"].map((width) => (
                  <span key={width} className="flex h-7 items-center px-1.5">
                    <Line width={width} />
                  </span>
                ))}
              </span>
            </span>
          </div>
          {[["60%", "75%", "55%"], ["70%", "45%", "75%"]].map(([a, b, c]) => (
            <div key={a} className={`${COLUMNS} h-[33px] border-t border-line opacity-60`}>
              <Line width={a} />
              <span className="hidden @xl:block">
                <Line width={b} />
              </span>
              <Line width={c} />
              <Line width="60%" />
              <Line width="60%" />
            </div>
          ))}
        </div>
      </div>

      {/* What opens once an anomaly is selected; until then, an empty pane of the same size */}
      <div className="grid flex-1 content-start rounded-b-[12px] border-t border-line bg-page">
        <p className={`flex items-center justify-center p-4 text-center text-[13px] text-muted transition-opacity duration-300 [grid-area:1/1] ${opened ? "opacity-0" : "opacity-100"}`}>Select an anomaly to open it</p>
        <div className={`space-y-3 p-3 transition-[opacity,translate] duration-500 [grid-area:1/1] @xl:p-4 ${opened ? "translate-y-0 opacity-100 delay-300" : "translate-y-3 opacity-0"}`}>
          <div className="grid grid-cols-2 gap-3 @xl:grid-cols-4">
            <Field label="Anomalous?">
              <span className="flex h-8 items-center">
                <span className="flex size-6 items-center justify-center rounded border-2 border-teal-deep bg-white text-[#5f7a58]">{opened && <Check className="size-4" />}</span>
              </span>
            </Field>
            <Field label="NC #">
              <span className={input}>
                <span aria-hidden="true" className="text-muted">🔗︎</span>
                <span className="flex-1">
                  <Line width="75%" show={contained} />
                </span>
              </span>
            </Field>
            <Field label="Analysis">
              <Owner set={owned} tone="#5b8aa8" signed={analyzed} />
            </Field>
            <Field label="Containment">
              <Owner set={owned} tone="#f87666" signed={contained} />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Lightweight analysis">
              <span className="flex h-[62px] flex-col justify-center gap-2 rounded-md border-[1.5px] border-deep/20 bg-white px-2.5">
                <Line width="90%" show={analyzed} />
                <Line width="75%" show={analyzed} />
                <Line width="55%" show={analyzed} />
              </span>
            </Field>
            <Field label="Analysis photos">
              <span className="flex h-[62px] items-center justify-center gap-2 rounded-md border-[1.5px] border-dashed border-deep/25 bg-white px-2">
                {["#8fa9bc", "#b4c4ae", "#c9a9ae"].map((tone) => (
                  <span key={tone} className={`flex h-11 w-1/4 max-w-14 items-end overflow-hidden rounded transition-[opacity,scale] duration-500 ${analyzed ? "scale-100 opacity-100" : "scale-50 opacity-0"}`} style={{ background: `${tone}55` }}>
                    <span className="h-6 w-full [clip-path:polygon(0_100%,35%_20%,60%_70%,75%_45%,100%_100%)]" style={{ background: tone }} />
                  </span>
                ))}
              </span>
            </Field>
          </div>

          <div className="grid grid-cols-[1fr_118px] gap-3">
            <Field label="Final resolution">
              <span className="flex h-8 items-center rounded-md border-[1.5px] border-deep/20 bg-white px-2.5">
                <Line width="65%" show={analyzed} />
              </span>
            </Field>
            <Field label="Closure status">
              <Select value={closed ? "Closed" : "Open"} placeholder="Open" live={frame === CLOSED} done={closed} className="h-8" />
            </Field>
          </div>

          {/* Fixed places, so nothing shifts when a label changes */}
          <div className="grid grid-cols-2 gap-2 @xl:flex @xl:items-center">
            {/* The maintenance ticket, added only when one is needed */}
            <span className={`col-span-2 grid rounded-lg transition-[scale,box-shadow] duration-500 @xl:min-w-[212px] ${frame === TICKET ? "scale-105 shadow-[0_0_0_4px_rgb(108_138_96/0.3)]" : ""}`}>
              <Button on={ticket}>
                {ticket && <Check />}
                {ticket ? "Maint. ticket linked" : "Create maintenance ticket"}
              </Button>
            </span>
            <Button>Schedule blocker</Button>
            <span className="contents @xl:ml-auto @xl:flex @xl:gap-2">
              <Button on={analyzed}>
                {analyzed ? <Check /> : <span aria-hidden="true">+</span>}
                Root cause
              </Button>
              <Button>
                <span aria-hidden="true">+</span>AM category
              </Button>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * An anomaly worked through on a screen laid out like the owner's notebook sketch: team tabs, a table of new anomalies,
 * and the opened record below. A progress bar names the step, and choosing a step there jumps to it. Apart from a team
 * and a made-up owner, everything entered is drawn as grey lines; it is a representation, not the shipped design. It
 * loops while on screen; visitors who prefer reduced motion see it complete and still, and can look at any step.
 */
export function AnomalyFlow({ steps }: Flow) {
  const ref = useRef<HTMLElement>(null);
  const { frame, run, playing, jump } = useFrames(ref, ANOMALY_WAITS);

  return (
    <figure ref={ref} className="reveal">
      <Steps steps={steps} at={STEP_OF_FRAME[frame]} onPick={(step) => jump(STEP_OF_FRAME.indexOf(step), STEP_OF_FRAME.lastIndexOf(step))} />
      <div className="@container" role="img" aria-label="An anomaly dashboard. A submitted form drops into the Unassigned tab, is triaged to a team, which opens its record, and is given an owner, Jane Doe. A maintenance ticket is linked if needed, then containment is signed off, the root cause recorded and the anomaly closed.">
        <AnomalyScreen frame={frame} run={run} playing={playing} />
      </div>
      <figcaption className="mt-3 text-center text-[13px] text-muted">A representational screen based on my notebook sketch, not the shipped design.</figcaption>
    </figure>
  );
}
