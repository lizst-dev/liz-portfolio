import { ClipVideo } from "../ClipVideo";
import { type FindingGroup, type FindingLite } from "../../data/projects";
import { Media, Quote, Rich, SeverityBadge, SidePlaceholder } from "./basics";
import { Fig } from "./figures";

/** The recommendation card used under every finding, so they all look the same. */
export function RecCard({ recs }: { recs: string[] }) {
  return (
    <div className="reveal rounded-card bg-card p-5">
      <span className="rec-label mb-2 inline-block rounded-full bg-coral px-3.5 py-0.5 text-[14px] font-bold text-deep">
        {recs.length > 1 ? "Recommendations" : "Recommendation"}
      </span>
      <ul>
        {recs.map((r) => (
          <li key={r} className="flex items-start gap-3 border-b border-line/60 py-3 text-[17px] leading-snug last:border-b-0 last:pb-0.5">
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

function FindingRow({ f, flip }: { f: FindingLite; flip?: boolean }) {
  return (
    <li>
      <details open className="group rounded-card transition-colors open:bg-card">
        <summary className="flex cursor-pointer list-none items-start gap-3 rounded-card px-3 py-2.5 hover:bg-sand/50 focus-visible:outline-2 [&::-webkit-details-marker]:hidden">
          <span aria-hidden="true" className="pt-px text-[18px] text-teal-deep">→</span>
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-[18px] font-bold leading-snug">{f.title}</span>
              <SeverityBadge level={f.severity} label={`${f.severity} severity`} />
            </span>
            <span className="mt-0.5 block text-[16px] leading-snug text-muted">{f.takeaway}</span>
          </span>
          <span aria-hidden="true" className="pt-px text-[22px] leading-none text-teal-deep transition-transform duration-200 group-open:rotate-90 motion-reduce:transition-none">›</span>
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
    <ol className="space-y-24">
      {groups.map((g, gi) => (
        <li key={g.title} className="flex items-start gap-5">
          {/* Each number sticks while its group scrolls past, and the next number pushes it out of the way. */}
          <span aria-hidden="true" className="sticky top-24 w-12 shrink-0 self-start font-heading font-extrabold text-[28px] leading-none text-teal-deep">
            {String(gi + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="mb-6 font-body font-semibold text-h4 leading-[1.2]">{g.title}</h3>
            {g.media && (
              <div className="mb-10">
                <Media label={g.media} short />
              </div>
            )}
            <ul className="-mx-3 space-y-10">
              {g.findings.map((f) => <FindingRow key={f.title} f={f} flip={n++ % 2 === 1} />)}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
