"use client";

import { useId, useRef, useState, type ReactNode } from "react";

/**
 * File-folder tabs over a stack of cards: the chosen tab joins its card. Every card is laid in the same spot, so the
 * height holds at the tallest one and the page doesn't jump on switching. Arrow keys, Home and End move between tabs.
 */
export function FolderTabs({ label, tabs }: { label: string; tabs: { label: string; tone: string; content: ReactNode }[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const list = useRef<HTMLDivElement>(null);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = tabs.length - 1;
    const next = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    list.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  };

  return (
    <div>
      {/* Pulled down over the card's top border, so the chosen tab (on top) opens into it */}
      <div ref={list} role="tablist" aria-label={label} onKeyDown={onKeyDown} className="relative z-10 -mb-[2px] flex pl-5">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`label relative -ml-2 cursor-pointer px-7 pb-2 pt-2.5 first:ml-0 sm:px-9 ${i === active ? "z-10 text-deep" : "text-deep/75 hover:text-deep"}`}
          >
            {/* The folder shape, stretched to the label; its bottom edge is left open */}
            <svg aria-hidden="true" viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible text-teal-deep">
              <path d="M0 40 L9 5 Q10.5 1 15 1 H85 Q89.5 1 91 5 L100 40" fill={t.tone} stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              {i !== active && <path d="M0 39 H100" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />}
            </svg>
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </div>
      <div className="grid">
        {tabs.map((t, i) => (
          <div key={t.label} role="tabpanel" id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`} className={`grid [grid-area:1/1] ${i === active ? "" : "invisible"}`}>
            {t.content}
          </div>
        ))}
      </div>
    </div>
  );
}
