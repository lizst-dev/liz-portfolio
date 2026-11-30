"use client";

import { createContext, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

/** Acronym → what it stands for. */
type Terms = Record<string, string>;

const Glossary = createContext<{ terms: Terms; pattern: RegExp } | null>(null);

/** Turns on acronym blurbs for everything inside it. Without `terms`, text is shown as it is. */
export function AcronymProvider({ terms, children }: { terms?: Terms; children: React.ReactNode }) {
  const value = useMemo(() => {
    if (!terms) return null;
    // Longest first, and only as whole words, so "IT" isn't found inside "ITAR"
    const words = Object.keys(terms)
      .sort((a, b) => b.length - a.length)
      .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    return { terms, pattern: new RegExp(`(?<![\\w-])(${words.join("|")})(?![\\w-])`) };
  }, [terms]);
  return <Glossary.Provider value={value}>{children}</Glossary.Provider>;
}

/** A piece of text with a blurb on each acronym the page knows. */
export function Acronyms({ children }: { children: string }) {
  const glossary = useContext(Glossary);
  if (!glossary) return children;
  // Splitting on a captured pattern puts the acronyms at the odd places
  const parts = children.split(glossary.pattern);
  return parts.map((part, i) => {
    if (!(i % 2)) return part;
    const meaning = glossary.terms[part];
    // No blurb where the words have only just been spelled out: "root cause analysis (RCA)"
    return parts[i - 1].replace(/\s*\($/, "").toLowerCase().endsWith(meaning.toLowerCase()) && /\($/.test(parts[i - 1].trimEnd()) ? part : <Term key={i} word={part} meaning={meaning} />;
  });
}

/**
 * One acronym, dotted underneath. Its blurb, like the stickers', shows while the mouse is over it or it has keyboard
 * focus; on touch screens a tap shows it and a tap elsewhere puts it away.
 */
function Term({ word, meaning }: { word: string; meaning: string }) {
  const id = useId();
  const ref = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const away = (e: PointerEvent) => {
      if (e.target !== ref.current) close();
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", escape);
    // The blurb is pinned to the screen, so it goes once the word moves
    window.addEventListener("scroll", close, { capture: true, passive: true });
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("scroll", close, { capture: true });
      window.removeEventListener("resize", close);
    };
  }, [open]);

  return (
    <>
      <span
        ref={ref}
        tabIndex={0}
        data-acronym=""
        aria-describedby={open ? id : undefined}
        onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
        onClick={() => setOpen(true)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        className="cursor-pointer underline decoration-dotted decoration-2 underline-offset-4"
      >
        {word}
      </span>
      {open && <Blurb id={id} anchor={ref} text={meaning} />}
    </>
  );
}

/** The bubble itself: centered over its word (under it near the top of the screen) and kept within the screen's sides. */
function Blurb({ id, anchor, text }: { id: string; anchor: React.RefObject<HTMLSpanElement | null>; text: string }) {
  const bubble = useRef<HTMLSpanElement>(null);
  const point = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const word = anchor.current?.getBoundingClientRect();
    const el = bubble.current;
    const tip = point.current;
    if (!word || !el || !tip) return;
    const middle = word.left + word.width / 2;
    const width = el.offsetWidth;
    const left = Math.min(document.documentElement.clientWidth - width - 8, Math.max(8, middle - width / 2));
    // Leaves room for the bar along the top of the page
    const below = word.top - el.offsetHeight - 12 < 80;
    el.style.left = `${left}px`;
    el.style.top = `${below ? word.bottom + 10 : word.top - el.offsetHeight - 10}px`;
    el.style.visibility = "visible";
    tip.style.left = `${middle - left}px`;
    tip.className = `absolute -translate-x-1/2 border-x-[7px] border-x-transparent ${below ? "bottom-full border-b-[7px] border-b-teal-deep" : "top-full border-t-[7px] border-t-teal-deep"}`;
  }, [anchor, text]);

  // Drawn on the page itself, so no card or tilted note can clip or tip it
  return createPortal(
    <span
      ref={bubble}
      id={id}
      role="tooltip"
      style={{ visibility: "hidden" }}
      className="pointer-events-none fixed left-0 top-0 z-[70] block w-max max-w-[230px] rounded-xl bg-teal-deep px-3.5 py-2 text-center font-body text-[15px] font-semibold leading-snug text-white [--color-teal-deep:#033f63] [filter:drop-shadow(0_6px_10px_rgb(3_40_64/0.18))]"
    >
      {text}
      <span ref={point} aria-hidden="true" />
    </span>,
    document.body,
  );
}
