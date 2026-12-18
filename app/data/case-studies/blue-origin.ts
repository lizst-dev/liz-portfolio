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
  // The earlier sunset liftoff photo is public/images/blue-origin/header-sunset.webp.
  headerImage: {
    src: "/images/blue-origin/header-ng3-engines.webp",
    width: 2500,
    height: 1658,
    alt: "A Blue Origin rocket climbing through a deep blue sky, its 7 engines firing above a pink and blue exhaust plume.",
    // Keeps the engines in view at every width.
    focus: "50% 48%",
    stripeRgb: "1 38 78",
    credit: "Photo: Blue Origin",
    // The sky behind the nav is dark enough that the links turn white over it.
    dark: true,
  },
  name: "Blue Origin",
  logo: { src: "/images/logos/blue-origin.png", width: 896, height: 472 },
  kicker: "UX case study · Space manufacturing",
  headline: "Human-centered system for the additive manufacturing floor",
  status: { label: "Shipped", tone: "green" },
  tags: ["Systems design", "Manufacturing", "Web app"],
  role: "Technical product designer & PM · 10 months",
  cardSummary:
    "I led a 3-person team in building an additive manufacturing management software system. It shipped on time with zero production downtime and now serves 1000+ users.",
  opening:
    "Six months into my process engineering job, I took on a required software replacement. The plan was to recreate the old system, but I pushed to co-design it with operators, and did the research and PRD myself.",
  result: "Zero production downtime at launch, 1000+ users today.",
  stats: [],
  hideStats: true,
  meta: [
    { label: "Role", value: ["Technical product designer", "Product manager", "Project manager"] },
    { label: "Team", value: ["Software engineer", "Machine programmer", "Technical product designer & PM (me)"] },
    { label: "Timeline", value: ["10 months", "Sep 2024 - Jul 2025"] },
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
    PRD: "product requirements document",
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
  tldr: [
    {
      label: "Problem",
      href: "#problem",
      text: "Existing manufacturing software needed a replacement.",
      detail: "IT Security revoked the application we used. If the new one wasn’t up and running in 10 months, AM couldn’t keep printing within compliance, which would delay rocket builds and launches.",
    },
    {
      label: "What I did",
      href: "#approach",
      text: "Co-designed a human-centered solution with operators and end users.",
      detail: "Instead of redesigning the existing system as is, I shadowed a machine operator for a full day, interviewed 33 stakeholders, and redesigned the most common pitfalls. My baseline requirement was less user workload and fewer touchpoints.",
    },
    {
      label: "Result",
      href: "#results-and-impact",
      text: "On-time release led to a reduction in input errors.",
      detail: "We launched on time with zero manufacturing downtime, and the system has since grown from 150 users to 1000+. Blue’s head of IT called it “the perfect solution for our use case.”",
    },
  ],
  tldrMore: [
    {
      label: "Users",
      href: "#users",
      text: "150+ people across 6 groups used it at launch.",
    },
    {
      label: "Solution",
      href: "#solution",
      text: "Adaptable checklists and all actions in one place.",
    },
    {
      label: "Challenges",
      href: "#challenges",
      text: "Not much engineering time, and lots of approvals.",
    },
    {
      label: "Reflection",
      href: "#reflection",
      text: "Co-design was a win, but would approach approvals more strategically next time.",
    },
  ],
  sections: [
    {
      heading: "Problem",
      title: "10 months to develop a 0\u00a0→\u00a01 holistic system to keep the AM department functional",
      paras: [
        "**IT Security was revoking the existing application in July 2025**. This meant that the new solution had to be up and running by then; otherwise, additive manufacturing production at Blue Origin would not be able to operate within compliance, which would delay rocket builds and launches.",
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
        { date: "April 2025", label: "Beta launch &\u00a0refinement" },
        { date: "July 2025", label: "Product launch" },
      ],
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
        "Scaled from 150 to 1000+ users across\u00a0departments",
        "Better data: standardized, QA-compliant checklists, fewer manual entry errors, and improved anomaly traceability",
        "Increased productivity: reduced engineering RCA time and maintenance redundancy",
        "Reduced lead time for part production: increased speed and reliability mean that parts can be produced more efficiently",
        "Central hub across the company for additive manufacturing data",
      ],
      paras: ["Blue’s head of IT called it “the perfect solution for our use case.”"],
    },
    {
      heading: "Users",
      preface: "Let’s dig into the details",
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
          text: "**Role:** Ensure the floor is operating efficiently & safely, qualify machines, process powder chemistry results, analyze test results, process and triage anomalies, and conduct root cause analysis (RCA) on anomalies.\n**Need:** Part traceability, dependable records, consistent data input and output, and reliable data\u00a0automations.",
        },
        {
          title: "Maintenance staff",
          tone: "#7d4e57",
          text: "**Role:** Track and manage maintenance requests to maintain & repair printers.\n**Need:** Anomaly traceability, easy triage, and maintenance request\u00a0tracking.",
        },
        {
          title: "Post-processing operators",
          tone: "#6c8a60",
          text: "**Role:** Prep parts for customer delivery: remove parts from the build plate, de-powder, tensile test, recover and test powder, and more.\n**Need:** Part traceability, dependable records, consistent data input, and reliable data\u00a0automations.",
        },
        {
          title: "Managers",
          tone: "#a2abab",
          text: "**Role:** Ensure the floor is running on schedule, safely, and efficiently.\n**Need:** Dashboard views, quick analysis, and notifications of pauses and machine/print issues.",
        },
        {
          title: "Materials & process engineers",
          tone: "#5b8aa8",
          text: "**Role:** Manage and engineer the materials used and their tensile properties, analyze test results, and conduct root cause analysis (RCA) on anomalies and resolve them.\n**Need:** Part traceability, dependable records, consistent data output, and reliable data\u00a0automations.",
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
        "Instead of redesigning the existing system as is, I worked to identify and implement solutions to the **most common pitfalls and frustrations** with the old system.",
      ],
      research: {
        heading: "User research",
        steps: [
          "I **shadowed a machine operator** for a full day to understand all use cases as we set up machines, started prints, and unpacked parts.",
          "I **worked closely with operators and other end users** to understand how the system could best support their diverse workflows. I was adamant about continuously gathering critique and feedback – not only to avoid future rework, but also to guide minimum viable product decisions and shape an ideal future state.",
          "I conducted **qualitative research**, interviewing 33\u00a0stakeholders:",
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
          { text: "Using the same web-based view for computer access and tablet inputs was not working for the operators. **Fat-finger errors** were common & frustration was high." },
          { text: "The maintenance team was juggling multiple channels for updates – their internal Fiix tickets and the external-facing AM software, where anomalies were tracked. This **duplicated effort** and took time that should have been spent fixing or maintaining machines." },
        ],
      },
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
      heading: "Challenges",
      title: "Limited resources and bureaucratic approval processes",
      numbered: true,
      cards: [
        {
          title: "Building without a dedicated software engineer",
          text: "Because the only software engineer assigned to this project was allocated to us for just 20% of his time, I took the initiative to learn to code. I cut nice-to-have features and learned low-code tools and React (with the help of AI) so we could move the project forward. I reviewed my processes with the engineer to ensure I was on the right path.",
        },
        {
          title: "Fighting to build a new tool instead of using standard tools",
          text: "Standard, approved enterprise tools couldn’t support our relational database or automation needs. I mapped out the shortfalls of standard tools and presented them to the Enterprise Technology (ET) team. We determined that overhauling the standard tools wasn’t feasible and that we needed a custom solution.",
        },
        {
          title: "We had 10 months to build from scratch",
          text: "Due to such a limited timeline, I worked with operators to co-design and prioritize features that would make the cut for the MVP. The remaining features were tabled for\u00a0post-launch.",
        },
      ],
    },
    {
      heading: "Reflection",
      title: "Co-design was a win; I’d rethink my approval strategy",
      paras: [
        "I really liked the **co-design of the system with end users**, and it worked well, so I would do that again in a heartbeat. Next time, though, I would be much more direct with my software approval asks right out of the gate since the timeline was so crunched. Looking back, getting approval for the work scope was the most challenging and time-consuming part of the process.",
      ],
    },
  ],
};
