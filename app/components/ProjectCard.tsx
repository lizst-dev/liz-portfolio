import Image from "next/image";
import Link from "next/link";
import { AnomalyTablet } from "./AnomalyTablet";
import { CardDeck } from "./CardDeck";
import { CardVideo } from "./CardVideo";
import { HoverVideo } from "./HoverVideo";
import { PHONE_SCREEN } from "./phone";
import { STATUS_TONE } from "./ui";
import type { projects } from "../data/projects";

type Project = (typeof projects)[number];

/** The owner's phone mockup, with its backdrop and screen made see-through; whatever is inside shows on the screen. */
function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative aspect-[667/1237] h-full max-h-[320px] shrink-0 [filter:drop-shadow(0_8px_12px_rgb(3_40_64/0.2))]">
      {children}
      <Image src="/images/phone-frame.png" alt="" fill sizes="180px" quality={90} className="pointer-events-none" />
    </div>
  );
}

/**
 * The picture half of a card: Blue Origin's tablet, Commit2Fit's phone and exercise cards, Uber's phone recording, or a
 * still image that fills the space. Phones are drawn a little small to suit the compact card.
 */
function Visual({ project: p }: { project: Project }) {
  if (p.homeTablet)
    return (
      <div className="relative size-full px-3 pb-7 pt-3">
        {/* A size container, so the tablet can be as big as fits both ways */}
        <div className="flex size-full items-center justify-center [container-type:size]">
          <AnomalyTablet label={p.homeTablet.alt} />
        </div>
        <p className="absolute bottom-2 left-3 text-[12px] leading-none text-muted">*Representation only</p>
      </div>
    );
  if (p.homeDeck)
    return (
      <div className="flex size-full items-center justify-center overflow-hidden p-4">
        <div className="shrink-0 scale-[0.7]">
          <CardDeck phone={p.homeDeck.phone} cards={p.homeDeck.cards} />
        </div>
      </div>
    );
  if (p.cardVideo)
    return (
      <div className="flex size-full items-center justify-center overflow-hidden p-4">
        <CardVideo {...p.cardVideo} hoverOnly />
      </div>
    );
  if (p.hoverVideo)
    return (
      <div className="flex size-full items-center justify-center p-3">
        <PhoneFrame>
          <HoverVideo {...p.hoverVideo} className={PHONE_SCREEN} />
        </PhoneFrame>
      </div>
    );
  if (p.heroImage)
    return (
      <div className="size-full p-4">
        <div className="relative size-full overflow-hidden rounded-[12px]">
          <Image src={p.heroImage.src} alt={p.heroImage.alt} fill quality={90} sizes="(min-width: 768px) 480px, 100vw" className="object-cover" style={{ objectPosition: p.heroImage.focus ?? "35% 50%" }} />
        </div>
      </div>
    );
  return (
    <div className="flex size-full items-center justify-center p-4">
      <span className="rounded-full bg-white px-4 py-1.5 text-[15px]">Project visual to come</span>
    </div>
  );
}

/**
 * A case study on the home page, ruled like a drawing sheet: a numbered header with the status, the picture beside the
 * summary (on its left, or its right with `cardFlip`), role and outcome in columns, and a "Read case study" bar. The whole card is the link, and it wiggles and
 * lifts on hover (see .lift-card).
 */
export function ProjectCard({ project: p, number }: { project: Project; number: number }) {
  return (
    <li className="lift-card group relative overflow-hidden rounded-card border-2 border-teal-deep bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-teal-deep px-5 py-2">
        <p className="label !text-[11px]">
          Project {String(number).padStart(2, "0")} / {p.tags[0]}
        </p>
        <p className={`rounded-full px-3 py-0.5 text-[13px] font-semibold ${STATUS_TONE[p.status.tone]}`}>{p.status.label}</p>
      </div>
      <div className="grid md:grid-cols-2">
        {/* The picture fills whatever height the text gives it, so a tall animation can't stretch the card */}
        <div className={`relative min-h-[270px] bg-sand ${p.cardFlip ? "md:order-last" : ""}`}>
          <div className="absolute inset-0">
            <Visual project={p} />
          </div>
        </div>
        <article className={`flex flex-col border-t-2 border-teal-deep md:border-t-0 ${p.cardFlip ? "md:border-r-2" : "md:border-l-2"}`}>
          <div className="flex-1 px-6 py-4">
            <h3 className="mb-1.5 font-heading text-[28px] font-extrabold leading-tight">
              <Link href={`/work/${p.slug}`} className="after:absolute after:inset-0 after:content-['']">
                {p.name}
              </Link>
            </h3>
            <p className="text-[15px] leading-normal">{p.cardSummary}</p>
          </div>
          <dl className="grid border-t border-line sm:grid-cols-2">
            <div className="px-6 py-3 sm:border-r sm:border-line">
              <dt className="label mb-0.5 !text-[11px] text-muted">Role</dt>
              <dd className="text-[14px] font-semibold leading-snug">{p.role.split(" · ")[0]}</dd>
            </div>
            <div className="border-t border-line px-6 py-3 sm:border-t-0">
              <dt className="label mb-0.5 !text-[11px] text-muted">{p.resultLabel ?? "Outcome"}</dt>
              <dd className="text-[14px] font-semibold leading-snug">{p.result}</dd>
            </div>
          </dl>
          <p aria-hidden="true" className="border-t-2 border-teal-deep bg-teal-deep px-6 py-2.5 text-[15px] font-bold text-white">
            Read case study →
          </p>
        </article>
      </div>
    </li>
  );
}
