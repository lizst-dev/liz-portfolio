"use client";

import { useEffect } from "react";

/**
 * Makes each section of a case study slide up over the one before it, the way the page slides over the header.
 * A section (`data-stack`, already `position: sticky`) scrolls normally until its end, where the next one begins,
 * reaches the middle of the window. Then it holds there while the next one covers it. That holding point depends on the section's height,
 * so it is measured here. Each section follows an empty anchor, which never sticks and so always marks where the
 * section really sits in the page; links to a section point at the anchor.
 */
export function StackedSections() {
  useEffect(() => {
    const sheets = Array.from(document.querySelectorAll<HTMLElement>("[data-stack]"));
    if (!sheets.length) return;
    /** Where a section really sits on screen, and how far below that it is currently being held. */
    const real = (sheet: HTMLElement) => sheet.previousElementSibling!.getBoundingClientRect().top;
    const held = (sheet: HTMLElement) => sheet.getBoundingClientRect().top - real(sheet);

    /** `max` caps the holding point, to keep a section from moving right now. */
    const place = (sheet: HTMLElement, max = Infinity) => {
      const top = document.documentElement.clientHeight / 2 - sheet.offsetHeight;
      sheet.style.top = `${Math.min(top, max)}px`;
    };
    const placeAll = () => sheets.forEach((s) => place(s));

    // Opening or closing something changes a section's height, and so its holding point, which would make the section
    // jump. Instead, what was clicked stays put and the sections below move: a held section is first scrolled to
    // where it really sits, and one that got shorter is not pulled down to its new holding point.
    let touched: HTMLElement | null = null;
    const touch = (e: Event) => {
      touched = (e.target as HTMLElement).closest<HTMLElement>("[data-stack]");
    };
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const sheet = entry.target as HTMLElement;
        const shift = sheet === touched ? held(sheet) : 0;
        if (shift > 1) window.scrollBy({ top: -shift, behavior: "instant" });
        place(sheet, sheet === touched ? real(sheet) : undefined);
      }
    });
    sheets.forEach((s) => ro.observe(s));

    // Tabbing back into a covered section brings it out from underneath.
    const reveal = (e: FocusEvent) => {
      const el = e.target as HTMLElement;
      const sheet = el.closest<HTMLElement>("[data-stack]");
      if (!sheet || !el.matches(":focus-visible")) return;
      const next = sheets[sheets.indexOf(sheet) + 1];
      const box = el.getBoundingClientRect();
      if (!next || next.getBoundingClientRect().top >= box.bottom) return;
      const anchor = sheet.previousElementSibling!.getBoundingClientRect().top;
      window.scrollTo({ top: window.scrollY + anchor + box.top - sheet.getBoundingClientRect().top - 120, behavior: "instant" });
    };

    placeAll();
    window.addEventListener("resize", placeAll);
    document.addEventListener("pointerdown", touch, true);
    document.addEventListener("keydown", touch, true);
    document.addEventListener("focusin", reveal);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", placeAll);
      document.removeEventListener("pointerdown", touch, true);
      document.removeEventListener("keydown", touch, true);
      document.removeEventListener("focusin", reveal);
      sheets.forEach((s) => (s.style.top = ""));
    };
  }, []);
  return null;
}
