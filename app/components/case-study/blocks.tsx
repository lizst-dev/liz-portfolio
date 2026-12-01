import Image from "next/image";
import { PhoneSequence } from "../PhoneSequence";
import { ZoomImage } from "../ZoomImage";
import { glass, pill } from "../ui";
import { type Feature, type Profile, type Section } from "../../data/projects";
import { Rich } from "./basics";
import { Acronyms } from "../Acronyms";
import { LIFT, PhotoRow, Pic } from "./figures";

/** The pinned-note collage: each note's tilt (degrees), how much of its tone is mixed into the paper (%), and which
    end of its bottom edge has lifted, by how many pixels. */
const PINS = [
  { tilt: -2, mix: 30, peel: { left: false, size: 26 } },
  { tilt: -1, mix: 28, peel: { left: true, size: 22 } },
  { tilt: 1.5, mix: 24, peel: { left: true, size: 28 } },
  { tilt: -2, mix: 26, peel: { left: false, size: 20 } },
  { tilt: 1, mix: 28, peel: { left: false, size: 24 } },
  { tilt: -1.5, mix: 30, peel: { left: true, size: 25 } },
];

/** Staggered starting heights for the three columns. */
const PIN_COLUMNS = ["", "sm:pt-9", "sm:pt-3"];

/** One tilted note in a tint of `tone`, held up by a strip of tape. Its place in the set (`index`) decides the tilt. */
export function TapedNote({ index, tone, children }: { index: number; tone?: string; children: React.ReactNode }) {
  const pin = PINS[index % PINS.length];
  const paper = `color-mix(in srgb, ${tone} ${pin.mix}%, #fdfdfb)`;
  const s = pin.peel.size;
  return (
    <div
      style={{ order: index, rotate: `${pin.tilt}deg` }}
      className="reveal relative isolate mx-[5px] flex flex-col gap-3 px-5 pb-6 pt-[30px]"
    >
      {/* The paper and its shadow sit behind the words. A lifted corner is the paper cut away along a crease, with the
          underside curling back over it; a left-hand corner is the right-hand one mirrored. */}
      <span aria-hidden="true" className={`absolute inset-0 -z-10 [filter:drop-shadow(0_1px_1px_rgb(16_35_47/0.12))_drop-shadow(0_5px_8px_rgb(16_35_47/0.11))] ${pin.peel.left ? "-scale-x-100" : ""}`}>
        <span
          style={{ background: paper, clipPath: `polygon(0 0, 100% 0, 100% calc(100% - ${s}px), calc(100% - ${s}px) 100%, 0 100%)` }}
          className="absolute inset-0 rounded-md"
        />
        <span className="absolute bottom-0 right-0 [filter:drop-shadow(-1px_-1px_2px_rgb(16_35_47/0.16))]">
          <span
            style={{
              width: s,
              height: s,
              // From one end of the crease, round the softly curled tip, to the other end
              clipPath: `path("M0 ${s}C${s * 0.16} ${s * 0.7} ${s * 0.14} ${s * 0.42} ${s * 0.12} ${s * 0.22}Q${s * 0.12} ${s * 0.12} ${s * 0.22} ${s * 0.12}C${s * 0.42} ${s * 0.14} ${s * 0.7} ${s * 0.16} ${s} 0Z")`,
              background: `linear-gradient(135deg, color-mix(in srgb, ${paper} 55%, white) 20%, ${paper} 44%, color-mix(in srgb, ${paper} 90%, #10232f) 50%)`,
            }}
            className="block"
          />
        </span>
      </span>
      <span aria-hidden="true" style={{ background: tone }} className="absolute -top-[9px] left-1/2 h-[22px] w-[72px] -translate-x-1/2 opacity-55" />
      {children}
    </div>
  );
}

/** Staggered columns of tilted notes with a strip of tape: three, or two when the notes don't divide by three. On phones they stack in their listed order. */
export function PinnedCards({ cards }: { cards: NonNullable<Section["cards"]> }) {
  const columns = PIN_COLUMNS.slice(0, cards.length % 3 === 0 ? 3 : 2);
  return (
    <div className="flex flex-col gap-7 pt-2 sm:flex-row sm:items-start sm:gap-4">
      {columns.map((offset, col) => (
        <div key={col} className={`contents sm:flex sm:min-w-0 sm:flex-1 sm:flex-col sm:gap-[26px] ${offset}`}>
          {cards.map((c, i) => {
            if (i % columns.length !== col) return null;
            return (
              <TapedNote key={c.title ?? c.text} index={i} tone={c.tone}>
                {c.icon && (
                  <Image src={c.icon.src} alt={c.icon.alt} width={c.icon.width} height={c.icon.height} quality={90} sizes="112px" className="mx-auto size-24 sm:size-28" />
                )}
                {c.title && <h3 className="font-body font-semibold text-h4 leading-[1.15]"><Acronyms>{c.title}</Acronyms></h3>}
                {c.text.split("\n").map((line) => (
                  // The need sits in a pale inset box, so it stands out from the role.
                  // A note with no title is a single line, set larger.
                  <p key={line} className={`${c.title ? "text-[16px] leading-snug" : "text-h4 font-semibold leading-[1.3]"} ${line.startsWith("**Need:**") ? "rounded-[14px] bg-white/70 p-3.5" : ""}`}>
                    <Rich>{line}</Rich>
                  </p>
                ))}
                {c.solution && (
                  <p className="rounded-[14px] bg-white/70 p-3.5 text-[16px] leading-snug">
                    <span className="mb-1 block font-bold text-teal-deep">Solution:</span>
                    <Rich>{c.solution}</Rich>
                  </p>
                )}
              </TapedNote>
            );
          })}
        </div>
      ))}
    </div>
  );
}

