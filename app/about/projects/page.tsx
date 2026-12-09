import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ScrollToTop } from "../../components/ScrollToTop";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteNav } from "../../components/SiteNav";

export const metadata: Metadata = {
  title: "Side projects — Liz Stolnicki",
  description: "More fun projects I’m working on.",
};

/** Projects without a full case study. `href` makes a card a link; a card without `image` or `summary` says they're to come. */
const sideProjects: { name: string; summary?: string; image?: { src: string; alt: string }; href?: string; linkText?: string }[] = [
  {
    name: "Allied Arts Foundation",
    summary: "A website redesign and style guide for a Seattle arts nonprofit.",
    image: { src: "/images/aaf/card.webp", alt: "The cover of the style guide in front of its color system and layout pages" },
    href: "/about/projects/allied-arts",
    linkText: "View project →",
  },
  { name: "Share a Meal, LLC" },
];

export default function SideProjectsPage() {
  return (
    <>
      <ScrollToTop />
      <SiteNav />
      <main id="top" data-graph-paper="" className="relative mx-auto max-w-page px-6 pb-20 pt-32">
        <Link href="/about" className="text-small font-bold underline underline-offset-4 hover:text-dusk">
          ← Back to About
        </Link>
        <h1 className="mb-10 mt-6 font-heading font-extrabold text-h2 text-teal-deep">
          More fun projects I’m working on
        </h1>
        {/* Small versions of the home page's case study cards. Only a card with somewhere to go lifts on hover. */}
        <ul className="grid max-w-[720px] gap-6 sm:grid-cols-2">
          {sideProjects.map((p, i) => (
            <li key={p.name} className={`relative flex flex-col overflow-hidden rounded-card border-2 border-teal-deep bg-white ${p.href ? "lift-card" : ""}`}>
              <p className="label border-b-2 border-teal-deep px-5 py-2">Side project {String(i + 1).padStart(2, "0")}</p>
              <div className="relative flex aspect-[16/9] items-center justify-center border-b-2 border-teal-deep bg-sand">
                {p.image ? (
                  <Image src={p.image.src} alt={p.image.alt} fill quality={90} sizes="(min-width: 640px) 360px, 100vw" className="object-cover" />
                ) : (
                  <span className="rounded-full bg-white px-4 py-1.5 text-small">Project visual to come</span>
                )}
              </div>
              <div className="flex-1 px-5 py-4">
                <h2 className="mb-1.5 font-heading font-extrabold text-h4">
                  {p.href ? (
                    <Link href={p.href} className="after:absolute after:inset-0 after:content-['']">{p.name}</Link>
                  ) : (
                    p.name
                  )}
                </h2>
                <p className="text-small leading-normal">{p.summary ?? "Details to come."}</p>
              </div>
              {p.href && (
                <p aria-hidden="true" className="border-t-2 border-teal-deep bg-teal-deep px-5 py-2.5 text-small font-bold text-white">
                  {p.linkText}
                </p>
              )}
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
