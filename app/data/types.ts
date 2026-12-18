import type { NotebookData } from "../components/Notebook";

/** A real image. `title` and `caption` render under it. */
export type Img = {
  src: string;
  alt: string;
  width: number;
  height: number;
  title?: string;
  caption?: string;
  /** Crop to a square, with this CSS object-position (e.g. "50% 20%"). */
  square?: string;
  /** Small label and larger heading shown above the image. */
  label?: string;
  heading?: string;
  /** No frame, border or white backdrop: the image floats on the page. */
  bare?: boolean;
  /** Cap the displayed width, in px (for phone screenshots and other small images). */
  maxWidth?: number;
  /** Draw this diagram (SVG, see `app/components/diagrams.tsx`) instead of showing `src`. */
  diagram?: "reminders" | "nudge" | "sitemap";
};

export type Gallery = {
  /** "masonry" packs mixed-size images into columns; "grid" lays them out in rows; "dock" is a row that magnifies under the pointer, like the macOS Dock. */
  layout?: "grid" | "masonry" | "strip" | "dock";
  cols: 1 | 2 | 3 | 4 | 5;
  items: Img[];
  /** Images grow and gain a drop shadow on hover. */
  hover?: boolean;
  /** More images tucked behind a show/hide control under this gallery. */
  more?: { label: string; gallery: Gallery };
};

export type Profile = {
  title: string;
  image: Img;
  groups: { label: string; items: string[] }[];
};

export type Feature = {
  heading: string;
  paras: string[];
  /** Bold lead-in for the list, e.g. "Opt-in notifications". */
  listLabel?: string;
  listIntro?: string;
  list: string[];
  /** Give the image the wider column (about 55%), so a squarer image can get closer to the text height. */
  imageWide?: boolean;
  /** Show the list items as compact chips instead of bullets (keeps the text block short). */
  chips?: boolean;
  image: Img;
};

/**
 * Text in a section (paragraphs, bullets, card text, solutions, findings, quotes, TL;DR) can mark words
 * bold with double asterisks, e.g. "Only **30-50%** stick to their plan".
 */
