"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { Footprint, LooseSticker, nextOrder, Peelable, usePeelDrag } from "./peelDrag";

type Align = "start" | "center" | "end";

/** Blurb colors from the site palette, each paired with white or ink text for at least WCAG AA contrast (4.5:1). */
const TONES = {
  navy: { box: "bg-teal-deep text-white", point: "border-b-teal-deep" },
  mauve: { box: "bg-accent text-white", point: "border-b-accent" },
  coral: { box: "bg-coral text-deep", point: "border-b-coral" },
  sage: { box: "bg-sage text-deep", point: "border-b-sage" },
  grey: { box: "bg-grey text-deep", point: "border-b-grey" },
} as const;

type Sticker = {
  src: string;
  alt: string;
  blurb: string;
  tone: keyof typeof TONES;
  width: number;
  height: number;
  w: number;
  wide: [number, number];
  narrow: [number, number];
  align: [Align, Align];
  tilt: number;
};

/**
 * Die-cut stickers of hand-drawn sketches scattered around the home page title, with short blurbs. `w` sets the size: large screens
 * show 68% of it, scaled by --su so the whole set fits one screen; phones and tablets show their own share. `wide` and
 * `narrow` place the sticker's center, as percentages across and down the hero, on large screens and on phones and
 * tablets; both leave the middle clear for the girl and title. On large screens they curve around the girl, in the
 * arrangement the owner made by dragging them, with flat drawings along the bottom, clear of the logos. `align` says how the
 * blurb lines up with its sticker (phones and tablets, then large screens) so it stays on screen. `tilt` is in degrees.
 */
const STICKERS: Sticker[] = [
  { src: "sketch-uw.png", alt: "University of Washington W", blurb: "Pumped to put my creative skills to work in grad school", width: 363, height: 263, w: 158, wide: [17, 11.5], narrow: [13, 7], align: ["start", "center"], tilt: -8, tone: "mauve" },
  { src: "sketch-coffee.png", alt: "Coffee cup", blurb: "On a mission to try all of Seattle's local coffee shops", width: 188, height: 264, w: 98, wide: [69, 13], narrow: [38, 7], align: ["center", "center"], tilt: -7, tone: "coral" },
  { src: "sketch-volleyball.png", alt: "Volleyball", blurb: "Did you know you're looking at the portfolio of a 2x Lower Rec League CHAMP?", width: 245, height: 246, w: 118, wide: [31, 13], narrow: [60, 7], align: ["center", "center"], tilt: 12, tone: "navy" },
  { src: "sketch-pastry.png", alt: "Chocolate-drizzled pastry", blurb: "Chocolate croissants are the superior pastry", width: 248, height: 164, w: 140, wide: [59, 87], narrow: [20, 21], align: ["start", "center"], tilt: 7, tone: "sage" },
  { src: "sketch-seahawks.png", alt: "Seattle Seahawks", blurb: "Hot take: Wouldn't be mad if we got a new QB", width: 433, height: 193, w: 200, wide: [76, 83], narrow: [84, 7], align: ["end", "center"], tilt: 7, tone: "navy" },
  { src: "sketch-michigan.png", alt: "Map of Michigan with a small heart", blurb: "Grew up in Grand Rapids and miss it every day", width: 305, height: 325, w: 125, wide: [88, 73], narrow: [60, 92], align: ["end", "end"], tilt: -8, tone: "sage" },
  { src: "sketch-milano.png", alt: "Milano Cortina 2026 Winter Olympics", blurb: "I fulfilled a lifelong dream & traveled to Italy to watch the 2026 Winter Olympic Games!", width: 321, height: 358, w: 140, wide: [90.5, 33], narrow: [50, 21], align: ["center", "end"], tilt: -5, tone: "coral" },
  { src: "sketch-seattle.png", alt: "Space Needle and Mount Rainier", blurb: "Moved to Seattle in 2023 and have been loving it", width: 486, height: 307, w: 215, wide: [84.5, 16], narrow: [85.5, 93.5], align: ["end", "center"], tilt: -6, tone: "grey" },
  { src: "sketch-dog.png", alt: "Sleeping dog", blurb: "My puppy, Ori <3", width: 309, height: 163, w: 165, wide: [41, 87], narrow: [80, 21], align: ["end", "center"], tilt: -6, tone: "mauve" },
  { src: "sketch-ski.png", alt: "Ski racer rounding a gate", blurb: "Fun fact: I learned to ski and downhill race simultaneously...wouldn't recommend if you like your limbs intact", width: 356, height: 292, w: 172, wide: [84, 54.5], narrow: [81, 79], align: ["end", "center"], tilt: 6, tone: "navy" },
  { src: "sketch-bookshelf.png", alt: "Shelf of books", blurb: "I have read 70 books so far in 2026, it's my coziest activity", width: 305, height: 258, w: 155, wide: [11, 72], narrow: [38, 93], align: ["center", "start"], tilt: -5, tone: "coral" },
  { src: "sketch-dayton.png", alt: "University of Dayton Flyers", blurb: "Go Flyers!", width: 388, height: 259, w: 168, wide: [24, 83], narrow: [14, 93], align: ["start", "center"], tilt: 9, tone: "grey" },
  { src: "sketch-mixer.png", alt: "Stand mixer", blurb: "Baking is my favorite side quest hobby", width: 282, height: 293, w: 120, wide: [16, 51.5], narrow: [50, 79], align: ["center", "center"], tilt: 8, tone: "sage" },
  { src: "sketch-lions.png", alt: "Detroit Lions", blurb: "Still sad over the playoff loss to the Commanders in 2025...", width: 398, height: 310, w: 182, wide: [9, 36], narrow: [18, 79], align: ["start", "start"], tilt: -10, tone: "navy" },
];

