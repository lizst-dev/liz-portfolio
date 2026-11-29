"use client";

import { useEffect, useRef, useState } from "react";

const NUMBER = /\d[\d,]*(?:\.\d+)?/g;
const DURATION = 1400;
/** Where a "0" starts when it counts down. */
const COUNTDOWN_FROM = 10;

const ease = (t: number) => 1 - Math.pow(1 - t, 3); // fast, then settling

/**
 * Shows a figure such as "10 months" or "150+ → ~1,000" and, the first time it scrolls into view, counts each
 * number in it up from zero (a 0 counts down from 10 instead). The final text is always in the page (and is
 * what screen readers get), and it also reserves the space, so nothing shifts while the numbers run.
 * Visitors who prefer reduced motion just see the final figure.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [progress, setProgress] = useState<number | null>(null); // null: not started; 0 to 1 while running

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION);
          setProgress(ease(t));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        setProgress(0);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const running = progress !== null && progress < 1;
  const shown =
    progress === null && typeof window !== "undefined"
      ? value
      : value.replace(NUMBER, (m) => {
          const target = Number(m.replace(/,/g, ""));
          const from = target === 0 ? COUNTDOWN_FROM : 0;
          const now = Math.round(from + (target - from) * (progress ?? 1));
          return m.includes(",") ? now.toLocaleString("en-US") : String(now);
        });

  return (
    <span ref={ref} className="relative block">
      {/* The finished figure: read by screen readers and holds the size while the numbers run. */}
      <span className={running ? "invisible" : undefined}>{value}</span>
      {running && (
        <span aria-hidden="true" className="absolute inset-0 tabular-nums">
          {shown}
        </span>
      )}
    </span>
  );
}
