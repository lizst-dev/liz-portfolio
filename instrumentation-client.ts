// Next runs this in the browser before the page comes alive. It decides when the loading animation
// (app/components/PageLoader.tsx) is on screen, which it does by marking <html> with data-loading. It also marks <html>
// with data-traversed during a back or forward move, for app/components/ScrollToTop.tsx.

/** How long a page may take before the animation appears, and the least time it then stays, so it never just flickers. */
const PATIENCE = 300;
const LEAST = 500;
/** Gives up if the new page never arrives. */
const MOST = 20000;

let waiting = 0;
let watching = 0;
let leaving = 0;
let shownAt = 0;

const show = (on: boolean) => document.documentElement.toggleAttribute("data-loading", on);
const stopTimers = () => {
  window.clearTimeout(waiting);
  window.clearInterval(watching);
  window.clearTimeout(leaving);
};
/** Puts the animation away, once it has had its moment. */
const finish = () => {
  stopTimers();
  leaving = window.setTimeout(() => show(false), Math.max(0, shownAt + LEAST - Date.now()));
};

export function onRouterTransitionStart(url: string, type: "push" | "replace" | "traverse") {
  document.documentElement.toggleAttribute("data-traversed", type === "traverse");
  const from = window.location.pathname;
  // Back and forward return to a page already in hand, and a jump within the same page has nothing to load
  if (type === "traverse" || new URL(url, window.location.href).pathname === from) return finish();

  stopTimers();
  const began = Date.now();
  waiting = window.setTimeout(() => {
    // A busy browser can run this late, after the page is already there
    if (window.location.pathname !== from) return;
    shownAt = Date.now();
    show(true);
  }, PATIENCE);
  // The address changes at the moment the new page is put on screen
  watching = window.setInterval(() => {
    if (window.location.pathname !== from || Date.now() - began > MOST) finish();
  }, 50);
}

// Add ?loader to any address to hold the animation on screen and look at it
if (new URLSearchParams(window.location.search).has("loader")) window.addEventListener("load", () => show(true));
