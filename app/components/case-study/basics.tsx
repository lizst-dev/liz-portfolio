import { Acronyms } from "../Acronyms";
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Renders `**double-asterisk**` words as bold; any other text is shown as is. */
export function Rich({ children }: { children: string }) {
  return (
    <>
      {children.split("**").map((part, i) =>
        i % 2 ? (
          <strong key={i} className="font-bold"><Acronyms>{part}</Acronyms></strong>
        ) : (
          <Acronyms key={i}>{part}</Acronyms>
        ),
      )}
    </>
  );
}

/** Labeled stand-in for an image, animation, diagram, or chart. */
export function Media({ label, hero = false, short = false }: { label: string; hero?: boolean; short?: boolean }) {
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
        <p className="mb-2 inline-block rounded-full border border-line bg-white/70 px-3 py-0.5 text-caption font-bold">
          {kind} placeholder
        </p>
        <p className="text-body">{text}</p>
      </div>
    </div>
  );
}

/** A smaller placeholder for a finding's side image: portrait for screenshots, square otherwise. */
export function SidePlaceholder({ label }: { label: string }) {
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
        <p className="mb-2 inline-block rounded-full border border-line bg-white/70 px-3 py-0.5 text-caption font-bold">{kind} placeholder</p>
        <p className="text-small leading-snug">{text}</p>
      </div>
    </div>
  );
}

// Speech bubbles use the periwinkles from the header illustration: flat colors, rounded shapes, soft shadows.
const BUBBLE_TONES = [
  { from: "#e3eae0", to: "#ccd8c7" }, // pale sage
  { from: "#d7e3ea", to: "#c0d1dc" }, // pale navy
  { from: "#fcdbd5", to: "#f9c6be" }, // pale coral
];

export function Bubble({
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
      className={`bubble relative rounded-[28px] px-7 py-5 text-body leading-snug text-[var(--bubble-text,#10232f)] ${lift ? "transition-[transform,box-shadow] duration-200 hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0" : ""} ${className}`}
    >
      {children}
      {/* Comic-style tail, the same color as the bubble's lower edge so it reads as one shape. */}
      <svg aria-hidden="true" viewBox="0 0 26 17" className="absolute left-8 top-full -mt-px h-[17px] w-[26px] overflow-visible">
        <path d="M0 0H25C17 3 10 9 2 16C3.5 10 1 4 0 0Z" fill={`var(--bubble-to, ${t.to})`} />
      </svg>
    </div>
  );
}

export const SEVERITY_TONE = { Low: "var(--sev-low, #b4c4ae)", Medium: "var(--sev-med, #fbc3ba)", High: "var(--sev-high, #f87666)" } as const;

/** A severity rating: a colored pill inside a ring of the same color. Used wherever a rating appears. */
export function SeverityBadge({ level, label }: { level: keyof typeof SEVERITY_TONE; label?: string }) {
  const tone = SEVERITY_TONE[level];
  return (
    <span style={{ borderColor: tone }} className="inline-flex rounded-[14px] border-2 p-[3px] align-middle">
      <span style={{ background: tone }} className="rounded-full px-4 py-0.5 text-small leading-tight">
        {label ?? level}
      </span>
    </span>
  );
}

export function SpeechBubble({ text, by }: { text: string; by: string }) {
  return (
    <div className="reveal relative pb-5">
      <Bubble tone={0} lift className="z-10 w-full max-w-[640px]">
        <p>“<Rich>{text}</Rich>”</p>
        <p className="mt-2 text-small font-bold">{`– ${by}`}</p>
      </Bubble>
    </div>
  );
}

export function Quote({ text, by }: { text: string; by: string }) {
  return (
    <blockquote className="reveal border-l-4 border-teal pl-5">
      <p className="font-body text-h4">“<Rich>{text}</Rich>”</p>
      <footer className="mt-2 text-small font-bold">{by}</footer>
    </blockquote>
  );
}

/** Section names are in Title Case for the side list; as a label above a title they read in sentence case. */
export const sentenceCase = (name: string) => name.charAt(0) + name.slice(1).toLowerCase();