/** Where the blurb sits across its sticker, on phones and tablets and then on large screens. */
const NARROW_ALIGN: Record<Align, string> = {
  start: "left-0",
  center: "left-1/2 -translate-x-1/2",
  end: "right-0",
};
const WIDE_ALIGN: Record<Align, string> = {
  start: "lg:left-0 lg:right-auto lg:translate-x-0",
  center: "lg:left-1/2 lg:right-auto lg:-translate-x-1/2",
  end: "lg:left-auto lg:right-0 lg:translate-x-0",
};

const RESTING = "[filter:drop-shadow(0_1px_1px_rgb(3_40_64/0.28))_drop-shadow(0_7px_10px_rgb(3_40_64/0.16))]";
const LIFTED = "[filter:drop-shadow(0_2px_2px_rgb(3_40_64/0.25))_drop-shadow(0_14px_16px_rgb(3_40_64/0.2))]";

/** Where a visitor has put a sticker down, in percentages of the hero, plus how its blurb should open from there. */
type Spot = { x: number; y: number; align: Align; up: boolean };
/** A moved sticker remembers a spot for each layout, and how recently it was handled (the latest sits on top). */
type Moved = { wide?: Spot; narrow?: Spot; order: number };

/** The large-screen layout starts here (Tailwind's `lg`). */
const WIDE_QUERY = "(min-width: 1024px)";
/** Where a sticker sits in the hero, shared by the sticker and the shadow it leaves behind. */
const PLACE = "absolute left-[var(--sx)] top-[var(--sy)] w-[calc(var(--w)*0.48)] -translate-x-1/2 -translate-y-1/2 sm:w-[calc(var(--w)*0.68)] lg:left-[var(--x)] lg:top-[var(--y)] lg:w-[calc(var(--n)*0.68*var(--su))]";
const placeVars = (s: Sticker, wide: { x: number; y: number }, narrow: { x: number; y: number }) =>
  ({ "--w": `${s.w}px`, "--n": s.w, "--x": `${wide.x}%`, "--y": `${wide.y}%`, "--sx": `${narrow.x}%`, "--sy": `${narrow.y}%` }) as React.CSSProperties;

