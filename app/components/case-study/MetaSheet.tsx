import { type Project } from "../../data/projects";
import { STATUS_TONE } from "../ui";
import { Acronyms } from "../Acronyms";

/** The entry that leads the card, across its full width. */
const FEATURED = "Project type";

const lines = (v: string | string[]) => (Array.isArray(v) ? v : [v]);

/**
 * A case study's details, ruled like the home page's project cards: a header with the status, the project type across
 * the top on sage so it is read first, then the other entries in cells (three in a row, otherwise two by two). It keeps
 * the site's colors and corners on the black-and-white Uber page.
 */
export function MetaSheet({ project, className = "" }: { project: Project; className?: string }) {
  const featured = project.meta.find((m) => m.label === FEATURED);
  const cells = project.meta.filter((m) => m !== featured);
  const three = cells.length === 3;
  /** The rules between cells: on narrow screens they stack; wider, they sit side by side. */
  const rules = (i: number) =>
    three
      ? i > 0 ? "border-t min-[800px]:border-l min-[800px]:border-t-0" : ""
      : `${i > 0 ? "border-t" : ""} ${i === 1 ? "sm:border-t-0" : ""} ${i % 2 ? "sm:border-l" : ""}`;

  return (
    <div className={`overflow-hidden rounded-card border-2 border-teal-deep bg-white text-deep [--color-coral:#f87666] [--color-deep:#10232f] [--color-line:#dbe1da] [--color-teal-deep:#033f63] [--radius-card:20px] ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-teal-deep px-5 py-2">
        <p className="label">Project details</p>
        <p className={`rounded-full px-3 py-0.5 text-caption font-semibold ${STATUS_TONE[project.status.tone]}`}>{project.status.label}</p>
      </div>
      <dl className={`grid ${three ? "min-[800px]:grid-cols-[repeat(3,auto)]" : "sm:grid-cols-2"}`}>
        {featured && (
          <div className="col-span-full border-b-2 border-teal-deep bg-sand px-6 py-4">
            <dt className="label mb-1 text-muted">{featured.label}</dt>
            <dd className="text-h4 font-semibold"><Acronyms>{lines(featured.value).join(" · ")}</Acronyms></dd>
          </div>
        )}
        {cells.map((m, i) => (
          <div key={m.label} className={`border-line py-4 ${three ? (i ? "px-6 min-[800px]:px-3" : "px-6 min-[800px]:pr-3") : "px-6"} ${rules(i)}`}>
            <dt className="label mb-1 text-muted">{m.label}</dt>
            {lines(m.value).map((v) => (
              <dd key={v} className="text-small leading-snug"><Acronyms>{v}</Acronyms></dd>
            ))}
          </div>
        ))}
      </dl>
    </div>
  );
}
