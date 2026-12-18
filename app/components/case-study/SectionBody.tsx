import Image from "next/image";
import { SketchViewer } from "../SketchViewer";
import { ChatThread } from "../ChatThread";
import { ChartCard, ChartGrid } from "../Chart";
import { glass } from "../ui";
import { Timeline } from "../Timeline";
import { LaserChecklist } from "../LaserChecklist";
import { Acronyms } from "../Acronyms";
import { Notebook } from "../Notebook";
import { Tabs } from "../Tabs";
import { FolderTabs } from "../FolderTabs";
import { UserGrowthWeb } from "../UserGrowthWeb";
import { AnomalyFlow } from "../AnomalyFlow";
import { type Section } from "../../data/projects";
import { Bubble, Media, Quote, Rich, SEVERITY_TONE, SeverityBadge, SpeechBubble, sentenceCase, slugify } from "./basics";
import { introTone, labelTone } from "./labelTones";
import { Collapse, Fig, GalleryView } from "./figures";
import { FeatureView, ImageCards, Insights, PinnedCards, ProfileView, ResearchPlan, ResearchProcess, Stages, StatCards } from "./blocks";
import { FindingsOutline, RecCard } from "./findings";

/** Folder colors for the user archetypes, in order: pale blue, pale coral. */
const PROFILE_TONES = ["#dcebf5", "#f8dcd7"];

