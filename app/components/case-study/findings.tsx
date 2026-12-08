import { ClipVideo } from "../ClipVideo";
import { OpenLinkedFinding } from "../OpenLinkedFinding";
import { type FindingGroup, type FindingLite } from "../../data/projects";
import { Media, Quote, Rich, SEVERITY_TONE, SeverityBadge, SidePlaceholder, slugify } from "./basics";
import { Fig } from "./figures";

/** The recommendation card used under every finding, so they all look the same. */
export function RecCard({ recs }: { recs: string[] }) {
  return (
    <div className="reveal rounded-card bg-card p-5">
      <span className="rec-label mb-2 inline-block rounded-full bg-coral px-3.5 py-0.5 text-caption font-bold text-deep">
        {recs.length > 1 ? "Recommendations" : "Recommendation"}
      </span>
      <ul>
        {recs.map((r) => (
          <li key={r} className="flex items-start gap-3 border-b border-line/60 py-3 text-body leading-snug last:border-b-0 last:pb-0.5">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-[3px] size-5 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
            <span><Rich>{r}</Rich></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Where a finding sits on the page, for links to it. */
const findingId = (title: string) => `finding-${slugify(title)}`;

const SEVERITY_RANK = { High: 3, Medium: 2, Low: 1 } as const;

/**
 * Every finding on one tall card, highest severity first, each beside a three-step severity meter and linking down to
 * it. Ruled like the details card below it.
 */
export function FindingsGlance({ groups, className = "" }: { groups: FindingGroup[]; className?: string }) {
  const findings = groups.flatMap((g) => g.findings).sort((a, b) => SEVERITY_RANK[b.severity] - SEVERITY_RANK[a.severity]);
  return (
    <nav aria-labelledby="glance-h" className={`overflow-hidden rounded-card border-2 border-teal-deep bg-white text-deep [--color-deep:#10232f] [--color-line:#dbe1da] [--color-teal-deep:#033f63] [--radius-card:20px] ${className}`}>
      <div className="border-b-2 border-teal-deep px-4 py-2.5">
        <p id="glance-h" className="label">Findings at a glance</p>
      </div>
      <ol>
        {findings.map((f) => (
          <li key={f.title} className="border-t border-line first:border-t-0">
            <a href={`#${findingId(f.title)}`} className="group grid grid-cols-[52px_1fr] items-center gap-3 px-4 py-3 hover:bg-sand focus-visible:-outline-offset-2">
              <span className="flex flex-col items-center gap-1">
                <span aria-hidden="true" className="flex items-end gap-[3px]">
                  {[1, 2, 3].map((n) => (
                    <span key={n} style={{ height: 6 + n * 5, background: n <= SEVERITY_RANK[f.severity] ? SEVERITY_TONE[f.severity] : "var(--color-line)" }} className="w-2.5 rounded-sm" />
                  ))}
                </span>
                <span aria-hidden="true" className="caption">{f.severity === "Medium" ? "Med" : f.severity}</span>
                <span className="sr-only">{f.severity} severity: </span>
              </span>
              <span className="min-w-0 text-small font-semibold leading-snug underline-offset-4 group-hover:underline">{f.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function FindingRow({ f, flip }: { f: FindingLite; flip?: boolean }) {
  return (
    <li id={findingId(f.title)}>
      <details className="group rounded-card bg-card transition-[translate] duration-200 motion-safe:[&:not([open])]:hover:-translate-y-0.5">
        <summary className="flex cursor-pointer list-none items-start gap-3 rounded-card px-5 py-4 transition-colors hover:bg-sand/50 focus-visible:outline-2 [&::-webkit-details-marker]:hidden">
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-h4 font-semibold">{f.title}</span>
              <SeverityBadge level={f.severity} label={`${f.severity} severity`} />
            </span>
            <span className="mt-0.5 block text-small leading-snug text-muted">{f.takeaway}</span>
          </span>
          {/* A filled round chevron, so it reads as something to click */}
          <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center self-center rounded-full bg-teal-deep text-white">
            <svg viewBox="0 0 24 24" className="size-6 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </span>
        </summary>
        <div
          className={`grid gap-6 border-t border-line px-4 py-6 ${
            f.figure || f.clip || f.media ? `md:gap-10 ${flip ? "md:grid-cols-[minmax(0,1fr)_var(--side)] " : "md:grid-cols-[var(--side)_minmax(0,1fr)]"} ${f.clip ? "[--side:240px]" : "[--side:200px]"}` : ""
          }`}
        >
          {(f.figure || f.clip || f.media) && (
            <div className={`md:sticky md:top-28 md:self-start ${flip ? "md:order-2" : ""}`}>
              {f.figure ? (
                <Fig figure={f.figure} />
              ) : f.clip ? (
                <div className="mx-auto w-full" style={{ maxWidth: f.clip.maxWidth }}>
                  <ClipVideo {...f.clip} />
                </div>
              ) : (
                <SidePlaceholder label={f.media!} />
              )}
            </div>
          )}
          <div className="min-w-0 space-y-7">
            <ul className="list-disc space-y-2.5 pl-5 marker:text-teal">
              {f.points.map((pt) => (
                <li key={pt}>
                  <Rich>{pt}</Rich>
                </li>
              ))}
            </ul>
            {f.evidence && <Fig figure={f.evidence} />}
            {f.quote && (Array.isArray(f.quote) ? f.quote : [f.quote]).map((q) => <Quote key={q.text} {...q} />)}
            <RecCard recs={f.recs} />
          </div>
        </div>
      </details>
    </li>
  );
}

export function FindingsOutline({ groups }: { groups: FindingGroup[] }) {
  let n = 0; // running finding count, so the side images alternate down the page
  return (
    <>
    <OpenLinkedFinding />
    <ol className="space-y-12">
      {groups.map((g, gi) => (
        <li key={g.title} className="flex items-start gap-5">
          {/* Each number sticks while its group scrolls past, and the next number pushes it out of the way. */}
          <span aria-hidden="true" className="sticky top-24 w-12 shrink-0 self-start font-heading font-extrabold text-stat leading-none text-teal-deep">
            {String(gi + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="mb-6 font-body font-semibold text-h4">{g.title}</h3>
            {g.media && (
              <div className="mb-10">
                <Media label={g.media} short />
              </div>
            )}
            <ul className="-mx-3 space-y-3">
              {g.findings.map((f) => <FindingRow key={f.title} f={f} flip={n++ % 2 === 1} />)}
            </ul>
          </div>
        </li>
      ))}
    </ol>
    </>
  );
}
