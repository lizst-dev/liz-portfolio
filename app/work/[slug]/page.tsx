import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ScrollToTop } from "../../components/ScrollToTop";
import { CaseTracker } from "../../components/CaseTracker";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteNav } from "../../components/SiteNav";
import { CardVideo } from "../../components/CardVideo";
import { YouTubeEmbed } from "../../components/YouTubeEmbed";
import { CountUp } from "../../components/CountUp";
import { HeaderVideo } from "../../components/HeaderVideo";
import { StackedSections } from "../../components/StackedSections";
import { PrinterHero } from "../../components/PrinterHero";
import { btnPrimary, glass, pill } from "../../components/ui";
import { getProject, projects } from "../../data/projects";
import { Media, Rich, slugify } from "../../components/case-study/basics";
import { SectionBlock, Sheet } from "../../components/case-study/Sheet";
import { Collapse, Pic } from "../../components/case-study/figures";
import { TapedNote } from "../../components/case-study/blocks";
import { FindingsGlance } from "../../components/case-study/findings";
import { LaserChecklist } from "../../components/LaserChecklist";
import { MiniPrinter } from "../../components/MiniPrinter";
import { AcronymProvider, Acronyms } from "../../components/Acronyms";
import { MetaSheet } from "../../components/case-study/MetaSheet";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} — Liz Stolnicki`,
    description: project.cardSummary,
  };
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  // The page header: a dedicated photo if the project has one, otherwise the same image as its homepage card.
  const scene = project.headerScene;
  const hero = project.headerPlaceholder ? undefined : scene ? { src: "", alt: scene.alt, stripeRgb: scene.stripeRgb } : (project.headerImage ?? project.heroImage);
  const photoHeader = Boolean(project.headerImage || scene);
  // To push a share of the image off the bottom, its box runs on below the header by that much of the image's height:
  // measured against the width where the width sets the image's size, and against the header where the height does.
  const trim = !scene && project.headerImage?.trimBottom;
  const below = trim ? `calc(-1 * max(${((trim * 100 * project.headerImage!.height) / project.headerImage!.width).toFixed(2)}vw, ${((trim * 100) / (1 - trim)).toFixed(2)}%))` : undefined;
  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];
  const tracker = [
    { id: "tldr", label: "TL;DR" },
    ...project.sections.map((s) => ({ id: slugify(s.heading), label: s.heading })),
  ];

  return (
    // The Uber case study alone uses the Base look (see [data-theme="base"] in globals.css). `contents` adds no box.
    <div data-theme={slug === "uber" ? "base" : undefined} className="contents">
      <div
        aria-hidden="true"
        className="read-progress fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-teal"
      />
      <ScrollToTop />
      <StackedSections key={slug} />
      <SiteNav currentSlug={slug} />
      <CaseTracker items={tracker} />

      <AcronymProvider terms={project.acronyms}>
      <main id="top" className={`relative overflow-x-clip bg-[linear-gradient(to_bottom,var(--color-fade),transparent_520px)] ${hero ? "" : "pt-28"}`}>
        {/* Header: full bleed and pinned to the top of the page; the content below scrolls up and over it. */}
        {hero && (
          <div data-dark-hero={scene || project.headerImage?.dark ? "" : undefined} data-paper-hero={!scene && project.headerImage?.paper ? "solid" : slug === "commit2fit" ? "" : undefined} data-clear-hero={!scene && project.headerImage?.clearSky ? "" : undefined} className={`sticky top-0 z-0 h-[clamp(240px,44svh,440px)] md:h-[clamp(300px,min(55svh,calc(58.5vw)),820px)] ${trim ? "overflow-hidden" : ""}`}>
            <div className="absolute inset-0" style={below ? { bottom: below } : undefined}>
              {scene ? (
                <PrinterHero label={scene.alt} />
              ) : (
              <Image
                src={hero.src}
                alt={hero.alt}
                fill
                quality={90}
                sizes="100vw"
                preload
                className={`object-cover ${photoHeader ? "object-[40%_50%]" : "object-[35%_50%]"}`}
                style={(project.headerVideo?.focus ?? project.headerImage?.focus) ? { objectPosition: project.headerVideo?.focus ?? project.headerImage?.focus } : undefined}
              />
              )}
              {project.headerVideo && <HeaderVideo {...project.headerVideo} />}
              {/* Under a nav with white links: shade the top of the photo so they stay readable */}
              {!scene && project.headerImage?.dark && (
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[200px] bg-[linear-gradient(to_bottom,rgb(16_35_47/0.5),rgb(16_35_47/0.3)_40%,transparent)]" />
              )}
              {!scene && project.headerImage?.credit && (
                <p className="absolute bottom-3 right-3 rounded-full bg-black/55 px-3 py-1 text-[13px] leading-tight text-white">
                  {project.headerImage.credit}
                </p>
              )}
            </div>
          </div>
        )}
        <div id="case-content" className={hero ? "relative z-10 bg-page pt-4" : ""}>
        {hero && (
          <div
            aria-hidden="true"
            className="stripe-edge pointer-events-none absolute inset-x-0 top-0"
            style={{ "--stripe-rgb": hero.stripeRgb } as React.CSSProperties}
          />
        )}
        <div className="mx-auto max-w-[800px] px-6">
          {!hero && <Media label={project.heroMedia} hero />}

          {/* Title */}
          <header className="pb-14 pt-10">
            <p className={`${project.logo ? "mb-6" : "mb-4"} flex items-center gap-3 text-[17px] font-bold`}>
              {project.logo ? (
                <Image
                  src={project.logo.src}
                  alt={project.name}
                  width={project.logo.width}
                  height={project.logo.height}
                  quality={90}
                  sizes="364px"
                  className="h-auto w-[152px] sm:w-[182px]"
                />
              ) : (
                <>
                  <span aria-hidden="true" className="size-3.5 shrink-0 rounded-full bg-coral sm:size-4" />
                  {/* The name set like the one in the nav, at about the height of the other case studies' logos. */}
                  <span className="font-heading text-[30px] font-extrabold leading-none text-name sm:text-[40px]">{project.name}</span>
                </>
              )}
              <span aria-hidden="true" className="h-10 w-px bg-deep/25 sm:h-12" />
              <span className="label text-muted">{project.kicker.split("·")[1]?.trim() ?? project.kicker}</span>
            </p>
            <h1
              className={`mb-6 font-heading font-extrabold leading-[1.05] tracking-[-0.02em] ${
                project.headline.length > 100
                  ? "text-h2 leading-[1.15]"
                  : "text-display"
              }`}
            >
              {project.headline}
            </h1>
            <ul className="flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <li key={t} className={pill}>
                  {t}
                </li>
              ))}
            </ul>
          </header>

          {/* TL;DR */}
          <Sheet edge={false} id="tldr" labelledBy="tldr-h" className="pb-14">
            {/* The results in large type, before any reading */}
            {project.highlights && (
              <ul aria-label="Results at a glance" className="reveal mb-10 grid divide-y divide-teal-deep/20 rounded-card bg-sand px-6 py-2 sm:grid-cols-[1fr_1fr_1.3fr] sm:divide-x sm:divide-y-0 sm:px-0 sm:py-5">
                {project.highlights.map((h) => (
                  <li key={h.label} className="py-3 sm:px-5 sm:py-0">
                    <span className="block whitespace-nowrap font-heading text-[clamp(30px,4.4vw,38px)] font-extrabold leading-tight text-teal-deep">{h.value}</span>
                    <span className="block text-[15px] font-semibold leading-snug">{h.label}</span>
                  </li>
                ))}
              </ul>
            )}
            <h2 id="tldr-h" className="reveal mb-8 font-heading font-extrabold text-h2 leading-[1.1] tracking-[-0.02em]"><Acronyms>TL;DR</Acronyms></h2>
            <div className={`mb-8 grid items-center gap-8 md:gap-10 ${project.cardVideo ? "md:grid-cols-[minmax(0,380px)_1fr]" : project.tldrDemo ? "md:grid-cols-[minmax(0,1fr)_340px]" : ""}`}>
                <dl className="reveal space-y-4">
                  {project.tldr.map((t) => (
                    <div key={t.label} className="grid gap-1">
                      <dt className="text-[15px] font-bold">
                        {t.href ? (
                          <a href={t.href} className="underline decoration-line underline-offset-4 hover:text-dusk">
                            {t.label} <span aria-hidden="true">↓</span>
                          </a>
                        ) : (
                          t.label
                        )}
                      </dt>
                      <dd><Rich>{t.text}</Rich></dd>
                    </div>
                  ))}
                </dl>
              {project.cardVideo && (
                <div className="reveal flex flex-col items-center">
                  <CardVideo
                    {...project.cardVideo}
                    className="h-auto w-full max-w-[210px]"
                  />
                  {/* A soft shadow on the "ground" under the phone, so it reads as floating. */}
                  <span aria-hidden="true" className="mt-3 block h-4 w-32 rounded-full bg-deep/30 blur-lg" />
                </div>
              )}
              {project.tldrDemo === "laser-checklist" && (
                <figure className="reveal min-w-0">
                  <LaserChecklist compact />
                  <figcaption className="mt-2 text-center text-[13px] text-muted">*Representation only</figcaption>
                </figure>
              )}
            </div>

            {project.findingsGlance && <FindingsGlance groups={project.sections.flatMap((s) => s.outline ?? [])} className="reveal mb-8" />}

            <MetaSheet project={project} className={`reveal ${project.hideStats ? "" : "mb-6"}`} />

            {!project.hideStats && (
              <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {project.stats.map((s) => (
                  <div key={s.label} className={`${glass} reveal p-4`}>
                    <dd className="font-body font-semibold text-h4 leading-[1.1]"><CountUp value={s.value} /></dd>
                    <dt className="mt-1 text-[15px]">{s.label}</dt>
                  </div>
                ))}
              </dl>
            )}

            {project.lead && (
              <div className="mt-10">
                <Pic img={project.lead} />
              </div>
            )}

            {project.note && (
              <div className="mt-9">
                <TapedNote index={4} tone="#f87666">
                  <p className="text-[15px] font-bold"><Acronyms>{project.note}</Acronyms></p>
                </TapedNote>
              </div>
            )}

            {/* Pale navy, to stand apart from the sage and coral around it */}
            {project.explainer && (
              <div className="mt-8 [--color-card:#d7e3ea]">
                <Collapse label={<Acronyms>{project.explainer.title}</Acronyms>}>
                  <div className="space-y-4">
                    {project.explainer.paras.map((p) => (
                      <p key={p}><Acronyms>{p}</Acronyms></p>
                    ))}
                    <ol className="list-decimal space-y-2 pl-6 marker:font-bold marker:text-teal-deep">
                      {project.explainer.steps.map((step) => (
                        <li key={step}><Acronyms>{step}</Acronyms></li>
                      ))}
                    </ol>
                    <p><Acronyms>{project.explainer.outro}</Acronyms></p>
                    <div>
                      <MiniPrinter label={project.explainer.animation} />
                    </div>
                  </div>
                </Collapse>
              </div>
            )}
          </Sheet>

          {/* Showcase video */}
          {project.showcase && (
            <Sheet edge={false} labelledBy="showcase-h" className="pb-14">
              {/* The fade-in sits inside, so the section's backing stays solid over the one it covers. */}
              <div className="reveal">
                <h2 id="showcase-h" className="mb-6 font-heading font-extrabold text-h2 leading-[1.1] tracking-[-0.02em]">
                  {project.showcase.label}
                </h2>
                <YouTubeEmbed id={project.showcase.id} title={project.showcase.title} poster={project.showcase.poster} />
              </div>
            </Sheet>
          )}

          {/* Sections */}
          {project.sections.map((s) => <SectionBlock key={s.heading} s={s} wide={project.wideText} />)}

          {/* Next project */}
          <Sheet labelledBy="next-h" className="py-16">
            <p id="next-h" className="reveal mb-3 label text-teal-deep">Next project</p>
            <h2 className="reveal mb-8 font-heading font-extrabold text-h2 leading-[1.1] tracking-[-0.02em]">{next.name}</h2>
            <Link href={`/work/${next.slug}`} className={`${btnPrimary} reveal`}>
              Read the case study
            </Link>
          </Sheet>
        </div>
        </div>
      </main>
      </AcronymProvider>
      <SiteFooter clearSidebar />
    </div>
  );
}
