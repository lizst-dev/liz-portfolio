"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * The logo in the nav, a link home. From another page it goes home (which opens at the top); when you're already
 * on the home page, Next would leave you where you are, so scroll back to the top instead.
 */
export function HomeLink({ className, children, ...rest }: { className?: string; children: ReactNode; "aria-label"?: string }) {
  const pathname = usePathname();
  return (
    <Link
      href="/"
      className={className}
      {...rest}
      onClick={(e) => {
        if (pathname !== "/") return;
        e.preventDefault();
        // Instant, like the case-study pages (ScrollToTop): a smooth scroll back up a long page is slow and not reliable everywhere.
        window.scrollTo({ top: 0, behavior: "instant" });
        if (window.location.hash) history.replaceState(null, "", "/");
      }}
    >
      {children}
    </Link>
  );
}
