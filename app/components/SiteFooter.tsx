import { btn, EMAIL, LINKEDIN, RESUME } from "./ui";

/** `clearSidebar` nudges the content right on wide screens, out from under the case-study section list. */
export function SiteFooter({ clearSidebar = false }: { clearSidebar?: boolean }) {
  return (
    <footer id="contact" className="relative overflow-hidden">
      <div className={`mx-auto max-w-page px-6 pb-8 pt-16 ${clearSidebar ? "xl:pl-56" : ""}`}>
        {/* The brand guide's "go big" block: one solid slab of color to close every page */}
        <div className="on-dusk relative mb-8 rounded-card bg-teal-deep px-6 py-14 text-white sm:px-12 sm:py-20">
          <h2 className="mb-10 max-w-[14ch] font-heading font-extrabold text-display">
            Let&apos;s work together.
          </h2>
          <a href={`mailto:${EMAIL}`} className={`${btn} !border-white bg-white text-teal-deep hover:bg-sand`}>Say hello</a>
        </div>
        <div className="flex flex-wrap justify-between gap-4 text-sm">
          <span>© 2026 Liz Stolnicki</span>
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