export type Section = {
  heading: string;
  /** A small heading above the section's own, to open a new part of the page. */
  preface?: string;
  /** Optional. When missing, the heading is shown as the section title. */
  title?: string;
  numbered?: boolean;
  /** Keeps the step numbers in place with their text instead of sticking while you scroll. */
  staticNumbers?: boolean;
  media?: string[];
  /** A spiral notebook of page images that can be turned through, shown after the section's text. */
  notebook?: NotebookData;
  /** An animated web of users growing, shown after the section's text. `label` describes it to screen readers. A group that starts at 0 joins as the web grows. */
  userGrowth?: { label: string; groups: { name: string; tone: string; start: number; end: number }[] };
  /** An animated anomaly screen working through six named steps, shown after the section's cards. */
  flow?: { steps: string[] };
  /** An animated timeline of milestones, shown after the section's text. */
  timeline?: { date: string; label: string }[];
  /** Real images shown before the paragraphs. */
  galleryTop?: Gallery;
  /** Real images shown right after the paragraphs (before the intro, lists and cards). */
  galleryMid?: Gallery;
  intro?: string;
  /** Show the intro line before the section's paragraphs instead of after them. */
  introFirst?: boolean;
  paras?: string[];
  bullets?: string[];
  /** Keep the section in the page (nav, tracker) but don't draw its heading; the content speaks for itself. */
  hideTitle?: boolean;
  /** Show the bullets as a row of cards instead of a list. */
  bulletCards?: boolean;
  cards?: { title?: string; text: string; /** A color for the card (three-column cards): a tinted background and a colored top edge. */ tone?: string; /** A short list shown under the card (numbered cards): arrows lead from the group to its findings. */ list?: string[]; solution?: string; /** Short prompts shown as overlapping speech cards under the card text. */ bubbles?: string[]; /** A text-message exchange that animates as it scrolls into view. */ chat?: { from: "interviewer" | "participant"; text: string; name: string }[]; /** A small illustration shown beside the card (research-finding cards). */ icon?: Img; /** A bare image shown to the right of a numbered card's text. */ aside?: Figure; /** A figure shown full width under the card's text. */ figure?: Figure; /** An animated demo shown full width after this numbered card. */ demoAfter?: "laser-checklist" }[];
  /** Research as a numbered process line. The last step carries the total and a bar showing who made it up. */
  research?: { heading: string; steps: string[]; total: string; groups: { value: number; label: string; tone: string }[] };
  /** Numbered insights. The first is featured large, with its `detail` beside it; the rest sit in cards below. */
  insights?: { heading: string; items: { text: string; detail?: string }[] };
  /** 3 lays the cards out side by side with serif titles. */
  cardCols?: 3;
  /** Show the three-column cards as a collage of tilted, taped notes. Cards fill the columns left to right. */
  pinned?: boolean;
  /** A research plan: a duration, the methods used (with counts), and how they were synthesized. */
  plan?: {
    duration: string;
    methods: { value?: string; label: string; detail?: string }[];
  };
  /** Short numbers shown as stat cards, with optional pills below. */
  stats?: { value: string; label: string }[];
  pills?: string[];
  /** Sequential steps, shown as a numbered timeline with the image under each step. */
  stages?: {
    name: string;
    image?: Img;
    /** Several separate images, shown in a grid. */
    images?: Img[];
    /** A silent looping video. */
    video?: { src: string; poster?: string; /** An alpha mask (PNG) that cuts the video out, so it floats on the page. */ mask?: string; width: number; height: number; alt: string };
  }[];
  /** A small window for flipping through individual images (prev/next, thumbnails, full screen). */
  sketchViewer?: { title: string; images: Img[] };
  /** A header-font line of text with one big floating image underneath. */
  imageCards?: { text: string; image: Img; /** Set the title as large as a section heading, centered. */ large?: boolean; /** Paragraphs shown under the image. */ description?: string[]; /** The sides of a card, drawn as cards under the image, each with a colored top (`tone`). */ faces?: { label: string; title: string; points: string[]; tone: string }[]; /** A short note in a sage box under the faces. */ summary?: string }[];
  /** The heading becomes a small label and the first paragraph becomes the section title. */
  statement?: boolean;
  /** As a subsection: show the heading only as a small label, with no big heading under it. */
  labelOnly?: boolean;
  /** As a subsection: no heading and no divider line above it. */
  noHeading?: boolean;
  /** Content sits behind a show/hide control. */
  collapsible?: boolean;
  collapseLabel?: string;
  /** Fill color for the show/hide control, when it should stand apart from the cards around it. "plain" leaves what it opens unfilled. */
  collapseTone?: "coral" | "plain";
  /** Desaturated image the section content is laid over. */
  backdrop?: Img;
  /** Galleries behind a row of tabs, one showing at a time. */
  tabs?: { label: string; gallery: Gallery }[];
  /** Nested sections, shown under this one with smaller headings. */
  subsections?: Section[];
  profiles?: Profile[];
  features?: Feature[];
  /** Lay the intro and bullets beside the gallery (list on the left, images on the right). */
  splitGallery?: boolean;
  /** Real images shown after the content. */
  gallery?: Gallery;
  quote?: { text: string; by: string };
  findings?: Finding[];
  /** Numbered groups of findings; each finding opens to show its evidence and recommendations. */
  outline?: FindingGroup[];
  figure?: Figure;
  charts?: ChartData[];
  /** Heading above the charts, styled like `intro`. */
  chartsTitle?: string;
  /** A small row of severity levels, shown as colored badges only. */
  scale?: { level: "Low" | "Medium" | "High"; /** With text: a full card. Without: just the badge. */ text?: string }[];
  /** Keep the section's name pinned in the left margin while scrolling through it. */
  stickyLabel?: boolean;
};

export type FindingLite = {
  title: string;
  /** One line, always visible under the title. */
  takeaway: string;
  severity: "Low" | "Medium" | "High";
  /** What we saw: one to three short points. */
  points: string[];
  quote?: { text: string; by: string } | { text: string; by: string }[];
  figure?: Figure;
  /** Supporting evidence (a policy, a screen) shown full width under the points. */
  evidence?: Figure;
  /** A silent looping screen recording, shown in the side column like a figure (takes the place of `media`). */
  clip?: { /** Participant number shown under the clip, e.g. "P1". */ participant?: string; mp4: string; webm?: string; poster: string; width: number; height: number; alt: string; maxWidth?: number };
  /** Placeholder for an image to come, used when there's no figure: "Kind: what it should show". */
  media?: string;
  recs: string[];
};

