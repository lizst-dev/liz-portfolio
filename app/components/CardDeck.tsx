"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Img = { src: string; width: number; height: number; alt: string };
type DeckCard = { front: Img; back: Img };

/** Where each card sits in the deck, front to back. Slots past the last are hidden behind it. */
const SLOTS = [
  { x: 0, y: 0, r: -3, o: 1, z: 5 },
  { x: 30, y: 10, r: 2, o: 1, z: 4 },
  { x: 58, y: 20, r: 7, o: 1, z: 3 },
];
const HIDDEN = { x: 58, y: 20, r: 7, o: 0, z: 1 };

/** Time the front card shows its back before it tucks away, and the gap before the next flip. */
const SHOW_BACK_MS = 1300;
const CYCLE_MS = 2900;

/**
 * A phone showing the app next to a hand of exercise cards. At rest it is a still picture. While the
 * homepage card it sits in (its closest <li>) is hovered or focused, the front card flips to show its
 * back, then slides behind the rest of the deck, so every exercise gets a turn.
 * Touch screens and visitors who prefer reduced motion see it still.
 */
export function CardDeck({ phone, cards }: { phone: Img; cards: DeckCard[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);
  const [flipped, setFlipped] = useState<number | null>(null);

  useEffect(() => {
    const li = root.current?.closest("li");
    if (!li) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timers: number[] = [];
    let current = 0;
    let running = false;
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));

    const cycle = () => {
      setFlipped(current);
      later(() => {
        current = (current + 1) % cards.length;
        setTop(current);
        // Once the old front card has tucked out of sight, turn it face-up again.
        later(() => setFlipped(null), 800);
      }, SHOW_BACK_MS);
      later(cycle, CYCLE_MS);
    };
    const start = () => {
      if (reduced.matches || running) return;
      running = true;
      later(cycle, 250);
    };
    const stop = () => {
      running = false;
      timers.forEach(window.clearTimeout);
      timers = [];
      current = 0;
      setTop(0);
      setFlipped(null);
    };
    li.addEventListener("mouseenter", start);
    li.addEventListener("mouseleave", stop);
    li.addEventListener("focusin", start);
    li.addEventListener("focusout", stop);
    return () => {
      timers.forEach(window.clearTimeout);
      li.removeEventListener("mouseenter", start);
      li.removeEventListener("mouseleave", stop);
      li.removeEventListener("focusin", start);
      li.removeEventListener("focusout", stop);
    };
  }, [cards.length]);

  return (
    <div ref={root} className="flex items-center justify-center gap-2 py-6 md:gap-6">
      <Image
        src={phone.src}
        alt={phone.alt}
        width={phone.width}
        height={phone.height}
        sizes="190px"
        className="h-auto w-[150px] drop-shadow-[0_12px_20px_rgba(28,41,39,0.3)] md:w-[190px]"
      />
      <div
        className="relative h-[300px] w-[210px] [perspective:1000px] md:h-[340px] md:w-[290px]"
        role="img"
        aria-label="Exercise cards that match the app, flipping through each exercise."
      >
        {cards.map((c, i) => {
          const slot = (i - top + cards.length) % cards.length;
          const s = SLOTS[slot] ?? HIDDEN;
          return (
            <div
              key={c.front.src}
              style={{ transform: `translate(${s.x}px, ${s.y}px) rotate(${s.r}deg)`, opacity: s.o, zIndex: s.z }}
              className="absolute left-0 top-0 w-[150px] drop-shadow-[0_6px_10px_rgba(28,41,39,0.28)] transition-[transform,opacity] duration-700 ease-out md:w-[200px]"
            >
              <div
                style={{ transform: flipped === i ? "rotateY(180deg)" : "rotateY(0deg)" }}
                className="relative transition-transform duration-700 ease-in-out [transform-style:preserve-3d]"
              >
                <Image
                  src={c.front.src}
                  alt=""
                  width={c.front.width}
                  height={c.front.height}
                  sizes="200px"
                  className="block h-auto w-full [backface-visibility:hidden]"
                />
                <Image
                  src={c.back.src}
                  alt=""
                  width={c.back.width}
                  height={c.back.height}
                  sizes="200px"
                  className="absolute inset-0 block h-auto w-full [backface-visibility:hidden] [transform:rotateY(180deg)]"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
