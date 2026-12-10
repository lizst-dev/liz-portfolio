# Design system: "Watercolor"

Replaces "Pixel Lighthouse", which is archived at `docs/archive/DESIGN-pixel-lighthouse.md` (the stylesheet as it was is `docs/archive/globals-pixel-lighthouse.css`). Source of truth for tokens is still `app/globals.css` (`@theme`) and `app/components/ui.ts`; this file records the decisions behind them.

Status: complete through the six-step plan (simplify, foundation, hero, project cards, carry-through, review). Direction: a clean, confident, recruiter-friendly portfolio with a painted hero and watercolor kept as quiet accents.

## Brand guide: type, shapes and layout (current)

North star: the owner's "portfolio brand guidelines" (a FontPair guide), with **its colors ignored** in favor of the palette below. It replaces the older type, shape and navigation notes further down. Files as they were before: `docs/archive/pre-brand/app-and-design.tgz`.

- **Type:** Karla for headings (extra bold, -2% tracking), DM Sans for everything people read, Inconsolata for capital labels and side captions. Sizes, weights and line breaks are in "Type rules" below.
- **Shapes:** pill buttons and filled pill tags; links underlined; flat cards with 20px corners and no borders or shadows (case study cards are the exception: a sage tint and a soft shadow); pages close with a small row of copyright, email, LinkedIn and resume, with no navy block.
- **Navigation:** name on the left, plain links on the right, no floating pill. Hovering or focusing Work opens a miniature of the home project cards (only as wide as its longest row, 2px navy outline): a row per case study with its name and status tag, filling navy on hover, sage on the page being read. A version with die-cut stickers was tried and replaced. A flat strip appears behind it once scrolled; links turn white over the Blue Origin photo.
- **Owner's choices on top of the guide:** light pages; the centered home title with stickers (which keep their shadows) on faint coral graph paper; the laser checklist keeps its floating shadows; the Uber page stays black and white (apart from the nav, buttons, details card and "Recommendations" labels, which keep the site colors).

## Type rules (December 2, 2026)

Set after design feedback: Inconsolata was hard to read as body text, sizes and bolding had drifted, and many blocks ended on a single word. The audit is in `docs/type-audit.html`.

| Name | Size (phone to desktop) | Face and weight | Use |
| --- | --- | --- | --- |
| `text-display` | 34 to 52 | Karla 800 | Page titles, the same size on every case study |
| `text-h2` | 27 to 36 | Karla 800 | Section titles |
| `text-h3` | 22 to 26 | Karla 800, line 1.15, -2% tracking | Subsection titles, project names on the home cards and user archetypes |
| `text-h4` | 20 | DM Sans 600, line 1.3 | Card titles |
| `text-body` | 17 | DM Sans 400 | Reading text and TL;DR labels (700) |
| `text-small` | 15 | DM Sans 400 | Dense cards and lists |
| `caption`, `text-caption` | 13 | Inconsolata (`caption`) or DM Sans | Side captions and credits; small controls and tags |
| `label` | 12 | Inconsolata 600, spaced capitals | Labels above groups and on cards. Do not shrink it |
| `section-label` | 19 | DM Sans 700, sentence case; mauve, deep coral and deep sage in turn down each page, as on the About page (`labelTones.ts`; black on Uber) | A case study section's name above its title, and "Next project" |
| `text-stat`, `text-stat-lg` | 28, 40 | Karla 800 | List numbers, headline results |

- **Weights:** 400 for text, 700 for emphasis, 600 for titles, capital labels and pills.
- **Bold in prose:** at most one key phrase per paragraph, in every case study. Inline labels ("Solution:", "Need:", "Purpose:") are bold in the surrounding ink color.
- **Line breaks:** headings use `text-wrap: balance`, running text `text-wrap: pretty` (Firefox ignores the latter). Where one word was still stranded, the last two words are joined with `\u00a0` in the data files. No hand-set kerning.
- **Exceptions:** the home headline scales with the window; diagrams, animated demos, mock screens, text messages, control symbols and the Commit2Fit wordmark keep their own sizes. The line under the home headline is Inconsolata 600 at its own size. Text messages use DM Sans.
- **Spacing:** H3 and H4 take line and letter spacing from the scale; don't override it where they are used. Uber's Methods numbers don't stick while scrolling (`staticNumbers`).

The "Typography" and "Foundation" sections further down are history.

## Case study details card