/** Round icons for the participant criteria, in order. */
const CRITERIA_ICONS = [
  { bg: "var(--crit-1, #033f63)", path: <><path d="M5 16V11l1.7-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.8 1.3L19 11v5" /><path d="M3.5 16h17v2.5h-17z" /><circle cx="7.5" cy="13.5" r=".6" /><circle cx="16.5" cy="13.5" r=".6" /></> },
  { bg: "var(--crit-2, #d65a4b)", path: <><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.3" /></> },
  { bg: "var(--crit-3, #7d4e57)", path: <><circle cx="9" cy="8.5" r="3" /><path d="M3.5 19a5.5 5.5 0 0 1 11 0" /><circle cx="17" cy="9.5" r="2.3" /><path d="M16 14.2a4.6 4.6 0 0 1 4.5 4.3" /></> },
  { bg: "var(--crit-4, #5f7a58)", path: <><path d="M6 21V4" /><path d="M6 5h11l-2.2 3.5L17 12H6" /></> },
];

function SectionBody({ s, wide }: { s: Section; wide?: boolean }) {
  const m = wide ? "" : "max-w-[62ch]";
  const paraNodes =
    !s.statement && s.paras?.map((p) => <p key={p} className={`reveal ${m}`}><Rich>{p}</Rich></p>);
  return (
    <div className={s.outline ? "space-y-4" : s.bulletCards ? "space-y-5" : "space-y-8"}>
      {s.galleryTop && <GalleryView gallery={s.galleryTop} />}

      {!s.introFirst && paraNodes}

      {s.galleryMid && <GalleryView gallery={s.galleryMid} />}
      {s.sketchViewer && (
        <Collapse label={s.sketchViewer.title}>
          <SketchViewer bare title={s.sketchViewer.title} items={s.sketchViewer.images} />
        </Collapse>
      )}

      {s.splitGallery && s.gallery ? (
        <div className="grid items-center gap-8 sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="reveal order-2">
            {s.intro && (
              <h3 className="mb-4 font-body font-semibold text-h4">{s.intro}</h3>
            )}
            {s.bullets && (
              <ul className="list-disc space-y-2 pl-5 marker:text-teal">
                {s.bullets.map((b) => <li key={b}><Rich>{b}</Rich></li>)}
              </ul>
            )}
          </div>
          <div className="order-1">
            <GalleryView gallery={s.gallery} />
          </div>
        </div>
      ) : (
        (s.intro || s.bullets) && (
          // After a collapsed sketch viewer, the intro is a section label over the card it introduces, standing well clear of the viewer.
          <div className={`reveal ${m} ${s.sketchViewer ? "!mb-0 !mt-16" : ""}`}>
            {s.intro && <p className={s.sketchViewer ? `mb-1.5 section-label ${introTone(s)}` : "mb-3 font-bold"}><Rich>{s.intro}</Rich></p>}
            {s.bullets && s.bulletCards && (
              <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4">
                {s.bullets.map((b, i) => (
                  <li key={b} className="flex flex-col items-center gap-2 text-center">
                    <span
                      aria-hidden="true"
                      className="flex size-12 items-center justify-center rounded-full text-white shadow-md"
                      style={{ background: CRITERIA_ICONS[i % CRITERIA_ICONS.length].bg }}
                    >
                      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        {CRITERIA_ICONS[i % CRITERIA_ICONS.length].path}
                      </svg>
                    </span>
                    <span className="max-w-[22ch] text-small leading-snug">{b}</span>
                  </li>
                ))}
              </ul>
            )}
            {s.bullets && !s.bulletCards && (
              <ul className="list-disc space-y-2 pl-5 marker:text-teal">
                {s.bullets.map((b) => <li key={b}><Rich>{b}</Rich></li>)}
              </ul>
            )}
          </div>
        )
      )}

      {s.introFirst && paraNodes}

      {s.stats && <StatCards stats={s.stats} pills={s.pills} />}

      {s.research && <ResearchProcess research={s.research} />}

      {s.insights && <Insights insights={s.insights} />}

      {s.plan && <ResearchPlan plan={s.plan} />}

      {s.stages && <Stages stages={s.stages} />}

      {s.imageCards && <ImageCards cards={s.imageCards} />}

      {s.cards && s.cardCols === 3 && s.numbered && (
        <ol className="grid gap-4 sm:grid-cols-3">
          {s.cards.map((c, n) => (
            <li key={c.title ?? c.text} className={`${glass} reveal flex flex-col gap-3 p-5`}>
              <span aria-hidden="true" className="font-heading font-extrabold text-stat leading-none text-teal-deep">
                {String(n + 1).padStart(2, "0")}
              </span>
              <h3 className="font-body font-semibold text-h4"><Acronyms>{c.title ?? ""}</Acronyms></h3>
              <p className="text-small leading-snug"><Rich>{c.text}</Rich></p>
            </li>
          ))}
        </ol>
      )}

      {s.cards && s.pinned && <PinnedCards cards={s.cards} />}

      {s.cards && s.cardCols === 3 && !s.numbered && !s.pinned && (
        <div className="grid gap-4 sm:grid-cols-3">
          {s.cards.map((c) => (
            <div
              key={c.title ?? c.text}
              style={c.tone ? ({ "--tone": c.tone } as React.CSSProperties) : undefined}
              className={`${glass} reveal flex flex-col gap-3 p-5 ${
                c.tone ? "overflow-hidden border-t-[6px] border-t-[var(--tone)] !bg-[color-mix(in_srgb,var(--tone)_22%,#fdfdfb)]" : ""
              }`}
            >
              {c.icon && (
                <Image
                  src={c.icon.src}
                  alt={c.icon.alt}
                  width={c.icon.width}
                  height={c.icon.height}
                  quality={90}
                  sizes="112px"
                  className="mx-auto size-24 sm:size-28"
                />
              )}
              <h3 className="font-body font-semibold text-h4"><Acronyms>{c.title ?? ""}</Acronyms></h3>
              <p className="whitespace-pre-line text-small leading-snug"><Rich>{c.text}</Rich></p>
              {c.solution && (
                <p className="mt-auto border-t border-line pt-3 text-small leading-snug">
                  <span className="mb-1 block font-bold">Solution:</span>
                  <Rich>{c.solution}</Rich>
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {s.cards && s.numbered && !s.cardCols && (
        <ol className="space-y-10">
          {s.cards.map((c, n) => (
            <li key={c.title ?? c.text} className="reveal">
              <div className="flex items-start gap-5">
              <span aria-hidden="true" className={`${s.staticNumbers ? "" : "sticky top-24"} w-12 shrink-0 font-heading font-extrabold text-stat leading-none text-teal-deep`}>
                {String(n + 1).padStart(2, "0")}
              </span>
              <div className={`min-w-0 flex-1 ${c.aside ? "flex flex-col gap-6 md:flex-row md:items-start md:gap-10" : ""}`}>
              <div className={`${c.aside ? "min-w-0 flex-1" : ""} ${wide || c.figure ? "" : "max-w-[56ch]"}`}>
                <h3 className="mb-1 font-body font-semibold text-h4"><Acronyms>{c.title ?? ""}</Acronyms></h3>
                {c.text && (
                  <div className="space-y-1.5">
                    {c.text.split("\n").map((line) => <p key={line}><Rich>{line}</Rich></p>)}
                  </div>
                )}
                {c.figure && (
                  <div className="mt-5">
                    <Fig figure={c.figure} />
                  </div>
                )}
                {c.list && (
                  <ul className="mt-1 space-y-1.5">
                    {c.list.map((item) => (
                      <li key={item} className="flex gap-2.5 text-body leading-snug">
                        <span aria-hidden="true" className="text-teal-deep">→</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                {c.chat && <ChatThread messages={c.chat} label={`${c.title ?? "Interview"} exchange`} />}
                {c.bubbles && (
                  <div
                    className="relative mt-5 pb-6"
                    aria-label="Questions we asked"
                  >
                    {c.bubbles.length === 1 ? (
                      <div className="relative mx-auto w-full max-w-[560px]">
                                          <Bubble tone={1} className="z-10 text-center">
                          {c.bubbles[0]}
                        </Bubble>
                      </div>
                    ) : (
                      c.bubbles.map((q, i) => (
                        <Bubble
                          key={q}
                          tone={i}
                          style={{ marginLeft: `${i * 11}%`, zIndex: i + 1 }}
                          className={`w-[78%] ${i > 0 ? "mt-9" : ""}`}
                        >
                          {q}
                        </Bubble>
                      ))
                    )}
                  </div>
                )}
                {c.solution && (
                  <p className="mt-2">
                    <span className="font-bold">Solution: </span>
                    <Rich>{c.solution}</Rich>
                  </p>
                )}
              </div>
              {c.aside && (
                <div className="w-full shrink-0 md:w-[250px]">
                  <Fig figure={c.aside} />
                </div>
              )}
              </div>
              </div>
              {c.demoAfter === "laser-checklist" && (
                <div className="mt-10">
                  <LaserChecklist />
                </div>
              )}
            </li>
          ))}
        </ol>
      )}

      {s.cards && !s.numbered && !s.cardCols && !s.pinned && (
        <div className="grid gap-4 sm:grid-cols-2">
          {s.cards.map((c) => (
            <div key={c.title ?? c.text} className={`${glass} reveal p-5`}>
              {c.title && <h3 className="mb-2 font-body font-semibold text-h4"><Acronyms>{c.title}</Acronyms></h3>}
              <p className={c.title ? "text-body" : "text-body leading-snug"}><Rich>{c.text}</Rich></p>
              {c.solution && (
                <p className="mt-2 text-body">
                  <span className="font-bold">Solution: </span>
                  <Rich>{c.solution}</Rich>
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {s.profiles && (
        <FolderTabs
          label={s.heading}
          tabs={s.profiles.map((pr, n) => {
            const tone = PROFILE_TONES[n % PROFILE_TONES.length];
            return { label: `User archetype ${String(n + 1).padStart(2, "0")}`, tone, content: <ProfileView profile={pr} tone={tone} /> };
          })}
        />
      )}

      {s.features && (
        <div className="space-y-14">
          {s.features.map((f, n) => <FeatureView key={f.heading} feature={f} flip={n % 2 === 1} />)}
        </div>
      )}

      {s.gallery && !s.splitGallery && <GalleryView gallery={s.gallery} />}

      {s.scale && (
        <ul aria-label="Severity levels" className={s.scale.every((sc) => sc.text) ? "mx-auto grid w-full max-w-[760px] gap-2.5 sm:grid-cols-3" : "reveal flex flex-wrap gap-3"}>
          {s.scale.map((sc) =>
            sc.text ? (
              <li
                key={sc.level}
                style={{ borderColor: SEVERITY_TONE[sc.level] }}
                className="reveal flex flex-col items-center gap-1 rounded-[10px] border-2 px-2.5 py-1.5 text-center"
              >
                <span style={{ background: SEVERITY_TONE[sc.level] }} className="rounded-full px-4 text-caption leading-[1.5]">
                  {sc.level}
                </span>
                <span className="text-caption leading-tight">{sc.text}</span>
              </li>
            ) : (
              <li key={sc.level}>
                <SeverityBadge level={sc.level} />
              </li>
            ),
          )}
        </ul>
      )}

      {s.outline && (
        <div className="pt-12">
          <FindingsOutline groups={s.outline} />
        </div>
      )}

      {s.charts && (
        <div className={s.chartsTitle ? "pt-8" : undefined}>
          {s.chartsTitle && <p className={`reveal mb-3 font-bold ${m}`}>{s.chartsTitle}</p>}
          <ChartGrid charts={s.charts} label={s.chartsTitle} />
        </div>
      )}

      {s.figure && <Fig figure={s.figure} />}

      {s.findings?.map((f) => (
        <article key={f.title} className="space-y-5">
          <div className="reveal">
            <p className="mb-3">
              <SeverityBadge level={f.severity} label={`${f.severity} severity`} />
            </p>
            <h3 className="font-body font-semibold text-h4">{f.title}</h3>
          </div>
          {f.media && <Media label={f.media} />}
          {f.bubble && <SpeechBubble {...f.bubble} />}
          <div className={f.figureFirst ? "grid items-start gap-6 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-10" : "space-y-5"}>
          {f.figureFirst && f.figure && (
            <div className="lg:sticky lg:top-28">
              <Fig figure={f.figure} />
            </div>
          )}
          <div className="min-w-0 space-y-5">
          {f.points && (
            <ul className="reveal list-disc space-y-2 pl-5 marker:text-teal">
              {f.points.map((pt) => <li key={pt}><Rich>{pt}</Rich></li>)}
            </ul>
          )}
          {f.columns && (
            <div className={`grid gap-x-4 gap-y-6 ${f.figureFirst ? "" : "md:grid-cols-3"}`}>
              {f.columns.map((col) => (
                <div key={col.title} className={`reveal gap-3 ${f.figureFirst ? "grid sm:grid-cols-2 sm:items-stretch" : `flex flex-col ${col.recs ? "md:row-span-2 md:grid md:grid-rows-subgrid" : ""}`}`}>
                  <div className={`${glass} flex-1 p-5`}>
                    <h4 className="mb-3 font-body font-semibold text-h4">{col.title}</h4>
                    <ul className="list-disc space-y-1.5 pl-5 text-body leading-snug marker:text-teal">
                      {col.points.map((pt) =>
                        typeof pt === "string" ? (
                          <li key={pt}><Rich>{pt}</Rich></li>
                        ) : (
                          <li key={pt.text}>
                            {pt.text}
                            <ul className="mt-1.5 list-[circle] space-y-1 pl-5 marker:text-teal">
                              {pt.sub.map((sp) => <li key={sp}>{sp}</li>)}
                            </ul>
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                  {col.recs && <RecCard recs={col.recs} />}
                </div>
              ))}
            </div>
          )}
          {f.quotes?.map((q) => <Quote key={q.text} {...q} />)}
          {!f.figureFirst && f.figure && <Fig figure={f.figure} />}
          {f.chart && <ChartCard chart={f.chart} />}
          {f.recs && <RecCard recs={f.recs} />}
          </div>
          </div>
        </article>
      ))}

      {s.timeline && <Timeline milestones={s.timeline} />}

      {s.userGrowth && <UserGrowthWeb {...s.userGrowth} />}

      {s.flow && <AnomalyFlow {...s.flow} />}

      {s.media?.map((md) => <Media key={md} label={md} />)}

      {s.notebook && <Notebook {...s.notebook} />}

      {s.quote && <Quote {...s.quote} />}

      {s.tabs && <Tabs label={s.heading} tabs={s.tabs.map((t) => ({ label: t.label, content: <GalleryView gallery={t.gallery} /> }))} />}

      {s.subsections?.map((sub) => <SubSection key={sub.heading} s={sub} wide={wide} />)}
    </div>
  );
}

/** Wraps a section's body in a show/hide control or a desaturated image backdrop, when it asks for one. */
export function Framed({ s, wide }: { s: Section; wide?: boolean }) {
  const body = <SectionBody s={s} wide={wide} />;
  if (s.collapsible) {
    return <Collapse label={s.collapseLabel ?? "Show details"} tone={s.collapseTone}>{body}</Collapse>;
  }
  if (s.backdrop) {
    return (
      <div className="relative overflow-hidden rounded-card border border-line">
        <Image
          src={s.backdrop.src}
          alt=""
          fill
          sizes="(min-width: 800px) 752px, 100vw"
          className="object-cover grayscale"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-page/80" />
        <div className="relative p-6 sm:p-10">{body}</div>
      </div>
    );
  }
  return body;
}

function SubSection({ s, wide }: { s: Section; wide?: boolean }) {
  const id = slugify(s.heading);
  return (
    <div id={id} className={s.noHeading ? "scroll-mt-28" : "scroll-mt-28 border-t border-line pt-12"}>
      {!s.noHeading && s.labelOnly && (
        <p className={`reveal mb-6 section-label ${labelTone(s)}`}>{sentenceCase(s.heading)}</p>
      )}
      {!s.noHeading && !s.labelOnly && (
        <>
          {s.title && <p className={`reveal mb-1.5 section-label ${labelTone(s)}`}>{sentenceCase(s.heading)}</p>}
          <h3 className="reveal mb-6 font-heading font-extrabold text-h3">
            {s.title ?? s.heading}
          </h3>
        </>
      )}
      <Framed s={s} wide={wide} />
    </div>
  );
}
