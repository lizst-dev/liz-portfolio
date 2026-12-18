"use client";

import { useId, useRef, useState, type ReactNode } from "react";

/** An underlined tab bar over one panel at a time. Arrow keys, Home and End move between tabs. */
export function Tabs({ label, tabs }: { label: string; tabs: { label: string; content: ReactNode }[] }) {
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
      <div ref={list} role="tablist" aria-label={label} onKeyDown={onKeyDown} className="mb-6 grid auto-cols-fr grid-flow-col border-b border-line">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`-mb-px cursor-pointer border-b-[3px] px-2 py-2 text-small font-bold transition-colors ${
              i === active ? "border-plum text-deep" : "border-transparent text-muted hover:text-deep"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div key={active} role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`}>
        {tabs[active].content}
      </div>
    </div>
  );
}