Under each TL;DR (`case-study/MetaSheet.tsx`): a navy-outlined sheet like the home project cards, with a "Project details" header and status tag, then "Project type" across the top on sage in larger type, so it is read first, then the other entries in ruled cells (three in a row from 800px, each column sized to its text, otherwise two by two). Navy on every page, Uber included. A navy bar for the key entry was tried and found heavy and easy to miss.

## Uber header

The street artwork is slid down in its header (`trimBottom` in the project's data pushes the bottom eighth, mostly empty road, out of view), so the car and skyline sit low and the nav rests on the sky with no paper strip until the page content reaches it (`clearSky`).

## Home About section

Two overlapping pinned polaroids (portrait and Olympic rings, `HomeAbout.tsx`) beside the heading, the owner's one-paragraph introduction at the ordinary body size, and "Learn more", all directly on the graph paper. Side by side from 1024px; stacked below that.

## Text messages, viewers and research notes

The animated interview exchanges use DM Sans with messages set close together. In the participant instructions viewer, the previous and next arrows sit on either side of the page, halfway down. The interaction map window is sized so its section fits a laptop screen. Commit2Fit's research themes are taped notes (navy, coral, sage) with each solution in a pale inset, like Blue Origin's user notes. Its three reflection cards are taped notes too (navy, coral, sage), as are Uber's three future study ideas. Commit2Fit's numbered Problem cards and Blue Origin's key insights stay as cards. The About page polaroids respond to hover and keyboard focus but not clicks.

## Commit2Fit page details

- **Bold words** are the same ink color as the text around them on every case study.
- **Case study copy:** section names (the `heading` fields, shown in the side list) are in Title Case, except where one is the small label above a title, which reads in sentence case (`sentenceCase`); everything else (titles, subheadings, card titles, labels, diagram and animation text) is in sentence case. Headings, card titles and list items end without periods; sentences and paragraphs keep them. Counts of two or more are digits ("zero" and "one" stay words in phrases). Subsection titles are set at `text-h3`, one size under section titles.
- **Card concept:** a section label ("Our chosen direction") over a left-aligned `text-h3` heading, the sketch, then the card's front (navy top) and back (coral top), set level, and a one-line "In use" note on sage, in place of a long paragraph. The "Alternate paths considered" control under it is pale coral, so the two read apart, and what it opens takes a paler tint of the same coral.
- **User archetypes:** drawing-sheet cards with a numbered header, circular illustration (clipped, with no square behind it) and name on pale blue `#dcebf5`, needs and behaviors side by side.
- **Flow charts and site map** (`Diagram.tsx`, `diagrams.tsx`): arrowheads are one fixed size, side arrows keep a straight run into their box, and text sits clear of every box edge. When editing node text, keep lines to about 18 characters or widen the box.
- **Prototype videos:** the low- and mid-fidelity recordings start on the dashboard (onboarding trimmed off), and the low-fidelity one stops before the recording tool's cursor and editing outline appeared at its end; the untrimmed files are in Git history.
- **Hidden pages:** Next keeps pages you leave in the document, hidden. The YouTube player is removed when its page is left, so it can't start again, and page-wide styles and queries count only the page showing (`components/shown.ts`, the `:not([style*="display: none"])` rules in `globals.css`). Do the same for any new player or page-wide selector.

## Photo stickers

The polaroids (About page and home About section) are held by the owner's colored pencil drawings: heart, blueberry, flower, airplane, flag and potted plant (`public/images/pins/`, 168px squares with a 10px white die-cut edge, cut from the bottom-left corner of `Untitled_Artwork 3.png`; `PushPins.tsx`). Each is scaled to the same visual weight and shares the home stickers' soft shadow. They replaced drawn SVG pushpins and are not draggable.

## Footer

Every page ends with the copyright, the line "Built with love & Claude Code" and the Email, LinkedIn and Resume links. The home and About footers open with the "I'd love to hear from you!" invitation (`HearFromYou.tsx`) beside a lighthouse drawing; see below.

## Side projects

A link at the bottom of the About page opens `/about/projects`: small versions of the case study cards for projects without a case study (Allied Arts Foundation; Share a Meal, LLC). The Allied Arts card opens `/about/projects/allied-arts`, a "Before" recording of the original website (`before.mp4`, muted, 1600px wide at 60fps, converted from the owner's screen recording, with the contact page and its staff email addresses cut out), then the final designs (home and artist grants pages, each scrolling in its own window, and an event poster; from `LizOverbeek_Final_Designs.pdf`) followed by a scroll through all 39 pages of its style guide (`public/images/aaf/`, exported from the owner's `AAF_StyleGuide.pdf`; `card.webp` is the cover over two inside pages). Share a Meal's picture and summary are still to come.

## Home case study cards

Ruled like a drawing sheet (`app/components/ProjectCard.tsx`): 2px navy outline, numbered header with status, picture beside summary, role and outcome in columns, navy "Read case study" bar; 960px wide; wiggle and lift on hover. This is a deliberate exception to the guide's flat, borderless cards. The other options considered are in `docs/archive/card-options/`. Two later layouts (a picture in a sage tab beside a narrower card, and a tilted picture overlapping the card) were tried on November 29, 2026, and the owner returned to this one.

## Header line, photo shade, narrow diagrams and concept cards (November 30, 2026)

- **Home header:** the headline is the page's `h1`, with "MS HCDE, UW 2027 · Mechanical Engineer turned UX Designer" under it (two lines on phones). A few large-screen stickers moved slightly to make room. The link preview pictures in `public/images/share/` were taken before this line was added.
- **Dark photo headers** (`headerImage.dark`, Blue Origin) are shaded along the top so the white nav links reach 4.5:1.
- **Diagrams on narrow screens** (`NarrowDiagram` in `diagrams.tsx`): below 700px the flow charts are redrawn in two columns, taking their text from the wide charts; below 1024px the site map is an indented outline, which has its own list (`SITE_OUTLINE`) to keep in step with `siteNodes`.
- **Concept projects** show "Goal", not "Outcome", on the home card (`resultLabel` in the data) and in the TL;DR.

## Results first on Blue Origin and Uber (November 30, 2026)

- **Blue Origin:** the laser checklist plays beside the TL;DR text, marked "Representation only" (`tldrDemo`). It also stays in the Solution section.
- **Uber:** "Findings at a glance", a tall card under a full-width "Focus", to the right of "What we did" and "What we found" and centered on them (below the text on phones), lists all findings, highest severity first, each beside a three-step severity meter ("High", "Med" or "Low" under it) and linking to its finding (`findingsGlance`, built from the Findings section, ruled like the details card).
- **Headers:** lower ones were tried (with a pale wash on Uber), and the owner returned to the earlier heights.
- **Blue Origin header (December 2, 2026):** the 7 engines firing against a deep blue daytime sky, upright, credited "Photo: Blue Origin" (`header-ng3-engines.webp`, from `ng3.webp` in the owner's source folder), dark nav. It replaced the sunset liftoff (`header-sunset.webp`). A night photo of the engines turned to fly sideways was tried the same day.
- **Uber home card:** plays the P6 campus pickup recording, captions included (the one in English).

## About page header colors (November 30, 2026)

The headline and "Skills" are navy; the 3 section headings are mauve, deep coral `#c25244` and deep sage `#6c8a60`, in that order (the paler coral and sage are too light for text). Karla paragraphs on the case studies and About page were tried, and the owner returned to the brand guide's fonts.

## Home stickers around the girl (November 30, 2026)

On large screens the girl, title and logos sit slightly above the middle of the header (bottom padding on the hero box) and the 14 stickers curve around them in an arrangement the owner made by dragging them and sent as a screenshot: Dayton, dog, croissant and Seahawks along the bottom, the Space Needle at top right, Michigan low on the right. The box is 1190 x 660 sticker units. A wider spread (1340 wide, without the croissant) and the earlier tight ring (1040) were tried. Phones and tablets are unchanged.

## Logo

The top-left name is hand-lettered artwork: "Liz Stolnicki" at the top of a page, shrinking into the "LS" monogram once the page scrolls (both in `public/images/brand/`). The files are transparency masks colored by CSS: navy lettering and L, coral S; the navy parts turn light over a dark case-study header. The tab icon (`app/icon.svg`) is the same "LS" with no background, black in light mode and white in dark mode; `favicon.ico` is the fallback (black with a thin white edge) and `apple-icon.png` is black on white, since phone home screens need a background; the earlier moon-and-star icons are in `docs/archive/icons-moon-star/`.

## Cursors

Die-cut sticker cursors in the palette (coral arrow, sage hands, white edge, soft shadow), 32px with 2x versions in `public/cursors/`, applied at the end of `app/globals.css`. The earlier pixel set is in `docs/archive/cursors-pixel/`.

## Home stickers

The colored-pencil daydreaming girl (`public/images/characters/daydreaming-sketch.png`, cut out with a transparent background) sits on top of the home title. She is part of the page, not a draggable sticker, and the stickers are arranged around her. The "Previously @" logos are the original company logos with a die-cut white edge and sticker shadow (`public/images/logos/sticker-*.png`).

Drag a sticker to move it (on touch screens, press and hold, then drag). The grabbed corner peels back a little (measured from where the art begins, so round stickers show it too) as it is picked up and lies flat where it is dropped, with no other motion; a soft shadow marks where a moved sticker began. The "Previously @" logos move the same way; a plain click, hover or tap shows its blurb. A sticker (sketch or logo) let go on or near its starting place springs back into it and its shadow goes. A reload restores the designed layout. The curl is drawn by `app/components/peel.ts` and the dragging is in `peelDrag.tsx`, with no outside library. A click-to-peel version and the Sticker Forge library were tried and replaced; the click version is in `docs/archive/pre-brand/`.

The girl and the sketch stickers are cut from the owner's colored-in sheet (3500px export, November 29, 2026): stickers get a white die-cut edge, the girl is cut along the drawing.

## Blue Origin "What is AM?"

Under the NDA note, a closed section (`explainer` in the project's data) explains additive manufacturing in the owner's words, with a small, centered window (440px, 16:10) onto the printer animation that was once the page header (`MiniPrinter.tsx`, built only when the section is opened). The full-size header stays parked.

## Acronym blurbs

On the Blue Origin page, each acronym listed under `acronyms` in its data is dotted underneath and shows its meaning in a navy blurb like the stickers' (hover, keyboard focus or tap; `Acronyms.tsx`). There is no blurb right after the spelled-out words, as in "root cause analysis (RCA)", and everyday ones (IT, PM, UX) are left off the list. To add blurbs to another case study, give it its own list; to cover new text, wrap it in `<Acronyms>` (anything shown through `Rich` already is). The "What is additive manufacturing (AM)?" box is pale navy to stand apart from the sage around it.

## Blue Origin notebook

Blue Origin's illustrations (nothing in them shows the shipped design). The operator checklist (`LaserChecklist.tsx`) loops: the quad laser is picked, that step is checked off and renamed "Machine selected: Quad laser", then Laser power opens with two inputs and grows to four, with the chosen machine called out in coral so the cause is plain; it has no controls. The anomaly flow (`AnomalyFlow.tsx`, step names in `flow`) plays on a screen laid out like the notebook sketches (page 13, with the maintenance-ticket button from page 20): team tabs, a New anomalies table with Team and Owner menus, and the opened record, under a progress bar for Anomaly submission, Triage to team, Owner assignment, Containment, RCA and Close. A little page drops into Unassigned; the owner picked is the made-up "Jane Doe"; the ticket is linked during Owner assignment. The record opens, on the A&P tab, as the team is chosen at triage; the ticket button reads "Create maintenance ticket" until pressed. Choosing a step jumps to it and carries on from there (under reduced motion it shows that step, still). Other entered text is drawn as grey lines, a caption says it is representational, and nothing redacted in the sketches appears. On wide screens the Uber home card is mirrored (`cardFlip`): text on the left, phone on the right. On the home page the Blue Origin card plays the same screen, without the step bar, inside the owner's tablet mockup turned landscape (`AnomalyTablet.tsx`, frame in `public/images/tablet-frame.png` with its backdrop and screen made see-through; `homeTablet` in the data). It is laid out at 800px wide and shrunk to fit, replaces the pixel-art floor image there. Like the other cards it plays only while the card is hovered or focused, resting on the finished screen (also what touch screens and reduced motion see), with "*Representation only" in the lower left corner. The user web (`UserGrowthWeb.tsx`) shows 150 user dots around six large labeled dots from the outset; once in view, new dots are added as the count climbs from 150 to "1000+" as Design engineers, Lunar and Engines join at the edges; the split by group is illustrative, and each of the first six stays larger than any later one. All three show finished and still under reduced motion.

Moving to a page that takes more than 300ms shows the daydreaming girl with floating stars (`PageLoader.tsx`, timed in `instrumentation-client.ts`) for at least half a second. It does not cover a first visit or back and forward. `?loader` on any address holds it on screen.

The Approach section holds a spiral notebook of the owner's note scans (`app/components/Notebook.tsx`, images in `public/images/blue-origin/notes/`, one PDF page each from the November 29, 2026 `AM NOTES.pdf`, ordered by the page number written on it; the checklist page, with no visible number, follows page 21; the only redactions are the ones in that PDF). A caption under the controls says "All sensitive information protected by ITAR/NDA has been redacted." Two pages show side by side, one on narrow screens; click, drag, arrow keys or the buttons turn a page, which curls over the wire. Any page opens full size. Reduced motion swaps pages without the curl.

## Color palette (current)

Replaces the Lavender Field palette described further down. Tokens live in `app/globals.css`; the files as they were before this change are in `docs/archive/pre-palette/`.

| Color | Hex | Use |
| --- | --- | --- |
| Navy | `#033f63` | Primary buttons, section labels, links, the name (`teal-deep`, `teal`, `name`) |
| Coral | `#f87666` | Fills and small highlights only, with ink text on it; too light for text (`coral`) |
| Mauve | `#7d4e57` | Accent text and hover states (`accent`, `dusk`, `plum`) |
| Sage | `#b4c4ae` | Soft fills (`sage`) |
| Grey | `#a2abab` | Quiet fills (`grey`) |

Neutrals added: ink `#10232f`, muted text `#52616a`, page `#fafaf7`, card `#f2f5f0`, pale sage `#e3eae0`, line `#dbe1da`.

Blue Origin roles, one color each: Machine Operators navy, AM Engineers coral, Maintenance mauve, Post-Processing deep sage `#6c8a60`, Managers grey, M&P Engineers light navy `#5b8aa8`.

The Uber case study keeps Uber's own black-and-white look.

## Restored (current state)

After a trial of stripping the home page to a plain, browser-default base and rebuilding up from it, the owner went back to the full styled site: the last version before the strip is restored (hero painting with the Seattle/Michigan toggle and a postcard-style card, frosted nav, project cards, About with the girl and dog, and the footer with the daydreaming girl). The plain trial is kept for reference in `docs/archive/plain-site/` (its home page, nav, footer and stylesheet) and `docs/archive/styled-site/` (the styled files as they were before the strip, plus the plain versions along the way). The `.plain` mode and its structural CSS are not in the live stylesheet any more.

## Watercolor imagery removed

At the owner's request the watercolor motifs are gone from the live site: the hero painting, the paint blooms, the footer waves and the painted characters. The headline card now sits on the plain page. This replaces what the Direction and Imagery sections below say about them. The old components are in `docs/archive/watercolor/`.

## Direction

The whole site should feel painted on one sheet of watercolor paper, not a pixel-art hero on top of a flat page. The hero's atmosphere carries through every section.

## Imagery

- Hero scenes: two watercolor paintings, `public/images/hero-watercolor-michigan.jpg` and `hero-watercolor-seattle.jpg` (about 1264x848), still switched by the Michigan grown / Seattle based toggle in `app/components/HeroScene.tsx`.
- Paint blooms: `app/components/PaintBlooms.tsx` scatters crops of the two paintings, alternating left and right down the page (the first one is on the left, clear of the girl), (`public/images/blooms/cloud-*.jpg`) behind the homepage content. They are feathered with a mask and blended with `mix-blend-mode: multiply`, so the paper color drops out and only paint remains.
- Footer waves: `public/images/blooms/waves.jpg`, faded up from the bottom of `SiteFooter.tsx`.
- No paper texture overlay: a full-page watercolor-paper texture (multiplied over everything) was tried and removed on request. The page is flat cream under the paint blooms; the paintings carry their own paper.
- Character: the watercolor girl (`public/images/characters/daydreaming-watercolor.jpg`, shown whole, multiplied into the page, edges softened by 4%) sits on the first project card. The home-page About section now has the watercolor girl with the dog (`ori-watercolor.jpg`, same treatment: multiplied, whole image, soft paper margin).
- Technique for any new painting: crop it, multiply it into the page, feather only the outer edge.

## Typography

Chosen: **Gallery wall**. Headings in Cormorant Garamond (600; its small x-height means headings are set larger than before, e.g. project titles `clamp(34px, 4.6vw, 48px)`), body and UI in Mulish. Unbounded stays on the name in the nav pill only. Loaded in `app/layout.tsx`; tokens `--font-serif` and `--font-body` in `globals.css`. Retired and not to be reused: Newsreader and Source Sans 3 (this system's predecessors), Gloock, Fraunces, Inter, Array, Khand, Bricolage Grotesque, Figtree.

## Color

**Warm Lavender** (Lavender Field, warmed to match the paintings, whose sky is peach, pink and rose, not cool white). Tokens in `globals.css`; the old names are kept, so `teal` and `teal-deep` mean violet.

| Token | Hex | Use |
| --- | --- | --- |
| `page` | `#fff9f4` | Page background: warm cream |
| `card` / `fade` | `#fcefe7` | Postcards, hero card: peach-cream |
| `deep` | `#2d2330` | Text and ink lines |
| `plum` / `teal-deep` | `#61457f` | Primary violet: stamps, links, section bars |
| `teal` | `#75549a` | Lighter violet accents |
| `dusk` | `#8a5fa0` | Link hover |
| `accent` | `#b0527a` | Rose: the date stamp on postcards |
| `coral` | `#e59ab4` | Pink fill: the nav Contact button |
| `sand` | `#f7e3d8` | Light hover fills |
| `line` | `#ead9cd` | Borders and dashed dividers |
| `muted` | `#6c5b62` | Secondary text |

Shadows are warm rose-brown (`rgb(120 60 70 / …)`), not violet. Washes kept from the paintings: lavender `#cfc3ea`, blush `#f3cfdc`, gold `#d9b25f`. Before this warm shift the stylesheet is saved in `docs/archive/globals-pre-warm.css`, and the projects data in `docs/archive/projects-pre-warm.ts`.

**Project thumbnails** are softened to the same palette: the Commit2Fit panel gradient is peach to rose to lilac (`#fbe4d2, #f5c7ba, #d3bde0`, in `projects.ts`), the Uber panel behind the phone is a peach-to-lilac wash (in `page.tsx`), and the Blue Origin picture has a filter (`saturate .72, sepia .2, brightness 1.1, contrast .9`) plus a soft-light peach and lilac tint.

Project-specific colors inside the case studies (diagram themes, persona cards) were left as they were.

## Buttons

Clean rounded rectangles (`rounded-control`, 8px), a 1.5px `deep` outline, no shadow, Mulish 16px bold. Primary is filled violet with white text (hover: dark ink); secondary is the outline alone (hover: a blush tint). The nav "Contact" button is the same style at 15px. The earlier hand-drawn wobbly outline was removed in the final review. Defined in `app/components/ui.ts` (`btn`, `btnPrimary`, `btnSecondary`).

## Case-study cards

Chosen: **postcard**. Each home-page card is one sheet of cream stock (`#fbf1de`, 1px `line` border, soft shadow) with the picture on one half and the message on the other, a dashed divider between them, and a dotted coral stamp showing the project length (parsed from `role` in `projects.ts`). Halves still alternate sides. The glass style is no longer used on the home page.

## Pills

Chosen: **rubber stamp** (replaced the hand-drawn outline). Bold tracked capitals at 13px in a 2px border with a 1px outer ring, each pressed a little off-level (`.stamp` in `globals.css`, `pill` in `ui.ts`). The ink is made uneven by an SVG filter, `#stamp-ink` in `layout.tsx`: slow noise thins the ink in patches, fast noise adds specks and roughens the edges. Keep it mild so the text stays readable. Status pills keep a tone-colored ink (`STATUS_TONE` in `page.tsx`). Used on the home-page cards and the case-study header tags.

## Phones

Below 400px the nav name and Contact shrink, and below 360px the gaps shrink again (checked at 375, 320, and 768 for the toggle and nav). The hero toggle's stamps are smaller on phones. All `.stamp` pills are smaller below 640px so two or three share a row.

## Hero size and crop

The hero is exactly one screen tall (`h-svh`, at least 520px). On desktop the painting sits 60% of the way down its crop (`object-position: 50% 60%`, and the flip transition canvas uses the same anchor): most of the cropping comes off the top, a little off the bottom. This was measured from the view the owner picked (lighthouse tip about 26% of the way down the screen). Phones keep their own horizontal focus per scene. The bottom 10% fades into the page.

## Seams

The hero painting fades into the page with a mask on the image (`HERO_FADE` in `HeroScene.tsx`), not an opaque overlay, so the paper grain and blooms run unbroken underneath. Character paintings are lightened a touch (`brightness(1.07) contrast(1.04)`) and feathered on the paper margin so their paper matches the page.

## Simplified (Step 1)

Direction: a clean, confident, recruiter-friendly portfolio with a painted hero and watercolor kept to two quiet accents (the paint blooms and the watercolor girls). Removed in this pass: rubber-stamp tags, the date stamp on cards, the gold sparkle headings (`Sparkles.tsx` is kept, unused), the dashed postcard borders, and the stamp toggle.

- **Tags** (`.tag`, `pill` in `ui.ts`): small outline pills, 13.5px, normal capitalization. Status tags keep a tone color (`STATUS_TONE` in `page.tsx`).
- **Section headings:** plain Cormorant, left-aligned, `clamp(34px, 4.6vw, 48px)`.
- **Project cards:** cream `card` stock, thin `line` border, picture on one half, text on the other, a thin solid divider, soft shadow. No stamp.
- **Hero card:** cream card with a thin border and soft shadow, "Previously @" logo row, two hand-drawn buttons. No dashed inner border.
- **Hero toggle:** a two-option switch in one rounded container: both places always visible with a radio dot, the chosen one filled violet.
- **Nav:** minimal ink (see below), a paper strip once scrolled, light over dark headers.
- Archived pre-simplify copies of some files are in `docs/archive/pre-simplify/` (`.txt`). The home page copy was overwritten by mistake and is not there.

## Foundation (Step 2)

- **Type scale** (tokens in `@theme`): `text-display` `clamp(36px, 5vw, 60px)` (page titles), `text-h2` `clamp(32px, 4vw, 44px)` (section headings), `text-h3` `clamp(28px, 3.2vw, 38px)` (card and sub-section titles). Body 18px, small text 15px, tags 13.5px. The hero headline keeps its own viewport-height scaling. Case-study pages still use their own sizes (Step 5).
- **One card surface** (`surface` in `ui.ts`): `rounded-card` (16px), thin `line` border, `card` fill, `shadow-surface` (`0 8px 24px rgb(120 60 70 / 0.12)`). Used by the hero card, project cards and About skill cards.
- **Spacing rhythm:** sections are 96px apart (`py-24`), headings sit 40px above content (`mb-10`), cards 32px apart (`gap-8`).
- **The gap after the hero** is closed: the first-card girl is smaller (170px, 200px on wide screens) and the work section's top padding is 96px (128px wide) instead of 200–250px.

## Hero (Step 3)

Reading order inside the hero card: **headline**, then **two buttons**, then a **quiet credibility row**. The "Selected work" button is now the primary action, filled violet with white text; "Get in touch" is the outline alone. This applies site-wide (`btnPrimary` / `btnSecondary` in `ui.ts`): the footer's "Say hello" and the About page's "Get in touch" are primary, "Learn more" and "Resume" are secondary. The "Previously @" row sits under the buttons behind a thin divider, in muted 15px text with grey logos (P&G, Zimmer Biomet, Blue Origin at 80% opacity; color returns on hover). It is shown on phones too, where the logos wrap onto a second line.

## Project cards (Step 4)

Every project card is built the same way: the picture panel is always on the left (7 of 12 columns) and the text on the right (5), no more alternating sides. All three picture panels share one soft peach-to-lilac wash (`WASH` in `page.tsx`) and at least 320px of height. Real work sits in the wash: the Uber and Commit2Fit phone mockups sit directly on it, and Blue Origin's render is inset with rounded corners and the shared shadow, softened with a warm filter. Each card ends with a one-line result under the summary (`result` in `projects.ts`, a rose rule on its left). The result lines use only facts already in the case studies and should be confirmed by the owner:
- Blue Origin: "Zero production downtime at launch, about 1,000 users today."
- Uber: "Nine riders tested; five findings, rated by severity, presented to Uber's Rendezvous team."
- Commit2Fit: "A concept for the 30–50% of adults who stop their at-home therapy routines."

Serif text uses lining numerals (`font-variant-numeric: lining-nums`), because Cormorant's old-style "2" made "Commit2Fit" read as "Commitz Fit".

## Carried through (Step 5)

- **Case studies** use the same foundation as the home page. `glass` in `ui.ts` is now the same card surface as `surface` (cream stock, thin warm border, one soft shadow), so every card on every page matches. Headings use the scale tokens: `text-display` (page titles), `text-h2` (section headings), `text-h3`, and a new smaller `text-h4` (`clamp(20px, 2.4vw, 26px)`) for sub-headings, replacing about two dozen one-off sizes.
- **Uber keeps its black-and-white "Base" theme** for content colors, but its cards are plain white with a light grey line and no shadow (`[data-theme="base"]` in `globals.css`), and the page behind it is the shared warm cream.
- **Tablets:** the home page project cards stack (picture above text) below the `lg` breakpoint (1024px) instead of squeezing two columns at 768px.
- Checked at 1440px, 768px and 375px: homepage, About, Blue Origin, Uber and Commit2Fit; no sideways scrolling.

## About page

The page sits on the same graph paper as the home page. The side column holds six overlapping polaroids (`app/components/PinnedPhotos.tsx`), each with its own pushpin shape in the site colors (heart, blueberry, flower, airplane, American flag, potted plant; `PushPins.tsx`); hovering, tapping or tabbing to one brings it to the front and shows its caption. No corkboard.

## Taped notes

The tilted, taped notes (case studies, including Blue Origin's NDA statement in coral, and About skills) have a soft shadow and a small lifted corner on the bottom edge, alternating ends and sizes (`TapedNote` in `app/components/case-study/blocks.tsx`).

## Case study section edges

An overlapping section shows only a thin line and a very faint shadow along its top, across the content column, with nothing down its sides (`app/components/case-study/Sheet.tsx`).

## Still pixel art (to be replaced or restyled)

- Project thumbnails and case-study hero images (`*/hero-grid.jpg` and the card decks).
- The split-flap hero transition is unchanged.

## Cursor

The browser's default cursor for now. The old pixel arrow (`public/cursors/arrow.png`) and the parchment "View" label that followed the pointer over project cards (`app/components/CursorLabel.tsx`, `data-cursor-label` attributes) are unused but kept. Cursor options were explored on `/design-options-4.html`, `-5.html` and `-6.html`; none chosen yet.

## Girl and frosted glass (after the review)

- **The daydreaming girl lives in the footer**, on the right of "Let's work together." (hidden on phones), sitting on the wave tops. She is no longer above the first project card, which also removed the extra top padding in the work section (now plain `py-24`). The girl with the dog stays in the home About section.
- **Frosted glass, tried on the nav and the hero toggle only:** the nav's scroll strip (`.nav-paper`) and the Seattle/Michigan switch are translucent white (`bg-white/35`) with a strong backdrop blur and saturation, a thin white border, an inner top highlight and a soft warm shadow. Backdrop blur renders the same in all browsers; a true refracting "liquid glass" was deliberately not used (Safari-only, and out of character with the paper-and-paint look). To go back, the previous files are in `docs/archive/pre-simplify/` (`SiteNav-before-frosted.tsx.txt`, `HeroScene-before-frosted.tsx.txt`).

## Case-study section list

The home page title reads "Liz Stolnicki (Overbeek) — UX & product designer" so searches for either name find it; the owner wants "Overbeek" nowhere in the page content, and link previews and other pages leave it out.

The home and About footers open with the invitation to get in touch over the owner's lighthouse drawing (`public/images/footer/lighthouse.webp`, trimmed from the 11:00 November 30, 2026 art; `SiteFooter invite`). The water meets both edges of the page and the pier the right one; the drawing is multiplied into the graph paper. From 768px up the text is centered vertically between the top of the lighthouse and the top of the water; on phones the drawing follows the text. Past 1500px wide the drawing stops growing and `water.webp` (its own leftmost water beside a mirrored copy) carries the water to the left edge.

Search and sharing: the browser and search icon is the black "LS" monogram (`app/favicon.ico`, `icon.svg`, `apple-icon.png`, and a 192px white-backed `icon1.png`, since Google does not list SVG). The home page offers screenshots of its own header as its picture (`public/images/share/`: wide for link previews, square for search thumbnails); remake them if the header changes.

Every page opens at its top, by any link or the browser's back and forward buttons (`ScrollToTop`); the case study "Back" link points at `/`. Links to a part of a page, such as Work and Contact, go straight to it. `<html data-scroll-behavior="smooth">` is required: without it Next animates its own scrolling between pages, which slid the About page down to the bottom.

The list beside each case study (a Back link and the sections) no longer has a pixel marker next to the current section (the dumbbell, the rocket and the car were removed). The current section is shown by bold text and a violet rule only. The previous version is in `docs/archive/components/CaseTracker.tsx.txt`.

## No hero toggle

The Seattle/Michigan toggle and the split-flap transition between the two paintings were removed on request. The hero is now just the Michigan lighthouse painting (`HeroScene.tsx`, a simple component with no client code). The Seattle painting is kept in `docs/archive/pixel-art/hero-watercolor-seattle.jpg` and the old component, with the WebGL transition and the toggle, in `docs/archive/components/HeroScene-with-toggle.tsx.txt`. Earlier sections of this document that mention the toggle describe the version before this change.

## Archive and cleanup

Everything superseded is kept in `docs/archive/`, outside the site: the pixel-era design doc and stylesheets, earlier stylesheet and project-data versions, `design-options/` (seven preview pages for fonts, buttons, pills, cards, palettes, toggles, cursors and the hero card), `pixel-art/` (the old hero paintings' pixel predecessors, the moon logo, the pixel characters and the pixel cursor), and `components/` (`Sparkles.tsx`, `CursorLabel.tsx`). Code copies there have a `.txt` extension so they are not compiled. The Next.js unused font files in `app/fonts/` were left in place.

## Avoid

- Hard, blocky pixel shadows and pixel display fonts.
- A purple header bar.
- Heavy edge fades that crop a painting: show the whole image.
