import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "./components/SiteFooter";
import { ScrollToTop } from "./components/ScrollToTop";
import { HeroStickers, LogoSticker } from "./components/HeroStickers";
import { SiteNav } from "./components/SiteNav";
import { HomeAbout } from "./components/HomeAbout";
import { ProjectCard } from "./components/ProjectCard";
import { projects } from "./data/projects";

// A picture of this page, offered to search results (square) and link previews (wide). Remake both if the header changes.
const SHARE = { url: "/images/share/home.jpg", width: 1200, height: 630, alt: "Liz Stolnicki's home page: a sketch of a girl daydreaming above “Holistic UX & Product Design,” ringed by hand-drawn stickers." };
const THUMBNAIL = "https://www.lizstolnicki.com/images/share/home-square.jpg";

export const metadata: Metadata = {
  // The second surname is here on purpose,so a search for it finds the site. It shows in search results and the
  // browser tab, not on the page, and link previews (openGraph below) leave it out.
  title: "Liz Stolnicki (Overbeek) — UX & product designer",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Liz Stolnicki",
    title: "Liz Stolnicki — UX & product designer",
    description: "Portfolio of Liz Stolnicki, a holistic UX & product designer. Selected work: Blue Origin, Commit2Fit, Uber.",
    images: [SHARE],
  },
};

/** Tells search engines which picture stands for this page. */
const PAGE_DATA = { "@context": "https://schema.org", "@type": "WebPage", url: "https://www.lizstolnicki.com/", primaryImageOfPage: THUMBNAIL };

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PAGE_DATA) }} />
      <ScrollToTop />
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:border focus:border-deep focus:bg-card focus:px-4 focus:py-2"
      >
        Skip to work
      </a>

      <SiteNav landing />

      <main id="top" data-graph-paper="" className="relative">
        {/* Hero: the daydreaming girl sitting on the title in the middle of the plain page, with stickers all around */}
        <section className="mx-auto max-w-page px-6 pt-24 sm:pt-28 lg:max-w-none lg:pt-[84px]">
          <div className="relative flex min-h-[960px] max-[359px]:min-h-[1040px] flex-col items-center justify-center text-center text-deep sm:min-h-[1000px] lg:mx-auto lg:h-[clamp(470px,calc(100svh-100px),calc(660*var(--su)))] lg:min-h-0 lg:w-[min(100%,calc(1190*var(--su)))] lg:pb-[calc(200*var(--su)-80px)]">
            <Image
              src="/images/characters/daydreaming-sketch.png"
              alt="Sketch of a girl in a blue headband daydreaming, chin in hand"
              width={461}
              height={505}
              unoptimized
              loading="eager"
              className="mb-2 h-[170px] w-auto sm:h-[210px] lg:mb-[calc(8*var(--su))] lg:h-[calc(190*var(--su))]"
            />
            <h1 className="mb-3 lg:mb-[calc(8*var(--su))] font-heading text-[clamp(32px,calc(3.2*var(--hu)),58px)] font-extrabold leading-[1.05] tracking-[-0.02em] lg:text-[clamp(28px,calc(38*var(--su)),52px)]">
              Holistic UX & Product Design.
            </h1>
            {/* Background and goal, one line where there is room and two on phones */}
            <p className="mb-6 font-label text-[14px] font-semibold leading-snug text-muted sm:text-[16px] lg:mb-[calc(14*var(--su))] lg:text-[clamp(14px,calc(17*var(--su)),20px)]">
              <span className="block sm:inline">MS HCDE, UW 2027</span>
              <span aria-hidden="true" className="hidden sm:inline"> · </span>
              <span className="block sm:inline">Mechanical Engineer turned UX Designer</span>
            </p>
            {/* Quiet credibility row under the title */}
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              <span className="label text-muted">Previously @</span>
              <LogoSticker name="P&amp;G" years="2020-2022" src="/images/logos/sticker-pg.png" w={182} h={182} fit="h-[56px]" tilt={-6} />
              <LogoSticker name="Zimmer Biomet" years="2022-2023" src="/images/logos/sticker-zimmer-biomet.png" w={496} h={116} fit="h-[38px]" tilt={3} />
              <LogoSticker name="Blue Origin" years="2024-2025" src="/images/logos/sticker-blue-origin.png" w={340} h={194} fit="h-[62px]" tilt={-3} />
            </div>
            <HeroStickers />
          </div>
        </section>

        {/* Work */}
        <section id="work" aria-labelledby="work-h" className="mx-auto max-w-page px-6 pb-14 pt-6">
          {/* Named for screen readers only; the cards speak for themselves on screen */}
          <h2 id="work-h" className="sr-only">
            Selected work
          </h2>
          <ul className="mx-auto grid max-w-[960px] gap-7">
            {projects.map((p, i) => (
              <ProjectCard key={p.slug} project={p} number={i + 1} />
            ))}
          </ul>
        </section>

        <HomeAbout />
      </main>

      <SiteFooter invite />
    </>
  );
}
