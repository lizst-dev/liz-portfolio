"use client";

import { useEffect, useRef, useState } from "react";
import { PrinterHero } from "./PrinterHero";

/**
 * A small window onto the printer animation, for use inside the text. The 3D scene is only built once the window is
 * first on screen, so inside a closed section it waits until the section is opened.
 */
export function MiniPrinter({ label }: { label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const watch = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setSeen(true);
      watch.disconnect();
    });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  return (
    <div ref={box} className="relative mx-auto aspect-[16/10] w-full max-w-[440px] overflow-hidden rounded-control bg-[#0b0c0e]">
      {seen && <PrinterHero label={label} compact />}
    </div>
  );
}
