"use client";

import { useCallback, useEffect, useState, type RefObject } from "react";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Steps through a looping animation while it is on screen. `waits` is how long each frame lasts, in ms (pass a constant
 * array). It starts over each time it comes back into view. Before any of that, and for visitors who prefer reduced
 * motion, it is on the last frame, so that frame should show the finished picture.
 *
 * With `onHover`, for a homepage card, it instead plays only while the visitor hovers (or keyboard-focuses) the card
 * (the `li`) it sits in, from the start each time, and returns to the last frame when they leave.
 *
 * `jump(to)` moves to a frame and carries on from there; for visitors who prefer reduced motion it shows `still`
 * instead and stays. `run` changes with every jump and rewind, for keying anything that has to start afresh.
 */
export function useFrames(ref: RefObject<Element | null>, waits: readonly number[], { onHover = false } = {}) {
  const [{ frame, run }, setAt] = useState({ frame: waits.length - 1, run: 0 });
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    if (onHover) {
      const card = el.closest("li");
      if (!card) return;
      const move = (frame: number, play: boolean) => {
        setPlaying(play);
        setAt((at) => ({ frame, run: at.run + 1 }));
      };
      const start = () => move(0, true);
      const stop = () => move(waits.length - 1, false);
      card.addEventListener("mouseenter", start);
      card.addEventListener("mouseleave", stop);
      card.addEventListener("focusin", start);
      card.addEventListener("focusout", stop);
      return () => {
        card.removeEventListener("mouseenter", start);
        card.removeEventListener("mouseleave", stop);
        card.removeEventListener("focusin", start);
        card.removeEventListener("focusout", stop);
        // A page that is left is kept, so don't leave it mid-play
        stop();
      };
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.4) setPlaying(true);
        else if (!entry.isIntersecting) {
          // Fully out of view: rewind, so it starts from the top next time
          setPlaying(false);
          setAt((at) => ({ frame: 0, run: at.run + 1 }));
        }
      },
      { threshold: [0, 0.4] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, onHover, waits]);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setAt({ frame: (frame + 1) % waits.length, run }), waits[frame]);
    return () => clearTimeout(timer);
  }, [playing, frame, run, waits]);

  const jump = useCallback((to: number, still = to) => {
    const reduced = reducedMotion();
    setAt((at) => ({ frame: reduced ? still : to, run: at.run + 1 }));
    setPlaying(!reduced);
  }, []);

  return { frame, run, playing, jump };
}
