"use client";

import { useEffect, useRef } from "react";

/**
 * A silent phone recording for a homepage card that plays only while the visitor hovers (or keyboard-focuses)
 * the card it sits in, and rewinds to its still poster when they leave. Touch screens and visitors who prefer
 * reduced motion just see the poster. The video doesn't download until it is needed.
 */
export function HoverVideo({
  mp4,
  webm,
  poster,
  width,
  height,
  alt,
  className,
}: {
  mp4: string;
  webm?: string;
  poster: string;
  width: number;
  height: number;
  alt: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    const card = v?.closest("li");
    if (!v || !card) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    v.muted = true;
    const play = () => {
      if (reduced.matches) return;
      v.preload = "auto";
      void v.play().catch(() => {});
    };
    const stop = () => {
      v.pause();
      v.currentTime = 0;
    };
    card.addEventListener("mouseenter", play);
    card.addEventListener("mouseleave", stop);
    card.addEventListener("focusin", play);
    card.addEventListener("focusout", stop);
    return () => {
      card.removeEventListener("mouseenter", play);
      card.removeEventListener("mouseleave", stop);
      card.removeEventListener("focusin", play);
      card.removeEventListener("focusout", stop);
    };
  }, []);

  return (
    <video
      ref={ref}
      poster={poster}
      width={width}
      height={height}
      muted
      loop
      playsInline
      preload="none"
      role="img"
      aria-label={alt}
      className={className}
    >
      {webm && <source src={webm} type="video/webm" />}
      <source src={mp4} type="video/mp4" />
    </video>
  );
}
