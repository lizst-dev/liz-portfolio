import Image from "next/image";
import { HearFromYou } from "./HearFromYou";
import { EMAIL, LINKEDIN, RESUME } from "./ui";

// Stamped when the site is built (see next.config.ts), so it moves on with each publish. Shown in Seattle's date.
const lastUpdated = new Date(process.env.LAST_UPDATED!);
const lastUpdatedText = lastUpdated.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "America/Los_Angeles" });

/**
 * The invitation, with the owner's lighthouse drawing: the lighthouse stands opposite the words and the water runs
 * between the two edges of the page. From 768px up the words sit over the empty sky, centered between the top of the
 * lighthouse and the top of the water (3.9% and 73.5% of the way down the drawing); on phones the drawing follows them.
 * Past 1500px the drawing stops growing, and more of its own water fills in to the left edge.
 */
function Invitation() {
  return (
    <div className="relative pt-14 md:pt-6">
      <div className="relative">
        <div className="relative z-10 md:absolute md:inset-x-0 md:bottom-[26.5%] md:top-[3.9%] md:flex md:items-center">
          <div className="mx-auto w-full max-w-page px-6">
            <HearFromYou className="md:max-w-[560px] lg:max-w-[640px]" />
          </div>
        </div>
        {/* Both pictures are multiplied, so their white paper disappears into the page's graph paper */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 hidden h-[calc(1500px*465/3164)] w-[calc(100%_-_1500px)] bg-[url(/images/footer/water.webp)] bg-[length:auto_100%] bg-right bg-repeat-x mix-blend-multiply min-[1501px]:block"
        />
        <Image
          src="/images/footer/lighthouse.webp"
          alt="Drawing of a red lighthouse on a pier, with the water stretching away beside it"
          width={3164}
          height={1516}
          quality={90}
          sizes="(min-width: 1500px) 1500px, 100vw"
          className="pointer-events-none -mt-2 ml-auto h-auto w-full max-w-[1500px] mix-blend-multiply min-[360px]:-mt-14 md:mt-0"
        />
      </div>
    </div>
  );
}

/**
 * `clearSidebar` nudges the content right on wide screens, out from under the case-study section list. `invite` opens
 * the footer with the invitation to get in touch beside the owner's lighthouse drawing (the home and About pages).
 */
export function SiteFooter({ clearSidebar = false, invite = false }: { clearSidebar?: boolean; invite?: boolean }) {
  return (
    <footer id="contact" className={invite ? "border-t border-line" : undefined}>
      {invite && <Invitation />}
      <div className={`mx-auto max-w-page px-6 pb-8 ${invite ? "pt-8" : "pt-10"} ${clearSidebar ? "xl:pl-56" : ""}`}>
        <div className="flex flex-wrap justify-between gap-4 text-small">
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
