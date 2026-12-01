import type { Project } from "../types";

export const blueOrigin: Project = {
  slug: "blue-origin",
  wideText: true,
  heroMedia: "Image: hero visual of the additive manufacturing floor or an abstract illustration (no product UI, per NDA)",
  heroImage: {
    src: "/images/blue-origin/hero-gemini.jpg",
    width: 1280,
    height: 832,
    alt: "Pixel-art illustration of an additive manufacturing floor: a technician at a large metal 3D printer, with more machines and a high steel-truss ceiling behind.",
    stripeRgb: "231 136 130",
  },
  homeTablet: { alt: "Animation on a tablet of an anomaly dashboard: a submitted anomaly is triaged, given an owner, worked through and closed." },
  // The animated printer header is parked for now: re-add headerScene to bring it back (it takes precedence over headerImage):
  // headerScene: {
  //   kind: "printer",
  //   alt: "Animation of laser powder bed fusion seen through the printer's window: lasers fuse an impeller layer by layer in metal powder, then the powder is blown away from the finished silver part.",
  //   stripeRgb: "38 41 48",
  // },
  headerImage: {
    src: "/images/blue-origin/header-sunset.webp",
    width: 2000,
    height: 1334,
    alt: "A Blue Origin rocket lifting off against an orange sunset sky, between 2 launch towers and a water tower, with exhaust clouds along the shoreline.",
    // Keeps the rocket, towers and treeline in view on wide screens.
    focus: "50% 86%",
    stripeRgb: "37 36 37",
    credit: "Photo: Blue Origin",
    // The sky behind the nav is dark enough that the links turn white over it.
    dark: true,
  },
  name: "Blue Origin",
  logo: { src: "/images/logos/blue-origin.png", width: 896, height: 472 },
  kicker: "UX case study · Space manufacturing",
  headline: "Replacing the system that runs the additive manufacturing floor",
  status: { label: "Shipped", tone: "green" },
  tags: ["Systems design", "Manufacturing", "Web app"],
  role: "Technical product designer & PM · 10 months",
  cardSummary:
    "I led a 3-person team in building an additive manufacturing management software system. It shipped on time with zero production downtime and now serves 1000+ users.",
  result: "Zero production downtime at launch, 1000+ users today.",
  stats: [],
  hideStats: true,
  meta: [
    { label: "Role", value: ["Technical product designer", "Product manager", "Project manager"] },
    { label: "Team", value: ["Software engineer", "Machine programmer", "Technical product designer & PM (me)"] },
    { label: "Timeline", value: ["10 months", "September 2024 - July 2025"] },
    { label: "Project type", value: ["Enterprise", "Systems design"] },
  ],
  note: "Due to NDA and ITAR restrictions, no images of the actual design can be shown. All images are representational only and do not reflect shipped designs.",
  // Each of these gets a blurb with its meaning wherever it appears on the page, except right after the words it stands
  // for, as in "root cause analysis (RCA)". Everyday ones (IT, PM, UX) are left off.
  acronyms: {
    AM: "additive manufacturing",
    CAD: "computer-aided design",
    ET: "Enterprise Technology",
    ITAR: "International Traffic in Arms Regulations",
    "L-PBF": "laser powder bed fusion",
    MVP: "minimum viable product",
    NDA: "non-disclosure agreement",
    PPE: "personal protective equipment",
    QA: "quality assurance",
    RCA: "root cause analysis",
    SaaS: "software as a service",
    "TL;DR": "too long; didn’t read",
    UI: "user interface",
  },
  explainer: {
    title: "What is additive manufacturing (AM)?",
    paras: [
      "So glad you asked! Whereas traditional manufacturing is typically subtractive manufacturing (you start with a big block & chip away at it until it forms the shape you want), additive manufacturing is the opposite. You start with nothing, and different machines build your part layer by layer based on the print file provided.",
      "I worked in a metallic laser powder bed fusion (L-PBF) environment. The process is as follows:",
    ],
    steps: [
      "A recoater arm disperses a new layer of metal powder across the build plate",
      "Multiple lasers fire & melt the powder according to the provided print (CAD) file, effectively fusing that layer to the layer below it",
      "It then repeats over & over, switching between recoating & laser firing. The build plate lowers incrementally for every layer so that the part gets built up",
    ],
    outro: "See below for a quick animation of how it works!",
    animation: "Animation of laser powder bed fusion seen through the printer's window: lasers fuse an impeller layer by layer in metal powder, then the powder is blown away from the finished silver part.",
  },
  highlights: [
    { value: "10 months", label: "to build from scratch" },
    { value: "Zero", label: "production downtime at launch" },
    { value: "150 → 1000+", label: "users since launch" },
  ],
  tldrDemo: "laser-checklist",
  tldr: [
    {
      label: "Situation",
      href: "#problem",
      text: "The additive manufacturing team had been operating the production floor with a SaaS platform that was determined to be non-compliant with the business plan moving forward. We needed a new system up and running in 10 months.",
    },
    {
      label: "What I did",
      href: "#approach",
      text: "Led product planning and design, conducted user research, and managed the project from start to finish. My baseline requirement was reducing user workload and touchpoints.",
    },
    {
      label: "Result",
      href: "#results-and-impact",
      text: "Launched on time with zero manufacturing downtime. The system has scaled from serving 150 users to 1000+. Blue’s head of IT called it “the perfect solution for our use case.”",
    },
  ],
  sections: [
    {
      heading: "Problem",
      title: "10 months to develop a 0 → 1 holistic system to keep the AM department functional",
      paras: [
        "IT Security was revoking the existing application in July 2025. This meant that the new solution had to be up and running by then; otherwise, additive manufacturing production at Blue Origin would not be able to operate within compliance, which would delay rocket builds and launches.",
      ],
      intro: "Why it mattered",
      bullets: [
        "Every printed part required ITAR compliance, including full traceability",
        "This software facilitates the production of thousands of engine parts a week",
      ],
      timeline: [
        { date: "September 2024", label: "Project begins" },
        { date: "October 2024", label: "MVP defined" },
        { date: "November 2024", label: "Design and development" },
        { date: "January 2025", label: "Usability testing" },
        { date: "February 2025", label: "Refinement" },
        { date: "April 2025", label: "Beta launch & refinement" },
        { date: "July 2025", label: "Product launch" },
      ],
    },
    {
      heading: "Users",
      title: "150+ people across 6 groups used it at launch",
      paras: [
        "Every group below used the system in a different way, so I worked with each to ensure that the replacement worked for all of them.",
      ],
      cardCols: 3,
      pinned: true,
      cards: [
        {
          title: "Machine operators",
          tone: "#033f63",
          text: "**Role:** Set up, start, monitor, and unpack the printers.\n**Need:** Access to machine checklists on tablets that they can use with bulky gloves.",
        },
        {
          title: "Additive manufacturing engineers",
          tone: "#f87666",
          text: "**Role:** Ensure the floor is operating efficiently & safely, qualify machines, process powder chemistry results, analyze test results, process and triage anomalies, and conduct root cause analysis (RCA) on anomalies.\n**Need:** Part traceability, dependable records, consistent data input and output, and reliable data automations.",
        },
        {
          title: "Maintenance staff",
          tone: "#7d4e57",
          text: "**Role:** Track and manage maintenance requests to maintain & repair printers.\n**Need:** Anomaly traceability, easy triage, and maintenance request tracking.",
        },
        {
          title: "Post-processing operators",
          tone: "#6c8a60",
          text: "**Role:** Prep parts for customer delivery: remove parts from the build plate, de-powder, tensile test, recover and test powder, and more.\n**Need:** Part traceability, dependable records, consistent data input, and reliable data automations.",
        },
        {
          title: "Managers",
          tone: "#a2abab",
          text: "**Role:** Ensure the floor is running on schedule, safely, and efficiently.\n**Need:** Dashboard views, quick analysis, and notifications of pauses and machine/print issues.",
        },
        {
          title: "Materials & process engineers",
          tone: "#5b8aa8",
          text: "**Role:** Manage and engineer the materials used and their tensile properties, analyze test results, and conduct root cause analysis (RCA) on anomalies and resolve them.\n**Need:** Part traceability, dependable records, consistent data output, and reliable data automations.",
        },
      ],
    },
    {
      heading: "Approach",
      title: "Working with the end users to co-design",
      notebook: {
        label: "My notebook: working notes from this project",
        width: 1100,
        height: 1507,
        pages: [
          { src: "/images/blue-origin/notes/note-12.webp", alt: "Handwritten notes: How an anomaly form submission flows through the database to the anomaly call dashboard" },
          { src: "/images/blue-origin/notes/note-13.webp", alt: "Handwritten notes: Anomaly base: two databases, the entry form fields and a sketch of the anomaly call dashboard" },
          { src: "/images/blue-origin/notes/note-14.webp", alt: "Handwritten notes: The list of anomaly fields and the logic for closing an anomaly" },
          { src: "/images/blue-origin/notes/note-18.webp", alt: "Handwritten notes: A header sketch for machines and data, with lists for powder tracking and powder containers" },
          { src: "/images/blue-origin/notes/note-19.webp", alt: "Handwritten notes: Powder containers: source and destination, with the list of container types" },
          { src: "/images/blue-origin/notes/note-20.webp", alt: "Handwritten notes: A sketch of the anomaly analysis screen with machine and build details and results" },
          { src: "/images/blue-origin/notes/note-21.webp", alt: "Handwritten notes: Machine schedule, machine operations and testing sections" },
          { src: "/images/blue-origin/notes/note-checklist.webp", alt: "Handwritten notes: Checklist item and instance fields, below a blacked-out sketch" },
          { src: "/images/blue-origin/notes/note-24.webp", alt: "Handwritten notes: Fields to include in the anomaly screen and form" },
          { src: "/images/blue-origin/notes/note-25.webp", alt: "Handwritten notes: Powder transaction forms, with source containers and transaction types" },
          { src: "/images/blue-origin/notes/note-26.webp", alt: "Handwritten notes: Powder transfer log: input fields, formula outputs and checks" },
          { src: "/images/blue-origin/notes/note-28.webp", alt: "Handwritten notes: Container types and transaction types" },
        ],
      },
      paras: [
        "Instead of redesigning the existing system as is, I worked to identify and implement solutions to the most common pitfalls and frustrations with the old system.",
      ],
      research: {
        heading: "User research",
        steps: [
          "I **shadowed a machine operator** for a full day to understand all use cases as we set up machines, started prints, and unpacked parts.",
          "I **worked closely with operators and other end users** to understand how the system could best support their diverse workflows. I was adamant about continuously gathering critique and feedback – not only to avoid future rework, but also to guide minimum viable product decisions and shape an ideal future state.",
          "I conducted **qualitative research**, interviewing 33 stakeholders:",
        ],
        total: "33",
        groups: [
          { value: 15, label: "Engineers", tone: "#5b8aa8" },
          { value: 12, label: "Machine operators", tone: "#033f63" },
          { value: 3, label: "Managers", tone: "#a2abab" },
          { value: 3, label: "Maintenance staff", tone: "#7d4e57" },
        ],
      },
      insights: {
        heading: "Key insights",
        items: [
          {
            text: "Machine operators built workarounds into the checklists. Personal views and added columns caused confusion and **deviations from the approved process**.",
            detail: "For example, most printers had 4 lasers, but some had 2. The existing checklist asked for 4 laser power inputs instead of dynamically adjusting based on machine type. Some operators made personal views where they hid 2 of the laser input fields, which worked fine for dual-laser setups, but when they used that view for a quad-laser machine setup, we missed data.",
          },
          { text: "Navigating multiple interfaces to follow a single machine checklist creates opportunities for **lost data, unsaved changes, and operator confusion**." },
          { text: "Using the same web-based view for computer access and tablet inputs was not working for the operators. **Fat-finger errors** were common & **frustration** was high." },
          { text: "The maintenance team was juggling multiple channels for updates – their internal Fiix tickets and the external-facing AM software, where anomalies were tracked. This **duplicated effort** and took time that should have been spent fixing or maintaining machines." },
        ],
      },
    },
    {
      heading: "Challenges",
      title: "Limited resources and bureaucratic approval processes",
      numbered: true,
      cards: [
        {
          title: "Building without a dedicated software engineer",
          text: "Because the only software engineer assigned to this project was allocated to us for just 20% of his time, I took the initiative to learn to code. I cut nice-to-have features and learned how to code the interface in React so we could move the project forward. I reviewed my processes and code with the engineer to ensure that the code was maintainable and scalable.",
        },
        {
          title: "Fighting to build a new tool instead of using standard tools",
          text: "Standard, approved enterprise tools couldn’t support our relational database or automation needs. I mapped out the shortfalls of standard tools and presented them to the Enterprise Technology (ET) team. We determined that overhauling the standard tools wasn’t feasible and that we needed a custom solution.",
        },
        {
          title: "We had 10 months to build from scratch",
          text: "Due to such a limited timeline, I worked with operators to co-design and prioritize features that would make the cut for the MVP. The remaining features were tabled for post-launch.",
        },
      ],
    },
    {
      heading: "Solution",
      title: "Adaptable checklists and optimized anomaly tracking reduced engineering RCA time & maintenance redundancy",
      paras: [
        "Of all the features in this product, the operator checklist and the anomaly system were 2 of the most impactful adjustments that I designed.",
      ],
      numbered: true,
      cards: [
        {
          title: "Optimizing the operator checklist for personal protective equipment (PPE) & tablet use",
          text: "In the previous system, operators had to navigate multiple interfaces to complete a single machine setup task. The new system design consolidates everything into one touchpoint per task, adjusting based on machine and print type. It implements revision control for improved traceability. To accommodate bulky gloves, I designed the UI with large buttons and grouped related tasks on one screen to increase functionality on the manufacturing floor. I also added an auto-save feature to ensure work isn't lost between operator handoffs.",
          demoAfter: "laser-checklist",
        },
        {
          title: "The anomaly system communicates with maintenance tickets",
          text: "If anyone in any role notices an anomaly, they can submit the same anomaly form. A multidisciplinary triage team works the submission through assignment, containment, RCA, and closure on one dashboard. The old system required separate maintenance ticketing software to request machine fixes, so I built the new system to handle maintenance ticketing, assignment, and updates in the same dashboard. This allowed everyone involved to stay up to date, all in one place.",
        },
      ],
      // The anomaly flow, played out on a screen under the two cards.
      flow: { steps: ["Anomaly submission", "Triage to team", "Owner assignment", "Containment", "RCA", "Close"] },
    },
    {
      heading: "Results and Impact",
      title: "Delivered on time and has since scaled from 150 to 1000+ users",
      userGrowth: {
        label: "Users growing from 150 to 1000+ across departments",
        // One circle per person: 150 at the start, 1000 at the end. The split is illustrative (no headcounts by group):
        // the original six follow the proportions of the 33 people interviewed and always outnumber each later group.
        groups: [
          { name: "AM engineers", tone: "#f87666", start: 34, end: 189 },
          { name: "Managers", tone: "#a2abab", start: 14, end: 78 },
          { name: "M&P engineers", tone: "#5b8aa8", start: 34, end: 189 },
          { name: "Maintenance", tone: "#7d4e57", start: 14, end: 78 },
          { name: "Machine operators", tone: "#033f63", start: 27, end: 151 },
          { name: "Post-processing", tone: "#6c8a60", start: 27, end: 150 },
          // Joined later, in this order
          { name: "Design engineers", tone: "#d99a2b", start: 0, end: 55 },
          { name: "Lunar", tone: "#8e79b5", start: 0, end: 55 },
          { name: "Engines", tone: "#2f9e99", start: 0, end: 55 },
        ],
      },
      bullets: [
        "Zero production downtime",
        "Rollout completed on time",
        "Scaled from 150 to 1000+ users across departments",
        "Better data: standardized, QA-compliant checklists, fewer manual entry errors, and improved anomaly traceability",
        "Increased productivity: reduced engineering RCA time and maintenance redundancy",
        "Reduced lead time for part production: increased speed and reliability mean that parts can be produced more efficiently",
        "Central hub across the company for additive manufacturing data",
      ],
    },
    {
      heading: "Reflection",
      title: "Co-design was a win; I’d rethink my approval strategy",
      paras: [
        "I really liked the co-design of the system with end users, and it worked well, so I would do that again in a heartbeat. Next time, though, I would be much more direct with my software approval asks right out of the gate since the timeline was so crunched. Looking back, getting approval for the work scope was the most challenging and time-consuming part of the process.",
      ],
    },
  ],
};
