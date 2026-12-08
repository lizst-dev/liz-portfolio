import { projects, type Section } from "../../data/projects";

/** Mauve, deep coral and deep sage, taking turns in the order of the About page's headings. */
const TONES = ["", "[--label-tone:#c25244]", "[--label-tone:#6c8a60]"];

const toneAt = (i: number) => TONES[i % TONES.length];

const sectionTones = new WeakMap<Section, string>();
const nextTones = new Map<string, string>();

// Counted down each page, over only the sections that show a label, so neighbors never match.
for (const p of projects) {
  let count = 0;
  const visit = (s: Section, sub: boolean) => {
    // An intro after a sketch viewer is set as a label too, so it takes a turn.
    const shown = sub ? !s.noHeading && Boolean(s.labelOnly || s.title) : Boolean(s.statement || s.stickyLabel || (s.title && !s.hideTitle) || (s.sketchViewer && s.intro));
    if (shown) sectionTones.set(s, toneAt(count++));
    s.subsections?.forEach((x) => visit(x, true));
  };
  p.sections.forEach((s) => visit(s, false));
  nextTones.set(p.slug, toneAt(count));
}

/** The class that colors a section's label. */
export const labelTone = (s: Section) => sectionTones.get(s) ?? "";
/** The class that colors "Next project", which carries on the turn at the foot of a page. */
export const nextLabelTone = (slug: string) => nextTones.get(slug) ?? "";
