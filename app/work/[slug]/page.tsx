import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ScrollToTop } from "../../components/ScrollToTop";
import { CaseTracker } from "../../components/CaseTracker";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteNav } from "../../components/SiteNav";
import { CardDock } from "../../components/CardDock";
import { PhoneSequence } from "../../components/PhoneSequence";
import { CardVideo } from "../../components/CardVideo";
import { SketchViewer } from "../../components/SketchViewer";
import { YouTubeEmbed } from "../../components/YouTubeEmbed";
import { AffinityBoard } from "../../components/AffinityBoard";
import { DocViewer } from "../../components/DocViewer";
import { CountUp } from "../../components/CountUp";
import { PanViewer } from "../../components/PanViewer";
import { QuestionScroller } from "../../components/QuestionScroller";
import { ClipVideo } from "../../components/ClipVideo";
import { ChatThread } from "../../components/ChatThread";
import { ZoomImage } from "../../components/ZoomImage";
import { DiagramFrame } from "../../components/DiagramFrame";
import { DiagramByName } from "../../components/diagrams";
import { ChartCard, ChartGrid } from "../../components/Chart";
import { HeaderVideo } from "../../components/HeaderVideo";
import { PrinterHero } from "../../components/PrinterHero";
import { btnPrimary, glass, pill } from "../../components/ui";
import { Timeline } from "../../components/Timeline";
import { LaserChecklist } from "../../components/LaserChecklist";
import { UserGrowthWeb } from "../../components/UserGrowthWeb";
import { getProject, projects, type Feature, type Figure, type FindingGroup, type FindingLite, type Gallery, type Img, type Profile, type Section } from "../../data/projects";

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

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Round icons for the participant criteria, in order. */
const CRITERIA_ICONS = [
  { bg: "var(--crit-1, #033f63)", path: <><path d="M5 16V11l1.7-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.8 1.3L19 11v5" /><path d="M3.5 16h17v2.5h-17z" /><circle cx="7.5" cy="13.5" r=".6" /><circle cx="16.5" cy="13.5" r=".6" /></> },
  { bg: "var(--crit-2, #d65a4b)", path: <><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.3" /></> },
  { bg: "var(--crit-3, #7d4e57)", path: <><circle cx="9" cy="8.5" r="3" /><path d="M3.5 19a5.5 5.5 0 0 1 11 0" /><circle cx="17" cy="9.5" r="2.3" /><path d="M16 14.2a4.6 4.6 0 0 1 4.5 4.3" /></> },
  { bg: "var(--crit-4, #5f7a58)", path: <><path d="M6 21V4" /><path d="M6 5h11l-2.2 3.5L17 12H6" /></> },
];

/** Renders `**double-asterisk**` words as bold; any other text is shown as is. Pages that set `highlightBold` also put a marker bar under them (see `.hilite-bold` in globals.css). */
function Rich({ children }: { children: string }) {
  return (
    <>
      {children.split("**").map((part, i) => (i % 2 ? <strong key={i} className="font-bold">{part}</strong> : part))}
    </>
  );
}

/** Labeled stand-in for an image, animation, diagram, or chart. */
function Media({ label, hero = false, short = false }: { label: string; hero?: boolean; short?: boolean }) {
  const i = label.indexOf(":");
  const kind = i > 0 ? label.slice(0, i) : "Media";
  const text = i > 0 ? label.slice(i + 1).trim() : label;
  return (
    <div
      role="img"
      aria-label={`Placeholder. ${label}`}
      className={`reveal grid place-items-center rounded-card border-[1.5px] border-dashed border-line p-6 text-center ${
        hero
          ? "aspect-[16/10] bg-[linear-gradient(160deg,var(--color-fade),var(--color-sage)_60%,var(--color-grey))]"
          : `${short ? "aspect-[21/8]" : "aspect-[16/9]"} bg-white/50`
      }`}
    >
      <div className="max-w-[44ch]">
        <p className="mb-2 inline-block rounded-full border border-line bg-white/70 px-3 py-0.5 text-xs font-bold">
          {kind} placeholder
        </p>
        <p className="text-[17px]">{text}</p>
      </div>
    </div>
  );
}

/** A smaller placeholder for a finding's side image: portrait for screenshots, square otherwise. */
function SidePlaceholder({ label }: { label: string }) {
  const i = label.indexOf(":");
  const kind = i > 0 ? label.slice(0, i) : "Image";
  const text = i > 0 ? label.slice(i + 1).trim() : label;
  return (
    <div
      role="img"
      aria-label={`Placeholder. ${label}`}
      className={`reveal grid w-full place-items-center rounded-card border-[1.5px] border-dashed border-line bg-white/50 p-4 text-center ${
        kind === "Screenshot" ? "aspect-[9/16]" : "aspect-square"
      }`}
    >
      <div>
        <p className="mb-2 inline-block rounded-full border border-line bg-white/70 px-3 py-0.5 text-xs font-bold">{kind} placeholder</p>
        <p className="text-[15px] leading-snug">{text}</p>
      </div>
    </div>
  );
}

/** The recommendation card used under every finding, so they all look the same. */
function RecCard({ recs }: { recs: string[] }) {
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

function Fig({ figure }: { figure: Figure }) {
  if (figure.board) {
    // A board is wide, so it pulls out into the number gutter on the left and, where the screen has room, past the
    // text column on the right (never beyond the page margin), to be as big as the page allows.
    return (
      <figure className="reveal">
        <AffinityBoard board={figure.board} alt={figure.alt} />
        {figure.caption && <figcaption className="mt-3 text-[15px] text-muted">{figure.caption}</figcaption>}
      </figure>
    );
  }
  if (figure.pan) {
    return (
      <figure className="reveal">
        <PanViewer
          full={figure.pan.src}
          fullWidth={figure.pan.width}
          fullHeight={figure.pan.height}
          alt={figure.alt}
        />
      </figure>
    );
  }
  if (figure.viewer) {
    return (
      <figure className="reveal">
        <DocViewer
          width={figure.width}
          height={figure.height}
          pages={figure.viewer.pages}
          pageWidth={figure.viewer.pageWidth}
          pageHeight={figure.viewer.pageHeight}
          sheets={figure.viewer.sheets}
        />
      </figure>
    );
  }
  if (figure.bare) {
    return (
      <figure className="reveal" style={figure.maxWidth ? { maxWidth: figure.maxWidth } : undefined}>
        <Image
          src={figure.src}
          alt={figure.alt}
          width={figure.width}
          height={figure.height}
          quality={90}
          sizes={figure.maxWidth ? `${figure.maxWidth * 2}px` : "(min-width: 800px) 720px, 100vw"}
          className="h-auto w-full"
        />
        {figure.caption && <figcaption className="mt-3 text-[15px] text-muted">{figure.caption}</figcaption>}
      </figure>
    );
  }
  const picture = (
    <div className="relative overflow-hidden rounded-control bg-white">
      <Image
        src={figure.src}
        alt={figure.alt}
        width={figure.width}
        height={figure.height}
        sizes="(min-width: 800px) 720px, 100vw"
        className="h-auto w-full"
      />
      {figure.marks?.map((m, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="absolute rounded-[3px] bg-coral/45 mix-blend-multiply"
          style={{ left: `${(m.x / figure.width) * 100}%`, top: `${(m.y / figure.height) * 100}%`, width: `${(m.w / figure.width) * 100}%`, height: `${(m.h / figure.height) * 100}%` }}
        />
      ))}
    </div>
  );
  // A figure with a source gets its caption outside the card, small and centered, so it doesn't read as part of the image.
  if (figure.source) {
    return (
      <figure className="reveal">
        <div className={`${glass} overflow-hidden p-3 sm:p-4`}>{picture}</div>
        <figcaption className="mx-auto mt-3 max-w-[60ch] text-center text-[13px] leading-snug text-muted">
          {figure.caption}{" "}
          Source:{" "}
          <a href={figure.source.href} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-2 hover:no-underline">
            {figure.source.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </figcaption>
      </figure>
    );
  }
  return (
    <figure className={`${glass} reveal overflow-hidden p-3 sm:p-4`}>
      {picture}
      <figcaption className="px-1 pt-3 text-[15px]">{figure.caption}</figcaption>
    </figure>
  );
}

/** Grow a little and cast a drop shadow on hover. Motion is skipped for reduced-motion users. */
const HOVER =
  "relative transition-[scale,box-shadow] duration-200 ease-out hover:z-10 motion-safe:hover:scale-[1.06]";

/** A subtle lift for clickable images: framed ones rise and gain a soft shadow. Skipped for reduced motion. */
const RAISE =
  "relative transition-[translate,box-shadow] duration-200 ease-out motion-safe:hover:-translate-y-1";
/** Floating images have no frame to put a shadow on, so they only lift. */
const LIFT = "transition-[translate] duration-200 ease-out motion-safe:hover:-translate-y-1";

function Pic({
  img,
  cols = 1,
  hover = false,
  group,
  index,
}: {
  img: Img;
  cols?: number;
  hover?: boolean;
  /** The other images of this set, so the expanded view can step through them with arrows. */
  group?: Img[];
  index?: number;
}) {
  const sizes = `(min-width: 800px) ${Math.round(752 / cols)}px, ${cols === 1 ? "100vw" : "50vw"}`;
  const bare = img.bare;
  return (
    // Floating images use mix-blend-multiply to drop their white backdrop onto the page, which only works
    // outside an animated (.reveal) stacking context, so they skip the reveal.
    <figure className={`${bare ? "" : "reveal"} break-inside-avoid`}>
      {(img.label || img.heading) && (
        <div className="reveal mb-4">
          {img.label && <p className="mb-1 label text-teal-deep">{img.label}</p>}
          {img.heading && (
            <h3 className="font-body font-semibold text-h4 leading-[1.2]">{img.heading}</h3>
          )}
        </div>
      )}
      {bare && img.title && (
        <p className="mb-2 text-center font-body font-semibold text-h4 leading-[1.2]">{img.title}</p>
      )}
      {img.diagram ? (
        <DiagramFrame label={img.alt} wide={img.diagram === "sitemap"} minWidth={img.diagram === "sitemap" ? 0 : 640} zoomWidth={img.diagram === "sitemap" ? 1300 : 1000}>
          <DiagramByName name={img.diagram} label={img.alt} />
        </DiagramFrame>
      ) : (
      <ZoomImage src={img.src} alt={img.alt} width={img.width} height={img.height} group={group} index={index}>
        <div
          className={`${bare ? "" : `overflow-hidden rounded-control border border-line bg-white ${RAISE}`} ${hover ? HOVER : ""}`}
        >
          <Image
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            sizes={sizes}
            quality={85}
            style={img.square ? { objectPosition: img.square } : undefined}
            className={`${img.square ? "aspect-square w-full object-cover" : "h-auto w-full"} ${bare ? `mix-blend-multiply ${LIFT}` : ""}`}
          />
        </div>
      </ZoomImage>
      )}
      {((!bare && img.title) || img.caption) && (
        <figcaption className="px-1 pt-2 text-[15px]">
          {!bare && img.title && <span className="block font-bold">{img.title}</span>}
          {img.caption && <span className="block text-muted">{img.caption}</span>}
        </figcaption>
      )}
    </figure>
  );
}

const gridCols: Record<Gallery["cols"], string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-2 sm:grid-cols-3",
  4: "grid-cols-2 sm:grid-cols-4",
  5: "grid-cols-2 sm:grid-cols-3 md:grid-cols-5",
};

/** A bordered show/hide control. Native <details>, so it works without JavaScript. */
function Collapse({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <details className="group reveal rounded-card bg-card">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-card p-5 text-[18px] font-bold [&::-webkit-details-marker]:hidden">
        <span>{label}</span>
        <span aria-hidden="true" className="text-[28px] leading-none text-teal-deep group-open:hidden">+</span>
        <span aria-hidden="true" className="hidden text-[28px] leading-none text-teal-deep group-open:inline">−</span>
      </summary>
      <div className="border-t border-line p-5 sm:p-8">{children}</div>
    </details>
  );
}

const TILT = [-2.5, 1.5, -1, 2.5, -1.5];

/** The pinned-note collage: each note's tilt (degrees) and how much of its tone is mixed into the paper (%). */
const PINS = [
  { tilt: -2, mix: 30 },
  { tilt: -1, mix: 28 },
  { tilt: 1.5, mix: 24 },
  { tilt: -2, mix: 26 },
  { tilt: 1, mix: 28 },
  { tilt: -1.5, mix: 30 },
];
/** Staggered starting heights for the three columns. */
const PIN_COLUMNS = ["", "sm:pt-9", "sm:pt-3"];

/** Three staggered columns of tilted notes with a strip of tape. On phones the notes stack in their listed order. */
function PinnedCards({ cards }: { cards: NonNullable<Section["cards"]> }) {
  return (
    <div className="flex flex-col gap-7 pt-2 sm:flex-row sm:items-start sm:gap-4">
      {PIN_COLUMNS.map((offset, col) => (
        <div key={col} className={`contents sm:flex sm:min-w-0 sm:flex-1 sm:flex-col sm:gap-[26px] ${offset}`}>
          {cards.map((c, i) => {
            if (i % PIN_COLUMNS.length !== col) return null;
            const pin = PINS[i % PINS.length];
            return (
              <div
                key={c.title ?? c.text}
                style={{ order: i, rotate: `${pin.tilt}deg`, background: `color-mix(in srgb, ${c.tone} ${pin.mix}%, #fdfdfb)` }}
                className="reveal relative mx-[5px] flex flex-col gap-3 rounded-md px-5 pb-5 pt-[30px]"
              >
                <span aria-hidden="true" style={{ background: c.tone }} className="absolute -top-[9px] left-1/2 h-[22px] w-[72px] -translate-x-1/2 opacity-55" />
                <h3 className="font-body font-semibold text-h4 leading-[1.15]">{c.title}</h3>
                {c.text.split("\n").map((line) => (
                  // The need sits in a pale inset box, so it stands out from the role.
                  <p key={line} className={`text-[16px] leading-snug ${line.startsWith("**Need:**") ? "rounded-[14px] bg-white/70 p-3.5" : ""}`}>
                    <Rich>{line}</Rich>
                  </p>
                ))}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function GalleryView({ gallery }: { gallery: Gallery }) {
  let body: React.ReactNode;
  if (gallery.layout === "strip") {
    // A compact row of pinned-up notes: slightly tilted, scrolls sideways on small screens.
    body = (
      <ul className="flex snap-x gap-4 overflow-x-auto px-2 py-4">
        {gallery.items.map((img, n) => (
          <li
            key={img.src}
            style={{ rotate: `${TILT[n % TILT.length]}deg` }}
            className="reveal w-40 shrink-0 snap-start sm:w-auto sm:min-w-0 sm:flex-1"
          >
            <ZoomImage src={img.src} alt={img.alt} width={img.width} height={img.height}>
              <div className={`overflow-hidden rounded-control border border-line bg-white shadow-sm ${gallery.hover ? HOVER : ""}`}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  sizes="(min-width: 800px) 150px, 160px"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </ZoomImage>
          </li>
        ))}
      </ul>
    );
  } else if (gallery.layout === "dock") {
    body = <CardDock items={gallery.items} className={`grid items-start gap-4 ${gridCols[gallery.cols]}`} />;
  } else if (gallery.layout === "masonry") {
    body = (
      <div className="columns-2 gap-3 space-y-3 sm:columns-3 md:columns-4">
        {gallery.items.map((img) => <Pic key={img.src} img={img} cols={4} hover={gallery.hover} />)}
      </div>
    );
  } else {
    body = (
      <div className={`grid items-start gap-4 ${gridCols[gallery.cols]}`}>
        {gallery.items.map((img) => <Pic key={img.src} img={img} cols={gallery.cols} hover={gallery.hover} />)}
      </div>
    );
  }
  if (!gallery.more) return body;
  return (
    <div className="space-y-6">
      {body}
      <Collapse label={gallery.more.label}>
        <GalleryView gallery={gallery.more.gallery} />
      </Collapse>
    </div>
  );
}

function ProfileView({ profile }: { profile: Profile }) {
  return (
    <article className={`${glass} reveal grid items-start gap-4 p-4 sm:grid-cols-[96px_1fr] sm:gap-5 sm:p-5`}>
      <Image
        src={profile.image.src}
        alt={profile.image.alt}
        width={profile.image.width}
        height={profile.image.height}
        sizes="96px"
        className="aspect-square w-20 rounded-card object-cover sm:w-24"
      />
      <div>
        <h3 className="mb-2 font-body font-semibold text-h4 leading-[1.2]">{profile.title}</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {profile.groups.map((g) => (
            <div key={g.label}>
              <p className="mb-1 label text-teal-deep">{g.label}</p>
              <ul className="list-disc space-y-1 pl-4 text-[15px] leading-snug marker:text-teal">
                {g.items.map((i) => <li key={i}><Rich>{i}</Rich></li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

function FeatureView({ feature, flip }: { feature: Feature; flip: boolean }) {
  const img = feature.image;
  const list = (
    <div>
      {feature.listLabel && <p className="font-bold">{feature.listLabel}</p>}
      {feature.listIntro && <p className="mb-2"><Rich>{feature.listIntro}</Rich></p>}
      {feature.chips ? (
        <ul className="flex flex-wrap gap-2">
          {feature.list.map((i) => (
            <li key={i} className="rounded-full bg-sand px-3 py-1 text-[16px]">{i}</li>
          ))}
        </ul>
      ) : (
        <ul className="list-disc space-y-1 pl-5 marker:text-teal">
          {feature.list.map((i) => <li key={i}><Rich>{i}</Rich></li>)}
        </ul>
      )}
    </div>
  );
  // Tall images need a narrower column to match the text height; squarer ones get an even split.
  const tall = img.width / img.height < 0.6;
  const cols = feature.imageWide
    ? flip
      ? "sm:grid-cols-[minmax(0,11fr)_minmax(0,9fr)]"
      : "sm:grid-cols-[minmax(0,9fr)_minmax(0,11fr)]"
    : tall
    ? flip
      ? "sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
      : "sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"
    : "sm:grid-cols-2";
  return (
    <article>
      <h3 className="reveal mb-4 font-body font-semibold text-h4 leading-[1.2]">{feature.heading}</h3>
      {/* The image column stretches to the height of the text, and the (trimmed) image scales to fill it. */}
      <div className={`grid gap-6 ${cols}`}>
        <div className={`reveal space-y-4 ${flip ? "sm:order-2" : ""}`}>
          {feature.paras.map((p) => <p key={p}><Rich>{p}</Rich></p>)}
          {list}
        </div>
        {/* On sm+ the image is positioned inside a box that stretches to the text's height, so it can't make the row taller. */}
        <div className={`relative ${flip ? "sm:order-1" : ""}`}>
          <ZoomImage src={img.src} alt={img.alt} width={img.width} height={img.height} fill>
            <Image
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              sizes="(min-width: 800px) 340px, 100vw"
              quality={85}
              className={`h-auto w-full object-contain mix-blend-multiply sm:h-full ${LIFT}`}
            />
          </ZoomImage>
        </div>
      </div>
    </article>
  );
}

function StatCards({ stats, pills }: { stats: NonNullable<Section["stats"]>; pills?: string[] }) {
  return (
    <div className="space-y-4">
      <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((st) => (
          <div key={st.label} className={`${glass} reveal p-4`}>
            <dd className="font-body font-semibold text-h4 leading-[1.1]">{st.value}</dd>
            <dt className="mt-1 text-[15px]">{st.label}</dt>
          </div>
        ))}
      </dl>
      {pills && (
        <ul className="reveal flex flex-wrap gap-2">
          {pills.map((t) => (
            <li key={t} className={pill}>{t}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ImageCards({ cards }: { cards: NonNullable<Section["imageCards"]> }) {
  return (
    <div className="space-y-5">
      {cards.map((c) => (
        <div key={c.text} className="reveal space-y-4">
          <h3 className="font-body font-semibold text-h4 leading-[1.2]"><Rich>{c.text}</Rich></h3>
          <div className="mx-auto max-w-[600px]">
            <ZoomImage src={c.image.src} alt={c.image.alt} width={c.image.width} height={c.image.height}>
              <Image
                src={c.image.src}
                alt={c.image.alt}
                width={c.image.width}
                height={c.image.height}
                quality={90}
                sizes="(min-width: 640px) 600px, 100vw"
                className={`h-auto w-full mix-blend-multiply ${LIFT}`}
              />
            </ZoomImage>
          </div>
          {c.description?.map((d) => (
            <p key={d} className="text-[17px] leading-snug"><Rich>{d}</Rich></p>
          ))}
        </div>
      ))}
    </div>
  );
}

function ResearchPlan({ plan }: { plan: NonNullable<Section["plan"]> }) {
  return (
    <div className="space-y-3">
      {plan.duration && <p className="reveal label text-teal-deep">{plan.duration}</p>}
      <ul className="grid gap-3 sm:grid-cols-2">
        {plan.methods.map((mt) => (
          <li key={mt.label} className={`${glass} reveal flex items-center gap-4 px-5 py-4`}>
            {mt.value && (
              <span className="font-heading font-extrabold text-[clamp(36px,4.4vw,48px)] leading-none text-teal-deep">{mt.value}</span>
            )}
            <span className="min-w-0">
              <span className="block font-body font-semibold text-[clamp(18px,2vw,21px)] leading-[1.2]">{mt.label}</span>
              {mt.detail && <span className="mt-1 block text-[16px] leading-snug"><Rich>{mt.detail}</Rich></span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

type Stage = NonNullable<Section["stages"]>[number];

function StageHead({ n, total, name }: { n: number; total: number; name: string }) {
  return (
    <div className="relative z-10 flex items-center gap-3">
      <span
        aria-hidden="true"
        className="grid size-9 shrink-0 place-items-center rounded-full bg-teal-deep font-body font-bold text-[18px] leading-none text-sand"
      >
        {n + 1}
      </span>
      <div className="bg-page pr-3">
        <p className="reveal label leading-tight text-teal-deep">
          Stage {n + 1} of {total}
        </p>
        <h3 className="reveal font-body font-semibold text-h4 leading-[1.15]">{name}</h3>
      </div>
    </div>
  );
}

/** Photos in a single row, all the same height (each item is as wide as its aspect ratio). */
function PhotoRow({ images }: { images: Img[] }) {
  return (
    <ul className="grid grid-cols-3 gap-3 sm:flex">
      {images.map((img, n) => (
        <li
          key={img.src}
          style={{ "--ar": img.width / img.height } as React.CSSProperties}
          className="min-w-0 sm:[flex:var(--ar)_1_0%]"
        >
          <Pic img={img} cols={6} group={images} index={n} />
        </li>
      ))}
    </ul>
  );
}

function Stages({ stages }: { stages: NonNullable<Section["stages"]> }) {
  // Consecutive video stages are shown side by side, so the progression reads left to right.
  type Block = { single: { st: Stage; n: number } } | { phones: { st: Stage; n: number }[] };
  const blocks: Block[] = [];
  stages.forEach((st, n) => {
    const last = blocks[blocks.length - 1];
    if (st.video && last && "phones" in last) last.phones.push({ st, n });
    else if (st.video) blocks.push({ phones: [{ st, n }] });
    else blocks.push({ single: { st, n } });
  });

  return (
    <div className="space-y-16">
      {blocks.map((b) =>
        "single" in b ? (
          <div key={b.single.st.name} className="space-y-5">
            <StageHead n={b.single.n} total={stages.length} name={b.single.st.name} />
            {b.single.st.image && <Pic img={b.single.st.image} />}
            {b.single.st.images && <PhotoRow images={b.single.st.images} />}
          </div>
        ) : (
          <div key={b.phones[0].st.name} className="relative">
            {/* A line running through the stage badges, joining them into one progression. */}
            <div aria-hidden="true" className="absolute left-4 right-4 top-[18px] hidden h-px bg-line sm:block" />
            <PhoneSequence
              items={b.phones.map(({ st, n }) => ({
                head: <StageHead n={n} total={stages.length} name={st.name} />,
                video: st.video!,
              }))}
            />
          </div>
        ),
      )}
    </div>
  );
}

/** Research told as a sequence: numbered steps joined by a line, ending in who was interviewed. */
function ResearchProcess({ research }: { research: NonNullable<Section["research"]> }) {
  const { heading, steps, total, groups } = research;
  // Each group's column is proportional to its size, but never narrower than the longest word in its label.
  const columns = groups.map((g) => `minmax(min-content, ${g.value}fr)`).join(" ");
  const largest = Math.max(...groups.map((g) => g.value));
  return (
    <div>
      <h3 className="reveal mb-5 font-body font-semibold text-h4 leading-[1.2]">{heading}</h3>
      <ol>
        {steps.map((step, i) => {
          const last = i === steps.length - 1;
          return (
            <li key={step} className="reveal flex gap-4">
              <div aria-hidden="true" className="flex flex-col items-center">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-teal-deep font-body font-bold text-[18px] leading-none text-sand">
                  {i + 1}
                </span>
                {!last && <span className="w-[3px] flex-1 bg-teal-deep" />}
              </div>
              <div className={`min-w-0 flex-1 ${last ? "" : "pb-6 pt-1"}`}>
                {!last ? (
                  <p><Rich>{step}</Rich></p>
                ) : (
                  <div className={`${glass} p-4 sm:p-5`}>
                    <div className="flex items-center gap-4">
                      <span aria-hidden="true" className="font-heading font-extrabold text-[58px] leading-none text-teal-deep">{total}</span>
                      <p className="flex-1"><Rich>{step}</Rich></p>
                    </div>
                    {/* One bar: each label sits right under its own color. On phones each group gets its own line. */}
                    <ul className="mt-3 flex flex-col gap-3 sm:grid sm:gap-2.5" style={{ gridTemplateColumns: columns }}>
                      {groups.map((g) => (
                        <li key={g.label} className="min-w-0">
                          <span
                            aria-hidden="true"
                            style={{ background: g.tone, "--share": `${(g.value / largest) * 100}%` } as React.CSSProperties}
                            className="block h-4 w-[var(--share)] rounded-[3px] sm:w-full"
                          />
                          <p className="mt-1.5 text-[14px] leading-tight">
                            <strong className="mr-1 sm:mr-0 sm:block">{g.value}</strong>
                            {g.label}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** The first insight as a large feature with its example beside it; the others as numbered cards. */
function Insights({ insights }: { insights: NonNullable<Section["insights"]> }) {
  const [first, ...rest] = insights.items;
  const number = (n: number) => String(n).padStart(2, "0");
  return (
    <div>
      <h3 className="reveal mb-5 font-body font-semibold text-h4 leading-[1.2]">{insights.heading}</h3>
      <ol className="grid gap-3 sm:grid-cols-3">
        <li className={`reveal grid gap-5 rounded-card bg-sage p-5 text-deep sm:col-span-3 ${first.detail ? "sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]" : ""}`}>
          <div>
            <span aria-hidden="true" className="mb-2 block font-heading font-extrabold text-[40px] leading-none">{number(1)}</span>
            <p className="font-body text-[22px] font-semibold leading-[1.3]"><Rich>{first.text}</Rich></p>
          </div>
          {first.detail && (
            <p className="self-start rounded-[10px] bg-page p-4 text-[16px] leading-snug text-deep"><Rich>{first.detail}</Rich></p>
          )}
        </li>
        {rest.map((item, i) => (
          <li key={item.text} className={`${glass} reveal flex flex-col gap-3 p-4`}>
            <span aria-hidden="true" className="font-heading font-extrabold text-[28px] leading-none text-teal-deep">{number(i + 2)}</span>
            <p className="text-[15px] leading-snug"><Rich>{item.text}</Rich></p>
          </li>
        ))}
      </ol>
    </div>
  );
}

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
              <h3 className="mb-4 font-body font-semibold text-h4 leading-[1.2]">{s.intro}</h3>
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
        (s.intro || s.bullets) && !s.scrollCards && (
          <div className={`reveal ${m}`}>
            {s.intro && <p className="mb-3 font-bold"><Rich>{s.intro}</Rich></p>}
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
                    <span className="max-w-[22ch] text-[15px] leading-snug">{b}</span>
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
              <span aria-hidden="true" className="font-heading font-extrabold text-[28px] leading-none text-teal-deep">
                {String(n + 1).padStart(2, "0")}
              </span>
              <h3 className="font-body font-semibold text-h4 leading-[1.15]">{c.title}</h3>
              <p className="text-[16px] leading-snug"><Rich>{c.text}</Rich></p>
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
              <h3 className="font-body font-semibold text-h4 leading-[1.15]">{c.title}</h3>
              <p className="whitespace-pre-line text-[16px] leading-snug"><Rich>{c.text}</Rich></p>
              {c.solution && (
                <p className="mt-auto border-t border-line pt-3 text-[16px] leading-snug">
                  <span className="mb-1 block font-bold text-teal-deep">Solution:</span>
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
              <div className="flex gap-5">
              <span aria-hidden="true" className="w-12 shrink-0 font-heading font-extrabold text-[28px] leading-none text-teal-deep">
                {String(n + 1).padStart(2, "0")}
              </span>
              <div className={`min-w-0 flex-1 ${c.aside ? "flex flex-col gap-6 md:flex-row md:items-start md:gap-10" : ""}`}>
              <div className={`${c.aside ? "min-w-0 flex-1" : ""} ${wide || c.figure ? "" : "max-w-[56ch]"}`}>
                <h3 className="mb-1 font-body font-semibold text-h4 leading-[1.2]">{c.title}</h3>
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
                      <li key={item} className="flex gap-2.5 text-[18px] leading-snug">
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
                    <span className="font-bold text-teal-deep">Solution: </span>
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

      {s.cards && s.scrollCards && <QuestionScroller label={s.intro} questions={s.cards.map((c) => c.text)} />}

      {s.cards && !s.numbered && !s.cardCols && !s.scrollCards && (
        <div className="grid gap-4 sm:grid-cols-2">
          {s.cards.map((c) => (
            <div key={c.title ?? c.text} className={`${glass} reveal p-5`}>
              {c.title && <h3 className="mb-2 text-[19px] font-bold leading-snug">{c.title}</h3>}
              <p className={c.title ? "text-[17px]" : "text-[20px] leading-snug"}><Rich>{c.text}</Rich></p>
              {c.solution && (
                <p className="mt-2 text-[17px]">
                  <span className="font-bold text-teal-deep">Solution: </span>
                  <Rich>{c.solution}</Rich>
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {s.profiles?.map((pr) => <ProfileView key={pr.title} profile={pr} />)}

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
                <span style={{ background: SEVERITY_TONE[sc.level] }} className="rounded-full px-4 text-[13px] leading-[1.5]">
                  {sc.level}
                </span>
                <span className="text-[12.5px] leading-tight">{sc.text}</span>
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

      {s.charts && <ChartGrid charts={s.charts} />}

      {s.figure && <Fig figure={s.figure} />}

      {s.findings?.map((f) => (
        <article key={f.title} className="space-y-5">
          <div className="reveal">
            <p className="mb-3">
              <SeverityBadge level={f.severity} label={`${f.severity} severity`} />
            </p>
            <h3 className="font-body font-semibold text-h4 leading-[1.2]">{f.title}</h3>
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
                    <h4 className="mb-3 text-[19px] font-bold leading-snug">{col.title}</h4>
                    <ul className="list-disc space-y-1.5 pl-5 text-[17px] leading-snug marker:text-teal">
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

      {s.media?.map((md) => <Media key={md} label={md} />)}

      {s.quote && <Quote {...s.quote} />}

      {s.subsections?.map((sub) => <SubSection key={sub.heading} s={sub} wide={wide} />)}
    </div>
  );
}

/** Wraps a section's body in a show/hide control or a desaturated image backdrop, when it asks for one. */
function Framed({ s, wide }: { s: Section; wide?: boolean }) {
  const body = <SectionBody s={s} wide={wide} />;
  if (s.collapsible) {
    return <Collapse label={s.collapseLabel ?? "Show details"}>{body}</Collapse>;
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
        <p className="reveal mb-6 label text-teal-deep">{s.heading}</p>
      )}
      {!s.noHeading && !s.labelOnly && (
        <>
          {s.title && <p className="reveal mb-3 label text-teal-deep">{s.heading}</p>}
          <h3 className="reveal mb-6 font-heading font-extrabold text-h2 leading-[1.1] tracking-[-0.02em]">
            {s.title ?? s.heading}
          </h3>
        </>
      )}
      <Framed s={s} wide={wide} />
    </div>
  );
}

function SectionBlock({ s, wide }: { s: Section; wide?: boolean }) {
  const id = slugify(s.heading);
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="relative scroll-mt-28 border-t border-line py-16">
      {s.stickyLabel && (
        // Long findings sections keep their name in the left margin, reading upward, for the whole section.
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-10 hidden lg:block">
          <p className="sticky top-36 pt-16 label text-teal-deep [writing-mode:vertical-rl] rotate-180">
            {s.heading}
          </p>
        </div>
      )}
      {s.statement ? (
        <>
          <p className="reveal mb-4 label text-teal-deep">{s.heading}</p>
          <h2 id={`${id}-h`} className="reveal font-heading font-extrabold text-h2 leading-[1.15] tracking-[-0.02em]">
            {s.paras?.[0]}
          </h2>
        </>
      ) : (
        <>
          {s.hideTitle ? (
            <h2 id={`${id}-h`} className="sr-only">{s.heading}</h2>
          ) : (
            <>
              {s.title && <p className="reveal mb-3 label text-teal-deep">{s.heading}</p>}
              <h2 id={`${id}-h`} className={`reveal ${s.outline ? "mb-5" : "mb-8"} font-heading font-extrabold text-h2 leading-[1.1] tracking-[-0.02em]`}>
                {s.title ?? s.heading}
              </h2>
            </>
          )}
          <Framed s={s} wide={wide} />
        </>
      )}
    </section>
  );
}

// Speech bubbles use the periwinkles from the header illustration: flat colors, rounded shapes, soft shadows.
const BUBBLE_TONES = [
  { from: "#e3eae0", to: "#ccd8c7" }, // pale sage
  { from: "#d7e3ea", to: "#c0d1dc" }, // pale navy
  { from: "#fcdbd5", to: "#f9c6be" }, // pale coral
];

function Bubble({
  tone,
  className = "",
  style,
  lift = false,
  children,
}: {
  tone: number;
  className?: string;
  style?: React.CSSProperties;
  /** Rise a little and deepen the shadow on hover. Off by default: most bubbles are plain text. */
  lift?: boolean;
  children: React.ReactNode;
}) {
  const t = BUBBLE_TONES[tone % BUBBLE_TONES.length];
  return (
    <div
      style={{ background: `linear-gradient(180deg, var(--bubble-from, ${t.from}), var(--bubble-to, ${t.to}))`, ...style }}
      className={`bubble relative rounded-[28px] px-7 py-5 text-[18px] leading-snug text-[var(--bubble-text,#10232f)] ${lift ? "transition-[transform,box-shadow] duration-200 hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0" : ""} ${className}`}
    >
      {children}
      {/* Comic-style tail, the same color as the bubble's lower edge so it reads as one shape. */}
      <svg aria-hidden="true" viewBox="0 0 26 17" className="absolute left-8 top-full -mt-px h-[17px] w-[26px] overflow-visible">
        <path d="M0 0H25C17 3 10 9 2 16C3.5 10 1 4 0 0Z" fill={`var(--bubble-to, ${t.to})`} />
      </svg>
    </div>
  );
}

const SEVERITY_TONE = { Low: "var(--sev-low, #b4c4ae)", Medium: "var(--sev-med, #fbc3ba)", High: "var(--sev-high, #f87666)" } as const;

/** A severity rating: a colored pill inside a ring of the same color. Used wherever a rating appears. */
function SeverityBadge({ level, label }: { level: keyof typeof SEVERITY_TONE; label?: string }) {
  const tone = SEVERITY_TONE[level];
  return (
    <span style={{ borderColor: tone }} className="inline-flex rounded-[14px] border-2 p-[3px] align-middle">
      <span style={{ background: tone }} className="rounded-full px-4 py-0.5 text-[16px] leading-tight">
        {label ?? level}
      </span>
    </span>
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

function FindingsOutline({ groups }: { groups: FindingGroup[] }) {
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

function SpeechBubble({ text, by }: { text: string; by: string }) {
  return (
    <div className="reveal relative pb-5">
      <Bubble tone={0} lift className="z-10 w-full max-w-[640px]">
        <p>“<Rich>{text}</Rich>”</p>
        <p className="mt-2 text-[15px] font-bold">{`– ${by}`}</p>
      </Bubble>
    </div>
  );
}

function Quote({ text, by }: { text: string; by: string }) {
  return (
    <blockquote className="reveal border-l-4 border-teal pl-5">
      <p className="font-body font-semibold text-h4 leading-[1.3]">“<Rich>{text}</Rich>”</p>
      <footer className="mt-2 text-[15px] font-bold">{by}</footer>
    </blockquote>
  );
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  // The page header: a dedicated photo if the project has one, otherwise the same image as its homepage card.
  const scene = project.headerScene;
  const hero = project.headerPlaceholder ? undefined : scene ? { src: "", alt: scene.alt, stripeRgb: scene.stripeRgb } : (project.headerImage ?? project.heroImage);
  const photoHeader = Boolean(project.headerImage || scene);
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
      <SiteNav currentSlug={slug} />
      <CaseTracker items={tracker} />

      <main id="top" className={`${project.highlightBold ? "hilite-bold" : ""} relative overflow-x-clip bg-[linear-gradient(to_bottom,var(--color-fade),transparent_520px)] ${hero ? "" : "pt-28"}`}>
        {/* Header: full bleed and pinned to the top of the page; the content below scrolls up and over it. */}
        {hero && (
          <div data-dark-hero={scene || project.headerImage?.dark ? "" : undefined} data-paper-hero={!scene && project.headerImage?.paper ? "solid" : slug === "commit2fit" ? "" : undefined} className="sticky top-0 z-0 h-[clamp(240px,44svh,440px)] md:h-[clamp(300px,min(55svh,calc(58.5vw)),820px)]">
            <div className="absolute inset-0">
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
          <section id="tldr" aria-labelledby="tldr-h" className="scroll-mt-28 pb-14">
            <h2 id="tldr-h" className="reveal mb-8 font-heading font-extrabold text-h2 leading-[1.1] tracking-[-0.02em]">TL;DR</h2>
            <div className={`mb-8 grid items-center gap-8 md:gap-10 ${project.cardVideo ? "md:grid-cols-[minmax(0,380px)_1fr]" : ""}`}>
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
            </div>

            <dl className={`${glass} meta-card reveal grid gap-x-10 gap-y-8 p-6 sm:grid-cols-2 sm:p-8 ${project.hideStats ? "" : "mb-6"}`}>
              {project.meta.map((m) => (
                <div key={m.label}>
                  <dt className="mb-2 label text-muted">{m.label}</dt>
                  {(Array.isArray(m.value) ? m.value : [m.value]).map((v) => (
                    <dd key={v} className="leading-snug">{v}</dd>
                  ))}
                </div>
              ))}
            </dl>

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
              <p className={`${glass} reveal mt-6 px-5 py-3 text-[15px] font-bold`}>{project.note}</p>
            )}
          </section>

          {/* Showcase video */}
          {project.showcase && (
            <section aria-labelledby="showcase-h" className="reveal scroll-mt-28 pb-14">
              <h2 id="showcase-h" className="mb-6 font-heading font-extrabold text-h2 leading-[1.1] tracking-[-0.02em]">
                {project.showcase.label}
              </h2>
              <YouTubeEmbed id={project.showcase.id} title={project.showcase.title} poster={project.showcase.poster} />
            </section>
          )}

          {/* Sections */}
          {project.sections.map((s) => <SectionBlock key={s.heading} s={s} wide={project.wideText} />)}

          {/* Next project */}
          <section aria-labelledby="next-h" className="border-t border-line py-16">
            <p id="next-h" className="reveal mb-3 label text-teal-deep">Next project</p>
            <h2 className="reveal mb-8 font-heading font-extrabold text-h2 leading-[1.1] tracking-[-0.02em]">{next.name}</h2>
            <Link href={`/work/${next.slug}`} className={`${btnPrimary} reveal`}>
              Read the case study
            </Link>
          </section>
        </div>
        </div>
      </main>
      <SiteFooter clearSidebar />
    </div>
  );
}
