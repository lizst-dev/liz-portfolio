import type { Metadata } from "next";
import Link from "next/link";
import { TapedNote } from "../components/case-study/blocks";
import { PinnedPhotos } from "../components/PinnedPhotos";
import { SiteFooter } from "../components/SiteFooter";
import { SiteNav } from "../components/SiteNav";
import { ScrollToTop } from "../components/ScrollToTop";

export const metadata: Metadata = {
  title: "About — Liz Stolnicki",
  description:
    "Although I always wanted to go into a creative field, it took a little longer for me to get here. I spent several years as a Mechanical Engineer, working as a Project Manager and Engineer in consumer product, medical device, and aerospace industries.",
};

/** Each group is a taped note, in the same colors as the notes in the case studies. */
const skills = [
  {
    label: "Design",
    tone: "#033f63",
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
    tone: "#f87666",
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
    tone: "#7d4e57",
    items: [
      "React (beginner) / HTML / CSS",
      "API Integrations",
      "Secure Touchpoints / Data Storage",
      "Relational DBs / Automations",
      "Project Management",
    ],
  },
  {
    label: "Additional Tools",
    tone: "#6c8a60",
    items: [
      "Figma / Figma Make",
      "Claude / Claude Code",
      "Jira / Confluence",
      "Tableau / Power BI",
      "Airtable / Baserow",
      "AutoDesk Inventor",
      "Adobe Illustrator",
      "3D CAD (SolidWorks, Creo)",
      "Google / MS Suites",
    ],
  },
];

const STAGGER = ["", "sm:mt-9", "lg:mt-3", "sm:mt-9 lg:mt-6"];

export default function AboutPage() {
  return (
    <>
      <ScrollToTop />
      <SiteNav />
      <main id="top" data-graph-paper="" className="relative mx-auto max-w-page px-6 pb-14 pt-32">
        <div className="grid gap-12 md:grid-cols-[1fr_300px] md:items-start lg:grid-cols-[1fr_400px]">
          <div className="max-w-[680px]">
            <h1 className="mb-10 font-heading font-extrabold text-display text-teal-deep">
              Hey! I’m so glad you’re here.
            </h1>
            <h2 className="mb-6 font-heading font-extrabold text-h2">
              
            </h2>
            <div className="space-y-8">
              <section>
                <h3 className="mb-3 font-heading font-extrabold text-h3 text-accent">
                  Mechanical Engineering → UX Design
                </h3>
                <p>
                  Although I always wanted to go into a creative field, it took a little longer for me to get here. I spent several years as a Mechanical Engineer, working as a Project Manager and Engineer in consumer product, medical device, and aerospace industries. I decided to formally pursue UX through the HCDE Masters program at UW after I designed a new manufacturing software at Blue Origin and realized how much I missed the creative process.
                </p>
              </section>
              <section>
                <h3 className="mb-3 font-heading font-extrabold text-h3 text-[#c25244]">
                  I like the complex &amp; being the user
                </h3>
                <p>
                  I love working on systems where I have a unique perspective as the user and the designer. Working on enterprise systems design was so fun to me, but I also have an interest in B2C solutions.
                </p>
              </section>
              <section>
                <h3 className="mb-3 font-heading font-extrabold text-h3 text-[#6c8a60]">
                  Outside of work, I love a hobby
                </h3>
                <p>
                  For someone so interested in technology design, I spend a lot of my free time offline. I love hiking my way through the national parks, playing volleyball, testing out new baking recipes, knitting, reading, and getting a little too invested in the NFL &amp; the Olympics (Go Lions! Go Seahawks! Go Team USA!). I also love my dog, exploring the PNW with my husband, and traveling the world for the best food.
                </p>
                <p className="mt-4">
                  I am also so interested in biomechanics, sports performance, and biometrics. I have volunteered in the past with organizations supporting the intersection of all these with para-athletes. I’m always on the lookout for new orgs to work with and would love new connections in this space!
                </p>
              </section>
            </div>
          </div>
          <PinnedPhotos className="mx-auto md:mx-0" />
        </div>

        <section aria-labelledby="skills-h" className="mt-20">
          <h2 id="skills-h" className="mb-10 font-heading font-extrabold text-h2 text-teal-deep">
            Skills
          </h2>
          <div className="grid items-start gap-x-4 gap-y-7 pt-2 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((s, i) => (
              <div key={s.label} className={STAGGER[i]}>
                <TapedNote index={i} tone={s.tone}>
                  <h3 className="font-body font-semibold text-h4">{s.label}</h3>
                  <ul className="space-y-2 text-small leading-snug">
                    {s.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </TapedNote>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-14">
          <Link href="/about/projects" className="font-bold underline underline-offset-4 hover:text-dusk">
            See more fun projects I’m working on →
          </Link>
        </p>
      </main>
      <SiteFooter invite />
    </>
  );
}