/** A company logo in the "Previously @" line, as a die-cut sticker that can be moved like the ones around it. The company name is its alt text, and `years` shows on hover. `tilt` is in degrees. */
export function LogoSticker({ name, years, src, w, h, fit, tilt }: { name: string; years: string; src: string; w: number; h: number; fit: string; tilt: number }) {
  return (
    <LooseSticker src={src} tip={years} tilt={tilt} className="relative block shrink-0" shadow={RESTING}>
      <Image src={src} alt={name} width={w} height={h} unoptimized draggable={false} className={`block w-auto max-w-none ${fit}`} />
    </LooseSticker>
  );
}

type Props = {
  sticker: Sticker;
  shown: boolean;
  moved?: Moved;
  setOpen: (src: string | null) => void;
  onLift: (src: string) => void;
  onDrop: (src: string, layout: "wide" | "narrow", spot: Spot) => void;
  onHome: (src: string, layout: "wide" | "narrow") => void;
};

function DraggableSticker({ sticker: s, shown, moved, setOpen, onLift, onDrop, onHome }: Props) {
  const { holder, setButton, art, face, flap, held, wasDragged, press } = usePeelDrag<HTMLLIElement>({
    tilt: s.tilt,
    onLift: () => {
      setOpen(null);
      onLift(s.src);
    },
    homeAt: (_, li) => {
      const box = li.parentElement!.getBoundingClientRect();
      const [x, y] = window.matchMedia(WIDE_QUERY).matches ? s.wide : s.narrow;
      return { x: box.left + window.scrollX + (x / 100) * box.width, y: box.top + window.scrollY + (y / 100) * box.height };
    },
    onHome: () => onHome(s.src, window.matchMedia(WIDE_QUERY).matches ? "wide" : "narrow"),
    onDrop: ({ x: across, y: down }, li) => {
      const box = li.parentElement!.getBoundingClientRect();
      const x = ((across - box.left) / box.width) * 100;
      const y = ((down - box.top) / box.height) * 100;
      const wide = window.matchMedia(WIDE_QUERY).matches;
      const align: Align = across < 150 ? "start" : across > document.documentElement.clientWidth - 150 ? "end" : "center";
      onDrop(s.src, wide ? "wide" : "narrow", { x, y, align, up: y > 70 });
    },
  });

  const wide: Spot = moved?.wide ?? { x: s.wide[0], y: s.wide[1], align: s.align[1], up: s.wide[1] > 70 };
  const narrow: Spot = moved?.narrow ?? { x: s.narrow[0], y: s.narrow[1], align: s.align[0], up: false };
  // Low in the hero, the blurb opens upward so it stays in view
  const upWide = wide.up ? "lg:top-auto lg:bottom-full lg:mt-0" : "lg:top-full lg:bottom-auto";
  const upNarrow = narrow.up ? "top-auto bottom-full" : "top-full";
  const id = `blurb-${s.src.split(".")[0]}`;
  const src = `/images/stickers/${s.src}`;

  return (
    <li
      ref={holder}
      style={{ ...placeVars(s, wide, narrow), zIndex: held ? 40 : shown ? 30 : moved?.order }}
      className={PLACE}
    >
      <button
        ref={setButton}
        type="button"
        data-sticker={s.src}
        aria-describedby={id}
        onPointerDown={press}
        // With a button held down the mouse is dragging something, so passing over doesn't open a blurb
        onPointerEnter={(e) => e.pointerType === "mouse" && e.buttons === 0 && setOpen(s.src)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}
        onClick={() => {
          if (!wasDragged()) setOpen(s.src);
        }}
        onFocus={() => setOpen(s.src)}
        onBlur={() => setOpen(null)}
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        style={{ rotate: `${s.tilt}deg` }}
        className={`pointer-events-auto block w-full select-none transition-[filter] duration-200 [-webkit-touch-callout:none] ${held ? "cursor-grabbing" : "cursor-grab"} ${shown ? LIFTED : RESTING}`}
      >
        <Peelable art={art} face={face} flap={flap} src={src}>
          <Image src={src} alt={s.alt} width={s.width} height={s.height} loading="eager" unoptimized draggable={false} className="h-auto w-full" />
        </Peelable>
      </button>
      {/* The little pointer stays under the middle of the sticker, however the blurb itself is lined up */}
      <span aria-hidden="true" className={`pointer-events-none absolute left-1/2 -translate-x-1/2 border-x-[7px] border-b-[7px] border-x-transparent ${TONES[s.tone].point} transition-[opacity,visibility] duration-200 ${upNarrow} ${narrow.up ? "mb-1.5 rotate-180" : "mt-1.5"} ${upWide} ${wide.up ? "lg:mb-1.5 lg:rotate-180" : "lg:mb-0 lg:mt-1.5 lg:rotate-0"} ${shown ? "visible opacity-100" : "invisible opacity-0"}`} />
      <span
        role="tooltip"
        id={id}
        className={`pointer-events-none absolute w-max max-w-[230px] rounded-xl px-3.5 py-2 text-center text-[15px] font-semibold leading-snug ${TONES[s.tone].box} transition-[opacity,visibility] duration-200 ${NARROW_ALIGN[narrow.align]} ${WIDE_ALIGN[wide.align]} ${upNarrow} ${narrow.up ? "mb-3" : "mt-3"} ${upWide} ${wide.up ? "lg:mb-3" : "lg:mb-0 lg:mt-3"} ${shown ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        {s.blurb}
      </span>
    </li>
  );
}

/**
 * Fills its nearest positioned parent. Only the stickers themselves catch the pointer. A sticker's blurb shows while
 * the mouse is over it or it has keyboard focus; on touch screens a tap shows it and a tap elsewhere puts it away.
 * Visitors can also drag stickers around: a corner peels back as one is picked up and lies flat where it is put down,
 * and a soft shadow marks where it began, which it snaps back into when put there. The new arrangement lasts until the
 * page is reloaded.
 */
export function HeroStickers() {
  const [open, setOpen] = useState<string | null>(null);
  const [moved, setMoved] = useState<Record<string, Moved>>({});

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!(e.target as Element).closest(`[data-sticker="${open}"]`)) setOpen(null);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  const onLift = useCallback((src: string) => {
    const order = nextOrder();
    setMoved((all) => ({ ...all, [src]: { ...all[src], order } }));
  }, []);
  const onDrop = useCallback((src: string, layout: "wide" | "narrow", spot: Spot) => {
    setMoved((all) => ({ ...all, [src]: { ...all[src], order: all[src]?.order ?? 1, [layout]: spot } }));
  }, []);

  /** Back where it began: forget the spot, and with none left in either layout, the shadow too. */
  const onHome = useCallback((src: string, layout: "wide" | "narrow") => {
    setMoved((all) => {
      const { [src]: was, ...others } = all;
      const rest = { ...was, [layout]: undefined };
      return rest.wide || rest.narrow ? { ...others, [src]: rest } : others;
    });
  }, []);

  return (
    <ul aria-label="Stickers" className="pointer-events-none absolute inset-0">
      {/* Under every sticker: a shadow where each moved one began */}
      {STICKERS.filter((s) => moved[s.src]).map((s) => (
        <li key={`from-${s.src}`} aria-hidden="true" style={placeVars(s, { x: s.wide[0], y: s.wide[1] }, { x: s.narrow[0], y: s.narrow[1] })} className={PLACE}>
          {/* The art itself, unseen, gives the shadow its exact size */}
          <span style={{ rotate: `${s.tilt}deg` }} className="relative block">
            <Image src={`/images/stickers/${s.src}`} alt="" width={s.width} height={s.height} unoptimized className="invisible h-auto w-full" />
            <Footprint src={`/images/stickers/${s.src}`} className="absolute inset-0" />
          </span>
        </li>
      ))}
      {STICKERS.map((s) => (
        <DraggableSticker key={s.src} sticker={s} shown={open === s.src} moved={moved[s.src]} setOpen={setOpen} onLift={onLift} onDrop={onDrop} onHome={onHome} />
      ))}
    </ul>
  );
}
