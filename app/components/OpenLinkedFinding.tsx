"use client";

import { useEffect } from "react";

/** Findings start closed, so a link to one (or an address ending in its id) opens it as it is reached. */
export function OpenLinkedFinding() {
  useEffect(() => {
    const open = (hash: string) => {
      if (!hash.startsWith("#finding-")) return;
      const details = document.getElementById(hash.slice(1))?.querySelector("details");
      if (details) details.open = true;
    };
    const click = (e: MouseEvent) => open((e.target as Element).closest("a")?.getAttribute("href") ?? "");
    const change = () => open(window.location.hash);
    change();
    document.addEventListener("click", click);
    window.addEventListener("hashchange", change);
    return () => {
      document.removeEventListener("click", click);
      window.removeEventListener("hashchange", change);
    };
  }, []);
  return null;
}
