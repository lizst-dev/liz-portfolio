import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "../components/SiteFooter";
import { SiteNav } from "../components/SiteNav";
import { ScrollToTop } from "../components/ScrollToTop";
import {
  btnPrimary,
  btnSecondary,
  EMAIL,
  RESUME,
  surface,
} from "../components/ui";

export const metadata: Metadata = {
  title: "About — Liz Stolnicki",
  description:
    "My path to UX came through my engineering background: several years as a Mechanical and Additive Manufacturing Process Engineer in the medical device and aerospace industry.",
};

const skills = [
  {
    label: "Design",
    items: [
      "UX / Product Design",
      "Systems Design",
      "Information Architecture",
      "Interaction Design",
      "Prototyping",
    ],
  },
  {
    label: "Research",
    items: [
      "User Interviews",
      "Usability Testing",
      "Requirements Definition",
      "Affinity Mapping",
      "Stakeholder Research",
    ],
  },
  {
    label: "Technical",
    items: [
      "React / HTML / CSS",
      "Supabase / Databricks",
      "API Integrations",
      "Secure Touchpoints / Data Storage",
      "Relational DBs / Automations",
      "Project Management",
    ],
  },
  {
    label: "Additional Tools",
    items: [
      "Jira",
      "Confluence",
      "Figma",
      "Google / MS Suites",
      "Tableau",
      "Airtable / Baserow",
      "AutoDesk Inventor",
      "Adobe Illustrator",
      "3D CAD (SolidWorks, Creo)",
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      <ScrollToTop />
      <SiteNav />
      <main id="top" className="relative mx-auto max-w-page px-6 pb-24 pt-32">
        <div className="grid gap-12 md:grid-cols-[1fr_340px] md:items-start">
          <div className="max-w-[680px]">
            <h1 className="mb-6 font-heading font-extrabold text-display">
              Hi! I’m Liz :)
            </h1>
            <div className="space-y-8">
              <section>
                <h2 className="mb-3 font-heading font-extrabold text-h3">
                  Mechanical Engineering → UX Design
                </h2>
                <p>
                  My path to UX came through my engineering background. I spent
                  several years as a Mechanical Engineer in the medical device and aerospace industries,
                  working on complex systems. Designing at Blue Origin led me to my formal
                  education in the UX design space, and I am excited to apply my engineering background
                  to UX.
                </p>
              </section>
              <section>
                <h2 className="mb-3 font-heading font-extrabold text-h3">
                  Driven by being the user
                </h2>
                <p>
                  I&apos;m currently completing my UX education at the
                  University of Washington in the Human Centered Design &amp;
                  Engineering (HCDE) Masters&apos; Program. I am driven by
                  knowing that I have been the user and understand the
                  frustrations. I&apos;ve stood on a loud factory floor trying
                  to log data through three browser tabs in gloves. I’ve been
                  looking for information on my health and don’t know where to
                  find it or how to apply the information I find. I know what it
                  costs when a system fails the people who depend on it. I also
                  know how to translate this understanding into developing
                  something better.
                </p>
              </section>
              <section>
                <h2 className="mb-3 font-heading font-extrabold text-h3">
                  Complex systems are super exciting
                </h2>
                <p>
                  I love challenging myself and working within mobile and web
                  application development, especially with complex systems. I am
                  so intrigued by products where the stakes are real, the user
                  needs are layered, and the design decisions have downstream
                  impact. I&apos;m drawn to B2B and enterprise contexts, health
                  and wellness, and anywhere that dense information needs to
                  become something a person can actually digest and practically
                  use. I&apos;m looking for work where I can stay, grow, and
                  contribute to work that matters over time.
                </p>
              </section>
              <section>
                <h2 className="mb-3 font-heading font-extrabold text-h3">
                  I love a hobby
                </h2>
                <p>
                  Outside of work, I&apos;m interested in baking, biomechanics,
                  sports performance (especially the Olympics!!), knitting,
                  drawing, reading, and the intersection of data and physical
                  wellbeing. I also love my dog, exploring the PNW with my
                  husband, and traveling the world for the best food.
                </p>
              </section>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[340px] rotate-[1.2deg] border border-line bg-white p-3 pb-9 shadow-[0_14px_28px_rgb(3_40_64/0.14)] md:mx-0 md:self-start">
            <Image
              src="/images/about-walk.jpg"
              alt="Pixel art of Liz and a partner walking hand in hand through a wildflower meadow with snowy mountains behind them"
              width={896}
              height={1195}
              quality={90}
              sizes="(min-width: 768px) 340px, 100vw"
              className="h-auto w-full"
            />
          </div>
        </div>

        <section aria-labelledby="skills-h" className="mt-20">
          <h2 id="skills-h" className="mb-10 font-heading font-extrabold text-h2">
            Skills
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {skills.map((s) => (
              <div key={s.label} className={`${surface} p-6`}>
                <h3 className="mb-3 border-b border-line pb-2 font-heading font-extrabold text-h3">
                  {s.label}
                </h3>
                <ul className="space-y-1">
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="shy-h" className="mt-16 max-w-[680px]">
          <h2
            id="shy-h"
            className="mb-4 font-heading font-extrabold text-h2"
          >
            Don’t be shy!
          </h2>
          <p className="mb-6">
            Interested in working together? Have you had the best meal of your life recently? 
            Want to just say hi? Reach out and I will be in touch shortly. I can’t wait to hear from you!
          </p>
          <div className="flex flex-wrap gap-4">
            <a href={`mailto:${EMAIL}`} className={btnPrimary}>
              Get in touch
            </a>
            <a
              href={RESUME}
              target="_blank"
              rel="noopener noreferrer"
              className={btnSecondary}
            >
              Resume
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