/** A user archetype, ruled like the project cards: a numbered header, the illustration and name on pale blue, then the needs and behaviors side by side. */
export function ProfileView({ profile, number }: { profile: Profile; number: number }) {
  return (
    <article className="reveal overflow-hidden rounded-card border-2 border-teal-deep bg-white">
      <p className="label border-b-2 border-teal-deep px-5 py-2.5 !text-[11px]">User archetype {String(number).padStart(2, "0")}</p>
      <div className="flex items-center gap-4 border-b-2 border-teal-deep bg-[#dcebf5] px-5 py-3">
        {/* The drawing is a circle on a white square: clip to the circle, a hair inside its edge so no white shows */}
        <span className="block size-20 shrink-0 overflow-hidden rounded-full">
          <Image
            src={profile.image.src}
            alt={profile.image.alt}
            width={profile.image.width}
            height={profile.image.height}
            sizes="80px"
            className="size-full scale-[1.02] object-cover"
          />
        </span>
        <h3 className="font-heading text-[28px] font-extrabold leading-tight">{profile.title}</h3>
      </div>
      <div className="grid sm:grid-cols-2">
        {profile.groups.map((g, n) => (
          <div key={g.label} className={`px-5 py-4 ${n ? "border-t border-line sm:border-l sm:border-t-0" : ""}`}>
            <p className="label mb-2 !text-[11px] text-muted">{g.label.replace(/:$/, "")}</p>
            <ul className="list-disc space-y-1.5 pl-4 text-[15px] leading-snug marker:text-teal">
              {g.items.map((i) => <li key={i}><Rich>{i}</Rich></li>)}
            </ul>
          </div>
        ))}
      </div>
    </article>
  );
}

export function FeatureView({ feature, flip }: { feature: Feature; flip: boolean }) {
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

export function StatCards({ stats, pills }: { stats: NonNullable<Section["stats"]>; pills?: string[] }) {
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

/** Whether a #rrggbb color is dark enough to need white lettering. */
const isDark = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b < 128;
};

export function ImageCards({ cards }: { cards: NonNullable<Section["imageCards"]> }) {
  return (
    <div className="space-y-5">
      {cards.map((c) => (
        <div key={c.text} className="reveal space-y-4">
          {c.large ? (
            <h3 className="text-balance text-center font-heading font-extrabold text-h3 leading-[1.15] tracking-[-0.02em]"><Rich>{c.text}</Rich></h3>
          ) : (
            <h3 className="font-body font-semibold text-h4 leading-[1.2]"><Rich>{c.text}</Rich></h3>
          )}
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
          {c.faces && (
            // The two sides of the card, leaning a little apart
            <div className="grid gap-6 px-2 py-2 sm:grid-cols-2">
              {c.faces.map((f, n) => (
                <div key={f.label} style={{ "--tone": f.tone } as React.CSSProperties} className={`overflow-hidden rounded-card border-2 border-teal-deep bg-white ${n % 2 ? "sm:rotate-2" : "sm:-rotate-2"}`}>
                  {/* Dark tones take white lettering, light ones the ink, so both stay readable */}
                  <p style={{ color: isDark(f.tone) ? "#fff" : "var(--color-deep)" }} className="label border-b-2 border-teal-deep bg-[var(--tone)] px-5 py-2 !text-[12px]">{f.label}</p>
                  <div className="px-5 py-4">
                    <h3 className="mb-2 text-[20px] font-bold leading-snug">{f.title}</h3>
                    <ul className="list-disc space-y-1 pl-5 text-[16px] leading-snug marker:text-teal">
                      {f.points.map((p) => <li key={p}><Rich>{p}</Rich></li>)}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}
          {c.summary && <p className="rounded-card bg-sand px-5 py-4 text-[17px] leading-snug"><Rich>{c.summary}</Rich></p>}
        </div>
      ))}
    </div>
  );
}

export function ResearchPlan({ plan }: { plan: NonNullable<Section["plan"]> }) {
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

export function Stages({ stages }: { stages: NonNullable<Section["stages"]> }) {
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
export function ResearchProcess({ research }: { research: NonNullable<Section["research"]> }) {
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
export function Insights({ insights }: { insights: NonNullable<Section["insights"]> }) {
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
