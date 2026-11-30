"use client";

import { useLayoutEffect } from "react";
import { shown } from "./shown";

/**
 * Every page opens at its top, whether you arrive by a link or by the back or forward button. The one exception is a
 * link to a part of a page (a #hash, like Work or Contact), which goes straight to that part. Both are instant: the
 * site's smooth scrolling is only for moving within a page (see also `data-scroll-behavior` in app/layout.tsx, which
 * keeps Next from animating its own scrolling between pages).
 */
export function ScrollToTop() {
  useLayoutEffect(() => {
    const { hash } = window.location;
    // Set in instrumentation-client.ts as each move begins. (The popstate event is heard too late for this: the old
    // page can be back on screen before it.)
    const backOrForward = document.documentElement.hasAttribute("data-traversed");
    if (hash && !backOrForward) {
      // Other pages stay in the document, hidden, with ids of their own, so look only at what is showing
      shown(`#${CSS.escape(hash.slice(1))}`)[0]?.scrollIntoView({ behavior: "instant" });
      return;
    }
    const toTop = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    toTop();
    // After back or forward the browser then tries to restore the old place, so go to the top again once it has
    const again = [window.setTimeout(toTop, 0), window.setTimeout(toTop, 100)];
    return () => again.forEach((id) => window.clearTimeout(id));
  }, []);
  return null;
}
