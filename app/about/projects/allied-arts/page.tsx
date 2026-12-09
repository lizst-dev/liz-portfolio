import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ScrollToTop } from "../../../components/ScrollToTop";
import { SiteFooter } from "../../../components/SiteFooter";
import { SiteNav } from "../../../components/SiteNav";
import { ZoomImage } from "../../../components/ZoomImage";

export const metadata: Metadata = {
  title: "Allied Arts Foundation — Liz Stolnicki",
  description: "A website redesign and style guide for Allied Arts Foundation.",
};

/** What each page of the guide shows, in order: the alt text for public/images/aaf/page-NN.webp. */
const PAGES = [
  "Cover: the striped AAF logo and “style guide”, framed by red, blue and mustard shapes",
  "Table of contents: brand foundation, visual language, color system, type system, logo system, layout, imagery system, graphic elements",
  "Brand foundation: who Allied Arts Foundation is, its purpose and mission, audience, and brand personality",
  "Visual language: a bold, colorful, geometric moodboard",
  "Color system: cream, deep red, mustard, true blue, navy blue and black, with their values, proportions and uses",
  "Color system: examples of each color in use on the website",
  "Color system rules: approved and rejected text color pairs with their contrast ratios",
  "Type system, headings: Red Hat Display and Red Hat Text",
  "Type system, body copy: Nunito Sans",
  "Type system: heading 1 specifications",
  "Type system: heading 2 and heading 3 specifications",
  "Type system: heading 4 and heading 5 specifications",
  "Type system: subheading and body specifications",
  "Type system: footer and button specifications",
  "Logo system: color on cream, black on cream, cream on black and color on black versions",
  "Logo system: line weight, spacing, corners and placement of the foundation name",
  "Logo system: how the two A’s, the F and the cross stroke are constructed",
  "Logo system: the logo at full size, 20% and below",
  "Logo system: how the logo uses the color system and Red Hat Display",
  "Layout: the 16-column desktop grid applied to the navigation bar, hero image and heading",
  "Layout: content tiles and buttons on the grid",
  "Layout: the footer on the grid",
  "Imagery system: the three palette colors and sample photographs",
  "Imagery system: geometric images and human subjects",
  "Imagery system: photography, collage and subject matter",
  "Imagery system: images to include and to avoid",
  "Imagery system: a photo before and after the ideal crop",
  "Imagery system: a photo before and after warming its color",
  "Imagery system: where images belong in a page layout",
  "Graphic elements: squares, circles and triangles in the brand colors",
  "Graphic elements: spacing shapes apart, with a do and a don’t",
  "Graphic elements: keeping shape proportions, with a do and a don’t",
  "Graphic elements: filling shapes with approved colors, with a do and a don’t",
  "Graphic elements: content boxes built from rectangles",
  "Graphic elements: content box padding, line weight and button size",
  "Graphic elements: content boxes used for lists",
  "Graphic elements: expandable lists",
  "Graphic elements: circles as backdrops for award amounts",
  "Back cover: the AAF logo and “style guide”",
];

const slides = PAGES.map((alt, i) => ({
  src: `/images/aaf/page-${String(i + 1).padStart(2, "0")}.webp`,
  alt,
  width: 1600,
  height: 1138,
}));

/** The final web pages. Both are very long, so each scrolls inside its own window, at a readable width. */
const SCREENS = [
  {
    name: "Home page",
    src: "/images/aaf/home.webp",
    height: 5134,
    alt: "Redesigned home page: a mural header, program tiles for artist grants, student awards, fiscal sponsorship and arts advocacy, the foundation’s story, a photo collage and the footer",
  },
  {
    name: "Artist grants page",
    src: "/images/aaf/grants.webp",
    height: 7373,
    alt: "Redesigned artist grants page: award winners, the digital art categories, expandable sections about the award, frequently asked questions and the footer",
  },
];

export default function AlliedArtsPage() {
  return (
    <>
      <ScrollToTop />
      <SiteNav />
      <main id="top" data-graph-paper="" className="relative mx-auto max-w-page px-6 pb-20 pt-32">
        <div className="mx-auto max-w-[960px]">
          <Link href="/about/projects" className="text-small font-bold underline underline-offset-4 hover:text-dusk">
            ← Back to side projects
          </Link>
          <h1 className="mb-10 mt-6 font-heading font-extrabold text-h2 text-teal-deep">Allied Arts Foundation</h1>

          <h2 className="mb-3 font-heading font-extrabold text-h3">Before</h2>
          <p className="mb-8">A recording of the website before the redesign.</p>
          <video
            controls
            muted
            playsInline
            preload="none"
            poster="/images/aaf/before-poster.webp"
            width={1600}
            height={808}
            aria-label="Screen recording, without sound, of scrolling through the original Allied Arts Foundation website"
            className="h-auto w-full rounded-[12px] border-2 border-teal-deep"
          >
            <source src="/images/aaf/before.mp4" type="video/mp4" />
          </video>

          <h2 className="mb-3 mt-16 font-heading font-extrabold text-h3">Final designs</h2>
          <p className="mb-8">Scroll inside each window to see the whole page.</p>
          <div className="space-y-10">
            {SCREENS.map((screen) => (
              <figure key={screen.src}>
                <figcaption className="mb-2 font-bold">{screen.name}</figcaption>
                <div tabIndex={0} role="region" aria-label={`${screen.name}, scrollable`} className="max-h-[75svh] overflow-y-auto rounded-[12px] border-2 border-teal-deep">
                  <Image src={screen.src} alt={screen.alt} width={1600} height={screen.height} quality={90} sizes="(min-width: 1008px) 960px, 100vw" className="h-auto w-full" />
                </div>
              </figure>
            ))}
            <figure>
              <figcaption className="mb-2 font-bold">Event poster</figcaption>
              <Image
                src="/images/aaf/poster.webp"
                alt="Poster for the 2026 Block Awards, May 15 at 6pm at Gage Academy, celebrating 52 Seattle public high school students"
                width={1600}
                height={2071}
                quality={90}
                sizes="(min-width: 608px) 560px, 100vw"
                className="h-auto w-full max-w-[560px] rounded-[12px] border border-line"
              />
            </figure>
          </div>

          <h2 className="mb-3 mt-16 font-heading font-extrabold text-h3">Style guide</h2>
          <p className="mb-8">Scroll through all {slides.length} pages, or select one to enlarge it.</p>
          <ol className="space-y-6">
            {slides.map((slide, i) => (
              <li key={slide.src} className="overflow-hidden rounded-[12px] border border-line">
                <ZoomImage {...slide} group={slides} index={i}>
                  <Image {...slide} alt={slide.alt} quality={90} loading="lazy" sizes="(min-width: 1008px) 960px, 100vw" className="h-auto w-full" />
                </ZoomImage>
              </li>
            ))}
          </ol>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
