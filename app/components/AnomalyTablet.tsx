"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ANOMALY_WAITS, AnomalyScreen } from "./AnomalyFlow";
import { useFrames } from "./useFrames";

/** The width the screen is laid out at before being shrunk into the tablet, and the shape of the tablet's screen. */
const WIDTH = 800;
const SCREEN_SHAPE = 799.5 / 542.4;

/**
 * The anomaly screen playing, without its step bar, on the owner's tablet mockup turned landscape (backdrop and screen
 * made see-through). It fills as much of the surrounding size container as its shape allows. The screen is drawn above
 * the frame, so the falling page can come in from outside the tablet. Like the other homepage cards, it moves only while
 * its card is hovered or focused; touch screens and visitors who prefer reduced motion see the finished screen.
 */
export function AnomalyTablet({ label }: { label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const { frame, run, playing } = useFrames(ref, ANOMALY_WAITS, { onHover: true });

  useEffect(() => {
    const el = screen.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      // A page that is hidden measures nothing; keep the last size
      if (entry.contentRect.width) setScale(entry.contentRect.width / WIDTH);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} role="img" aria-label={label} className="relative aspect-[863/607] w-[min(100cqw,calc(100cqh*863/607))]">
      <Image src="/images/tablet-frame.png" alt="" fill sizes="(min-width: 768px) 460px, 100vw" quality={90} className="[filter:drop-shadow(0_8px_12px_rgb(3_40_64/0.22))]" />
      <div ref={screen} className="absolute left-[3.82%] top-[5.63%] h-[89.36%] w-[92.64%]">
        <div className={`@container origin-top-left ${scale ? "" : "invisible"}`} style={{ width: WIDTH, height: WIDTH / SCREEN_SHAPE, scale }}>
          <AnomalyScreen frame={frame} run={run} playing={playing} bare />
        </div>
      </div>
    </div>
  );
}
