import Image from "next/image";
import { CardDock } from "../CardDock";
import { AffinityBoard } from "../AffinityBoard";
import { DocViewer } from "../DocViewer";
import { PanViewer } from "../PanViewer";
import { ZoomImage } from "../ZoomImage";
import { DiagramFrame } from "../DiagramFrame";
import { DiagramByName, NarrowDiagram } from "../diagrams";
import { glass } from "../ui";
import { type Figure, type Gallery, type Img } from "../../data/projects";

export function Fig({ figure }: { figure: Figure }) {
  if (figure.board) {
    // The board is too small to read at a glance, so the caption sums it up and the board opens on request.
    return (
      <figure className="reveal space-y-3">
        {figure.caption && <figcaption className="caption text-muted">{figure.caption}</figcaption>}
        <Collapse label={figure.board.openLabel}>
          <AffinityBoard board={figure.board} alt={figure.alt} />
          <p className="caption mt-3 text-muted">Click any section to open it and read the notes.</p>
        </Collapse>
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
        {figure.caption && <figcaption className="caption mt-3 text-muted">{figure.caption}</figcaption>}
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
          className="absolute rounded-[3px] bg-[#ffe34d]/70 mix-blend-multiply"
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
        <figcaption className="mx-auto caption mt-3 max-w-[60ch] text-center leading-snug text-muted">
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
      <figcaption className="caption px-1 pt-3">{figure.caption}</figcaption>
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
export const LIFT = "transition-[translate] duration-200 ease-out motion-safe:hover:-translate-y-1";

export function Pic({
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
            <h3 className="font-body font-semibold text-h4">{img.heading}</h3>
          )}
        </div>
      )}
      {bare && img.title && (
        <p className="mb-2 text-center font-body font-semibold text-h4">{img.title}</p>
      )}
      {img.diagram ? (
        // The wide drawing where its text stays readable, and a narrow version below that: the site map needs more room
        <>
          <div className={img.diagram === "sitemap" ? "mx-auto max-w-[460px] lg:hidden" : "-mx-3 min-[484px]:mx-auto min-[484px]:max-w-[460px] min-[700px]:hidden"}>
            <NarrowDiagram name={img.diagram} label={img.alt} />
          </div>
          <div className={img.diagram === "sitemap" ? "hidden lg:block" : "hidden min-[700px]:block"}>
            <DiagramFrame label={img.alt} wide={img.diagram === "sitemap"} minWidth={img.diagram === "sitemap" ? 0 : 640} zoomWidth={img.diagram === "sitemap" ? 1300 : 1000}>
              <DiagramByName name={img.diagram} label={img.alt} />
            </DiagramFrame>
          </div>
        </>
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
        <figcaption className="caption px-1 pt-2">
          {!bare && img.title && <span className="block font-bold">{img.title}</span>}
          {img.caption && <span className="block whitespace-pre-line text-muted">{img.caption}</span>}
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
export function Collapse({ label, tone, children }: { label: React.ReactNode; /** Fills the control itself; what it opens takes a pale tint of the same color. */ tone?: "coral" | "plain"; children: React.ReactNode }) {
  return (
    <details data-plain={tone === "plain" ? "" : undefined} className={`group reveal rounded-card ${tone === "coral" ? "bg-[color-mix(in_srgb,var(--color-highlight)_30%,#fff)]" : tone === "plain" ? "bg-card open:bg-transparent" : "bg-card"}`}>
      <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-card p-5 text-body font-bold [&::-webkit-details-marker]:hidden ${tone === "coral" ? "bg-highlight group-open:rounded-b-none" : tone === "plain" ? "group-open:bg-card" : ""}`}>
        <span>{label}</span>
        <span aria-hidden="true" className="text-stat leading-none text-teal-deep group-open:hidden">+</span>
        <span aria-hidden="true" className="hidden text-stat leading-none text-teal-deep group-open:inline">−</span>
      </summary>
      {/* "plain" keeps the fill on the control alone: what it opens sits straight on the page */}
      <div className={tone === "plain" ? "pt-8" : "border-t border-line p-5 sm:p-8"}>{children}</div>
    </details>
  );
}

const TILT = [-2.5, 1.5, -1, 2.5, -1.5];

export function GalleryView({ gallery }: { gallery: Gallery }) {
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

/** Photos in a single row, all the same height (each item is as wide as its aspect ratio). */
export function PhotoRow({ images }: { images: Img[] }) {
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
