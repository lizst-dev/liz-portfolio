"use client";

import { useEffect } from "react";

/**
 * Hides the top bar (`#site-header`) while scrolling down and brings it back on a small scroll up,
 * when near the top of the page, when the mouse moves to where the bar sits, or when it receives keyboard focus. It only toggles `data-hidden` on the
 * header (styled in SiteNav), so nothing re-renders on scroll.
 */
export function NavAutoHide({ hide = true }: { hide?: boolean }) {
  useEffect(() => {
    const header = document.getElementById("site-header");
    if (!header) return;
    const TOP = 80; // always visible this close to the top
    const STEP = 6; // ignore tiny scroll jitters
    // Over a dark case-study header the nav turns light, until the content scrolls up over that header.
    const dark = document.querySelector<HTMLElement>("[data-dark-hero]");
    const tint = () => { if (dark) header.setAttribute("data-light", String(window.scrollY < dark.offsetHeight - 70)); };
    tint();
    let last = window.scrollY;
    const set = (hidden: boolean) => header.setAttribute("data-hidden", String(hidden));
    // Once scrolled off the top, the nav gets a flat backing so it never sits bare on top of page text.
    // A busy photo header (marked data-paper-hero) gets the strip from the start.
    const busy = Boolean(document.querySelector("[data-paper-hero]"));
    // A header with open sky under the nav (data-clear-hero) stays bare until the content scrolls up to the bar.
    const sky = document.querySelector<HTMLElement>("[data-clear-hero]");
    // The full name also shrinks to the monogram as soon as the page moves (data-shrunk).
    const mark = () => {
      const bare = sky ? sky.offsetHeight - 70 : 60;
      header.setAttribute("data-scrolled", String(busy || window.scrollY > bare));
      header.setAttribute("data-shrunk", String(window.scrollY > 24));
    };
    mark();
    const onScroll = () => {
      tint();
      mark();
      if (!hide) return;
      const y = window.scrollY, dy = y - last;
      if (y < TOP) set(false);
      else if (dy > STEP) { if (!header.matches(":hover")) set(true); } // stay put while the pointer is on the bar
      else if (dy < -STEP) set(false);
      if (Math.abs(dy) > STEP || y < TOP) last = y;
    };
    const show = () => set(false);
    // Moving the mouse to the top of the page, where the bar normally sits, brings it back.
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || header.getAttribute("data-hidden") !== "true") return;
      const r = header.getBoundingClientRect(); // only moved vertically, so left/right still mark where it sits
      if (e.clientY <= 72 && e.clientX >= r.left - 48 && e.clientX <= r.right + 48) set(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    header.addEventListener("focusin", show);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      header.removeEventListener("focusin", show);
      header.removeAttribute("data-hidden");
      header.removeAttribute("data-light");
      header.removeAttribute("data-scrolled");
      header.removeAttribute("data-shrunk");
    };
  }, []);
  return null;
}