export type FindingGroup = {
  title: string;
  /** A wide placeholder under the group title, to break up the text. */
  media?: string;
  findings: FindingLite[];
};

export type Figure = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** Transparent image shown straight on the page, without the card behind it. */
  bare?: boolean;
  /** Cap the displayed width, in px (for phone screenshots and other small images). */
  maxWidth?: number;
  /** Where the image came from, shown as a link after the caption. */
  source?: { label: string; href: string };
  /** Highlighter marks drawn over the image, in pixels of the original image (x, y, width, height). */
  marks?: { x: number; y: number; w: number; h: number }[];
  /** Shows `src` as a preview that opens a full-screen viewer you can pan and zoom, using this larger image. */
  pan?: { src: string; width: number; height: number };
  /**
   * Rebuilds a big board from separate high-resolution sections, laid out as they sit on the board. Each section
   * opens in a full-screen viewer to pan, zoom and read. When set, the board is shown instead of `src`.
   */
  board?: {
    /** Label of the control that opens the board. The caption stays visible above it. */
    openLabel: string;
    /** The board's overall size; sections, arrows and stickies are placed in these units. */
    width: number;
    height: number;
    sections: { title: string; src: string; width: number; height: number; alt: string; x: number; y: number; w: number; h: number }[];
    arrows?: { from: [number, number]; to: [number, number] }[];
    stickies?: { x: number; y: number; w: number; h: number; color: string }[];
  };
  /** Makes each page in the image clickable, opening it large with Previous/Next. */
  viewer?: {
    pages: { src: string; alt: string }[];
    pageWidth: number;
    pageHeight: number;
    /** Each page's top-left corner and width (% of the preview) and tilt (degrees), listed front to back. */
    sheets: { page: number; left: number; top: number; width: number; rotate: number }[];
  };
};

export type ChartItem = { label: string; value: number; /** Draw this one in the accent color. */ accent?: boolean; /** Short note shown above a column. */ callout?: string };

export type ChartData = {
  /** "slanted": vertical bars leaning 30 degrees to the right, with their labels at the same angle. */
  kind: "columns" | "rows" | "pie" | "slanted";
  title: string;
  note?: string;
  items: ChartItem[];
  /** Number of responses, used for percentages. */
  total?: number;
  /** Show value only, no percentage. */
  percent?: false;
  axisLabel?: string;
  /** A wider card in the scrolling row of charts. */
  wide?: boolean;
  legend?: { label: string; accent?: boolean }[];
  caption?: string;
  alt: string;
};

/** One column of a finding laid out as observation cards with a recommendation under each. */
export type FindingColumn = {
  title: string;
  points: (string | { text: string; sub: string[] })[];
  /** Leave out to show one shared recommendations card under all the columns. */
  recs?: string[];
};

export type Finding = {
  title: string;
  severity: "Low" | "Medium" | "High";
  points?: string[];
  /** Lay the finding out as side-by-side cards, each with its own recommendation, instead of a bullet list. */
  columns?: FindingColumn[];
  quotes?: { text: string; by: string }[];
  figure?: Figure;
  /** Show the figure above the finding's columns instead of below. */
  figureFirst?: boolean;
  /** A participant quote shown as a comic-style speech bubble above the finding's cards. */
  bubble?: { text: string; by: string };
  chart?: ChartData;
  media?: string;
  recs?: string[];
};

