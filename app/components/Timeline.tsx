"use client";

import { useEffect, useRef, useState } from "react";
import { Acronyms } from "./Acronyms";

export type Milestone = { date: string; label: string };

/** How long the line takes to travel from the first milestone to the last, in ms. */
const DURATION = 4200;

/**
 * A project timeline. The first time it scrolls into view, a line grows from the first milestone to the last
 * (left to right on wider screens, top to bottom on phones), and each milestone appears as the line reaches it.
 * Everything is visible without JavaScript, and visitors who prefer reduced motion see it complete.
 */
export function Timeline({ milestones }: { milestones: Milestone[] }) {
  const ref = useRef<HTMLDivElement>(null);
  // "still": fully drawn, no motion. "waiting": hidden until scrolled to. "playing": drawing.
  const [phase, setPhase] = useState<"still" | "waiting" | "playing">("still");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let started = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
          started = true;
          setPhase("playing");
          io.disconnect();
        } else if (!started) setPhase("waiting");
      },
      { threshold: [0, 0.35] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const hidden = phase === "waiting";
  const moving = phase === "playing";
  const steps = Math.max(1, milestones.length - 1);
  const step = DURATION / steps;
  const delay = (ms: number) => ({ transitionDelay: moving ? `${Math.round(ms)}ms` : "0ms" });

  return (
    <div ref={ref} className="relative">
      {/* The wide layout's single line, from the first dot to the last */}
      <span aria-hidden="true" className="absolute left-[65px] right-[65px] top-[108.5px] hidden h-[3px] rounded-full bg-line md:block" />
      <span
        aria-hidden="true"
        style={{ transitionDuration: moving ? `${DURATION}ms` : "0ms" }}
        className={`absolute left-[65px] right-[65px] top-[108.5px] hidden h-[3px] origin-left rounded-full bg-teal-deep transition-[scale] ease-linear md:block ${hidden ? "scale-x-0" : "scale-x-100"}`}
      />
      <ol className="md:relative md:h-[220px]">
        {milestones.map((m, i) => {
          const above = i % 2 === 0;
          return (
            <li
              key={`${m.date} ${m.label}`}
              style={{ "--x": `calc(65px + (100% - 130px) * ${i / steps})` } as React.CSSProperties}
              className="relative pb-6 pl-9 last:pb-0 md:absolute md:inset-y-0 md:left-[var(--x)] md:w-0 md:p-0"
            >
              {/* Phones: a segment of the vertical line down to the next dot */}
              {i < milestones.length - 1 && (
                <span
                  aria-hidden="true"
                  style={{ transitionDuration: moving ? `${Math.round(step)}ms` : "0ms", ...delay(i * step) }}
                  className={`absolute -bottom-[5px] left-[6.5px] top-[11px] w-[3px] origin-top bg-teal-deep transition-[scale] ease-linear md:hidden ${hidden ? "scale-y-0" : "scale-y-100"}`}
                />
              )}
              <span
                aria-hidden="true"
                style={delay(i * step)}
                className={`absolute left-0 top-[3px] size-4 rounded-full border-[3px] border-teal-deep bg-page md:-left-2 md:top-[102px] ${moving ? "transition-[scale] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]" : ""} ${hidden ? "scale-0" : "scale-100"}`}
              />
              <div
                style={delay(i * step + 100)}
                className={`md:absolute md:left-0 md:w-[140px] md:-translate-x-1/2 md:text-center ${above ? "md:bottom-[134px]" : "md:top-[134px]"} ${moving ? "transition-[opacity] duration-500" : ""} ${hidden ? "opacity-0" : "opacity-100"}`}
              >
                {/* The stem joining the words to their dot */}
                <span aria-hidden="true" className={`absolute left-1/2 hidden h-4 w-px bg-teal-deep/50 md:block ${above ? "top-full mt-1" : "bottom-full mb-1"}`} />
                <p className="text-[15px] font-bold leading-snug text-teal-deep">{m.date}</p>
                <p className="text-[15px] leading-snug"><Acronyms>{m.label}</Acronyms></p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
