import { type Section } from "../../data/projects";
import { sentenceCase, slugify } from "./basics";
import { Framed } from "./SectionBody";
import { Acronyms } from "../Acronyms";
import { labelTone } from "./labelTones";

/** The page-colored backing of a stacked section, as wide as the content column. */
const SHEET =
  "sticky before:absolute before:-inset-x-6 before:inset-y-0 before:-z-10 before:bg-page before:content-['']";

/** A thin line and the faintest shadow along the top only: the clip cuts off any shadow down the sides. */
const SHEET_EDGE =
  "before:border-t before:border-line before:shadow-[0_-2px_4px_rgb(0_0_0/0.035)] before:[clip-path:inset(-8px_0_0_0)]";

/**
 * One top-level block of a case study. It slides up over the block before it (see StackedSections), and its id sits
 * on an anchor just above it, which keeps links to it accurate.
 */
export function Sheet({
  edge = true,
  id,
  labelledBy,
  className = "",
  children,
}: {
  /** The line and shadow along the top. */
  edge?: boolean;
  id?: string;
  labelledBy: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <div id={id} />
      <section data-stack aria-labelledby={labelledBy} className={`${SHEET} ${edge ? SHEET_EDGE : ""} ${className}`}>
        {children}
      </section>
    </>
  );
}

export function SectionBlock({ s, wide }: { s: Section; wide?: boolean }) {
  const id = slugify(s.heading);
  return (
    <Sheet id={id} labelledBy={`${id}-h`} className="py-16">
      {s.stickyLabel && (
        // Long findings sections keep their name in the left margin, reading upward, for the whole section.
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-10 hidden lg:block">
          <p className={`sticky top-36 pt-16 section-label ${labelTone(s)} [writing-mode:vertical-rl] rotate-180`}>
            {sentenceCase(s.heading)}
          </p>
        </div>
      )}
      {s.preface && <p className="reveal mb-12 font-heading font-extrabold text-h3 leading-[1.1] tracking-[-0.02em]">{s.preface}</p>}
      {s.statement ? (
        <>
          <p className={`reveal mb-2 section-label ${labelTone(s)}`}>{sentenceCase(s.heading)}</p>
          <h2 id={`${id}-h`} className="reveal font-heading font-extrabold text-h2 leading-[1.15] tracking-[-0.02em]">
            {s.paras?.[0]}
          </h2>
        </>
      ) : (
        <>
          {s.hideTitle ? (
            <h2 id={`${id}-h`} className="sr-only">{s.heading}</h2>
          ) : (
            <>
              {s.title && <p className={`reveal mb-1.5 section-label ${labelTone(s)}`}>{sentenceCase(s.heading)}</p>}
              <h2 id={`${id}-h`} className={`reveal ${s.outline ? "mb-5" : "mb-8"} font-heading font-extrabold text-h2 leading-[1.1] tracking-[-0.02em]`}>
                <Acronyms>{s.title ?? s.heading}</Acronyms>
              </h2>
            </>
          )}
          <Framed s={s} wide={wide} />
        </>
      )}
    </Sheet>
  );
}