export type Project = {
  slug: string;
  heroMedia: string;
  /** When set, shown in place of the labeled hero placeholder. */
  /** A photo used as the case study page's header in place of `heroImage` (which still drives the homepage card). It runs full bleed across the top of the page. */
  headerImage?: { src: string; width: number; height: number; alt: string; /** CSS object-position, e.g. "80% 100%". */ focus?: string; /** Space-separated r g b of the image's bottom edge, used to tint the striped transition. */ stripeRgb: string; /** A dark photo: the nav turns light while it sits over the header. */ dark?: boolean; /** A photo credit shown in the header's lower right corner. */ credit?: string; /** A busy photo: the nav has its paper backing from the start. */ paper?: boolean; /** Share of the image's height (0-1) pushed off the bottom of the header, bringing what is in it lower. */ trimBottom?: number; /** The nav sits over open sky: no paper backing until the page content scrolls up to it. */ clearSky?: boolean };
  /** An animated 3D header (the printer-window scene) used in place of an image. `stripeRgb` tints the striped transition under it. */
  headerScene?: { kind: "printer"; alt: string; stripeRgb: string };
  /** Show the labeled `heroMedia` placeholder instead of any page header. The homepage card is unaffected. */
  headerPlaceholder?: boolean;
  /** A silent looping video laid over the page header (the header image stays underneath as the fallback and poster). */
  headerVideo?: { mp4: string; webm?: string; /** CSS object-position for the video and its poster, e.g. "50% 100%". */ focus?: string };
  /** A phone screen recording shown on the homepage card in place of `heroImage`. */
  /** A phone recording shown over the card's hero image that plays only while the card is hovered. */
  hoverVideo?: { mp4: string; webm?: string; poster: string; width: number; height: number; alt: string };
  /** A phone still plus a deck of exercise cards that shuffle while the card is hovered (used instead of a video). */
  homeDeck?: { phone: { src: string; width: number; height: number; alt: string }; cards: { front: { src: string; width: number; height: number; alt: string }; back: { src: string; width: number; height: number; alt: string } }[]; background: string };
  cardVideo?: { src: string; poster?: string; mask?: string; width: number; height: number; alt: string; /** CSS background behind the phone. */ background: string };
  /** A YouTube video shown right after the TL;DR, as a poster that loads the player only when clicked. */
  showcase?: { id: string; title: string; label: string; /** The video's thumbnail, saved with the site. */ poster: string };
  /** Put the homepage card's picture on the right of its text on wide screens. Phones still show it on top. */
  cardFlip?: boolean;
  /** The anomaly screen playing inside a tablet, shown on the homepage card in place of `heroImage`. */
  homeTablet?: { alt: string };
  heroImage?: { src: string; width: number; height: number; alt: string; /** CSS object-position used when the image is cropped to a homepage card, e.g. "70% 50%". */ focus?: string; /** Space-separated r g b of the image's bottom edge, used to tint the striped transition. */ stripeRgb: string };
  name: string;
  /** Optional logo shown in place of the dot and name on the case study page. */
  logo?: { src: string; width: number; height: number };
  kicker: string;
  headline: string;
  /** Extra TL;DR entries, set smaller in a box under the main ones. With these the TL;DR is drawn as one card. */
  tldrMore?: Project["tldr"];
  /** A short framing paragraph right under the headline. */
  opening?: string;
  /** Let paragraphs run the full width of the content area. */
  wideText?: boolean;
  /** Real image shown right under the title block. */
  lead?: Img;
  /** Where the project stands, shown as a colored pill before the tags on the home page cards. */
  status: { label: string; tone: "green" | "blue" | "purple" };
  tags: string[];
  role: string;
  cardSummary: string;
  /** Heading over `result` on the home page card; "Outcome" unless set. A concept has a goal, not an outcome. */
  resultLabel?: string;
  /** One line stating the outcome (or goal), shown under the summary on the home page card. Uses only facts already on the case study. */
  result: string;
  stats: { value: string; label: string }[];
  /** A list value is shown one item per line. */
  meta: { label: string; value: string | string[] }[];
  /** Hide the stat cards under the meta card. */
  hideStats?: boolean;
  note?: string;
  /** Acronym → meaning. When set, each one on the page shows its meaning in a blurb on hover, focus or tap. */
  acronyms?: Record<string, string>;
  /** A section under the note that opens on request: paragraphs, numbered steps, a closing line, then the printer animation. `animation` describes it to screen readers. */
  explainer?: { title: string; paras: string[]; steps: string[]; outro: string; animation: string };
  tldr: { label: string; text: string; detail?: string; href?: string }[];
  /** An animated demo beside the TL;DR text, marked as representational. */
  tldrDemo?: "laser-checklist";
  /** Lists every finding with its severity under the TL;DR, highest first, each linking to the finding. */
  findingsGlance?: boolean;
  sections: Section[];
  inProgress?: boolean;
};
