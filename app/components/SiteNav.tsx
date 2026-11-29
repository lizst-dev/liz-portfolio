import Link from "next/link";
import { HomeLink } from "./HomeLink";
import { NavAutoHide } from "./NavAutoHide";
import { projects } from "../data/projects";

/**
 * The top bar: the hand-lettered name (a home link, which shrinks to the "LS" monogram once scrolled) on the left, the nav links on the right. The landing page (`landing`) keeps it
 * always visible; other pages let it hide on scroll down.
 */
export function SiteNav({ landing = false, currentSlug }: { landing?: boolean; currentSlug?: string }) {
  return (
    <header
      id="site-header"
      className="fixed inset-x-0 top-0 z-50 transition-[translate,opacity] duration-300 ease-out motion-reduce:transition-none data-[hidden=true]:pointer-events-none data-[hidden=true]:-translate-y-full data-[hidden=true]:opacity-0"
    >
      <NavAutoHide hide={!landing} />
      {/* A flat strip in the page color that appears once the page is scrolled, so the links never sit on top of text. */}
      <span aria-hidden="true" className="nav-paper pointer-events-none absolute inset-0 -z-10 border-b border-line bg-page" />
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-page items-center gap-[var(--g)] px-4 py-2 text-[16px] font-semibold text-deep [--g:1rem] min-[400px]:px-6 min-[400px]:text-[18px] sm:[--g:2rem]"
      >
        <HomeLink aria-label="Liz Stolnicki, home" className="brand mr-auto">
          {/* Hand-lettered artwork as masks, so each piece takes a site color (and turns light over a dark header) */}
          <span aria-hidden="true" className="brand-name bg-name" />
          <span aria-hidden="true" className="brand-mark">
            <span className="brand-l bg-name" />
            <span className="brand-s bg-coral" />
          </span>
        </HomeLink>
        {/* Work: hovering (or keyboard-focusing) it opens a menu of the case studies. Tapping still jumps to the work section. */}
        <div className="group relative">
          <Link href="/#work" className="nav-link">Work</Link>
          <div className="invisible absolute right-0 top-full z-10 w-max translate-y-1 pt-3 opacity-0 transition-[opacity,translate,visibility] duration-200 motion-reduce:transition-none group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-has-[:focus-visible]:visible group-has-[:focus-visible]:translate-y-0 group-has-[:focus-visible]:opacity-100">
            <ul aria-label="Case studies" className="rounded-card border border-line bg-card p-1.5">
              {projects.map((p) => {
                const current = p.slug === currentSlug;
                return (
                  <li key={p.slug}>
                    <Link
                      href={`/work/${p.slug}`}
                      aria-current={current ? "page" : undefined}
                      className="flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[15px] leading-snug transition-colors hover:bg-sand hover:text-dusk focus-visible:bg-sand aria-[current=page]:bg-sand aria-[current=page]:font-bold"
                    >
                      {p.name}
                      {current && <span aria-hidden="true" className="size-1.5 rounded-full bg-teal" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <Link href="/#about" className="nav-link">About</Link>
        <Link href="/#contact" className="nav-link">Contact</Link>
      </nav>
    </header>
  );
}
