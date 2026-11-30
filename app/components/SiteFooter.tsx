import { HearFromYou } from "./HearFromYou";
import { EMAIL, LINKEDIN, RESUME } from "./ui";

// Stamped when the site is built (see next.config.ts), so it moves on with each publish. Shown in Seattle's date.
const lastUpdated = new Date(process.env.LAST_UPDATED!);
const lastUpdatedText = lastUpdated.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "America/Los_Angeles" });

/**
 * `clearSidebar` nudges the content right on wide screens, out from under the case-study section list. `invite` opens
 * the footer with the invitation to get in touch (the home page).
 */
export function SiteFooter({ clearSidebar = false, invite = false }: { clearSidebar?: boolean; invite?: boolean }) {
  return (
    <footer id="contact" className={invite ? "border-t border-line" : undefined}>
      <div className={`mx-auto max-w-page px-6 pb-8 ${invite ? "pt-14" : "pt-10"} ${clearSidebar ? "xl:pl-56" : ""}`}>
        {invite && <HearFromYou className="mb-20" />}
        <div className="flex flex-wrap justify-between gap-4 text-sm">
          <p className="flex flex-wrap gap-x-3">
            <span>© 2026 Liz Stolnicki</span>
            {/* On narrow screens the date drops to its own line, where a dot would dangle */}
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span>
              Last Updated: <time dateTime={lastUpdated.toISOString()}>{lastUpdatedText}</time> &lt;3
            </span>
          </p>
          <nav aria-label="Elsewhere" className="flex gap-6 font-bold">
            <a href={`mailto:${EMAIL}`} className="underline underline-offset-4 hover:text-dusk">Email</a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-dusk">LinkedIn</a>
            <a href={RESUME} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-dusk">Resume</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
