import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "./components/SiteFooter";
import { ScrollToTop } from "./components/ScrollToTop";
import { HeroStickers } from "./components/HeroStickers";
import { SiteNav } from "./components/SiteNav";
import { btnSecondary } from "./components/ui";
import { ProjectCard } from "./components/ProjectCard";
import { projects } from "./data/projects";

function SectionTitle({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mb-10 font-heading font-extrabold text-h2">
      {children}
    </h2>
  );
}

/** A company logo in the "Previously @" line, as a die-cut sticker like the ones around it. The company name is its alt text. */
function Logo({ name, src, w, h, fit, tilt }: { name: string; src: string; w: number; h: number; fit: string; tilt: string }) {
  return (
    <Image
      src={src}
      alt={name}
      width={w}
      height={h}
      unoptimized
      className={`w-auto max-w-none shrink-0 [filter:drop-shadow(0_1px_1px_rgb(3_40_64/0.28))_drop-shadow(0_7px_10px_rgb(3_40_64/0.16))] ${fit} ${tilt}`}
    />
  );
}

export default function Home() {
  return (
    <>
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
          <div className="relative flex min-h-[880px] flex-col items-center justify-center text-center text-deep sm:min-h-[940px] lg:mx-auto lg:h-[clamp(470px,calc(100svh-100px),calc(660*var(--su)))] lg:min-h-0 lg:w-[min(100%,calc(1040*var(--su)))]">
            <Image
              src="/images/characters/daydreaming-sketch.png"
              alt="Sketch of a girl in a blue headband daydreaming, chin in hand"
              width={461}
              height={508}
              unoptimized
              loading="eager"
              className="mb-2 h-[170px] w-auto sm:h-[210px] lg:mb-[calc(8*var(--su))] lg:h-[calc(190*var(--su))]"
            />
            <h2 className="mb-6 font-heading text-[clamp(32px,calc(3.2*var(--hu)),58px)] font-extrabold leading-[1.05] tracking-[-0.02em] lg:text-[clamp(28px,calc(38*var(--su)),52px)]">
              Holistic UX & Product Design.
            </h2>
            {/* Quiet credibility row under the title */}
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              <span className="label text-muted">Previously @</span>
              <Logo name="P&amp;G" src="/images/logos/sticker-pg.png" w={182} h={182} fit="h-[56px]" tilt="-rotate-6" />
              <Logo name="Zimmer Biomet" src="/images/logos/sticker-zimmer-biomet.png" w={496} h={116} fit="h-[38px]" tilt="rotate-3" />
              <Logo name="Blue Origin" src="/images/logos/sticker-blue-origin.png" w={340} h={194} fit="h-[62px]" tilt="-rotate-3" />
            </div>
            <HeroStickers />
          </div>
        </section>

        {/* Work */}
        <section id="work" aria-labelledby="work-h" className="mx-auto max-w-page px-6 pb-24 pt-6">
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

        {/* About */}
        <section id="about" className="border-t border-line">
          <div className="mx-auto flex max-w-page flex-col gap-8 px-6 py-24 md:flex-row md:gap-8">
            <div className="md:flex-1">
              <SectionTitle>About</SectionTitle>
              <p className="text-[22px] font-semibold leading-[1.3]">
                I&apos;m Liz, and this is my dog, Ori.
              </p>
            </div>
            <div className="space-y-4 md:w-[50%] md:shrink-0">
              <p>
                I&apos;m a technical UX designer with a master&apos;s in
                Human-Centered Design and Engineering from the University of
                Washington. I&apos;m drawn to work that balances technical
                complexity with human need.
              </p>
              <p>
                I&apos;m looking for a full-time UX design role, especially in
                complex systems, enterprise applications, or health and
                wellness.
              </p>
              <Link href="/about" className={`${btnSecondary} mt-2`}>
                Learn more
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
