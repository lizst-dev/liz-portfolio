"use client";

import { useLayoutEffect } from "react";
import { shown } from "./shown";

// When the page arrives through the back or forward button, the browser's own scroll position
// should win, so remember that a popstate just happened.
let poppedAt = 0;
if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => {
    poppedAt = Date.now();
  });
}

/**
 * Next keeps the current scroll position when you move between pages whose top is still on screen,
 * so jumping from the bottom of one case study to another landed at the bottom. This puts a case
 * study at its top when you arrive by clicking a link, instantly (the site's smooth scrolling would
 * otherwise animate it). Back and forward keep your old place, and a link with a #hash is left to the browser.
 *
 * The home page (`home`) always opens at its top, back and forward included. Arriving by a #hash link there goes
 * straight to that part, so it never shows the bottom first and then slides up.
 */
export function ScrollToTop({ home = false }: { home?: boolean }) {
  useLayoutEffect(() => {
    const { hash } = window.location;
    if (hash) {
      // Other pages stay in the document, hidden, with ids of their own, so look only at what is showing
      if (home) shown(`#${CSS.escape(hash.slice(1))}`)[0]?.scrollIntoView({ behavior: "instant" });
      return;
    }
    if (!home && Date.now() - poppedAt < 1500) return;
    const toTop = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    toTop();
    if (!home) return;
    // Once more after the browser has had its turn at restoring the old place
    const frame = requestAnimationFrame(toTop);
    return () => cancelAnimationFrame(frame);
  }, [home]);
  return null;
}
