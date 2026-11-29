import Link from "next/link";
import { HomeLink } from "./HomeLink";
import { NavAutoHide } from "./NavAutoHide";
import { projects } from "../data/projects";
import { STATUS_TONE } from "./ui";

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
          <div className="invisible absolute -right-12 top-full sm:right-0 z-10 w-max translate-y-1 pt-3 opacity-0 transition-[opacity,translate,visibility] duration-200 motion-reduce:transition-none group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-has-[:focus-visible]:visible group-has-[:focus-visible]:translate-y-0 group-has-[:focus-visible]:opacity-100">
            {/* A miniature of the home page's project cards. It keeps the site's colors and corners over dark headers and on the
                black-and-white Uber page. */}
            <ul
              aria-label="Case studies"
              className="w-max overflow-hidden rounded-card border-2 border-teal-deep bg-white text-deep [--color-coral:#f87666] [--color-deep:#10232f] [--color-line:#dbe1da] [--color-teal-deep:#033f63] [--radius-card:16px]"
            >
              {projects.map((p) => {
                const current = p.slug === currentSlug;
                return (
                  <li key={p.slug} className="border-t border-line first:border-t-0">
                    <Link
                      href={`/work/${p.slug}`}
                      aria-current={current ? "page" : undefined}
                      className="flex items-center gap-4 whitespace-nowrap px-3 py-2 text-[15px] font-bold leading-snug hover:bg-teal-deep hover:text-white focus-visible:bg-teal-deep focus-visible:text-white focus-visible:outline-white focus-visible:-outline-offset-4 aria-[current=page]:bg-sand aria-[current=page]:hover:bg-teal-deep aria-[current=page]:focus-visible:bg-teal-deep"
                    >
                      <span className="mr-auto">{p.name}</span>
                      <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${STATUS_TONE[p.status.tone]}`}>{p.status.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <Link href="/about" className="nav-link">About</Link>
        <Link href="/#contact" className="nav-link">Contact</Link>
      </nav>
    </header>
  );
}
