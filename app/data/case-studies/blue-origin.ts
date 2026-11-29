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
    alt: "A Blue Origin rocket lifting off against an orange sunset sky, between two launch towers and a water tower, with exhaust clouds along the shoreline.",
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
  role: "Technical Product Designer & PM · 10 months",
  cardSummary:
    "I led a three-person design team in building an additive manufacturing management software. It shipped on time with zero production downtime and now serves around 1000 users.",
  result: "Zero production downtime at launch, around 1000 users today.",
  stats: [],
  hideStats: true,
  meta: [
    { label: "Role", value: ["UX Designer", "Product Manager", "Project Manager"] },
    { label: "Team", value: ["Software Engineer", "Machine Programmer", "Product Designer & PM (me)"] },
    { label: "Project Type", value: ["Enterprise", "Systems Design"] },
    { label: "Timeline", value: ["10 months", "September 2024 - July 2025"] },
  ],
  note: "Due to NDA and ITAR restrictions, no images of the actual design can be shown. All images are representational only and do not reflect shipped designs.",
  explainer: {
    title: "What is additive manufacturing (AM)?",
    paras: [
      "So glad you asked! Whereas traditional manufacturing is typically subtractive manufacturing (you start with a big block & chip away at it until it forms the shape you want), additive manufacturing is the opposite. You start with nothing, and different machines build your part layer by layer based on the print file it was provided.",
      "I worked in a Metallic Laser Powder Bed Fusion (L-PBF) environment. The process is as follows:",
    ],
    steps: [
      "A recoater arm disperses a new layer of metal powder across the build plate.",
      "Multiple lasers fire & melt the powder according to the provided print (CAD) file, effectively fusing that layer to the layer below it.",
      "It then repeats over & over, switching between the recoat & lasers firing. The build plate lowers incrementally for every layer so that the part gets built up.",
    ],
    outro: "See below for a quick animation on how it works!",
    animation: "Animation of laser powder bed fusion seen through the printer's window: lasers fuse an impeller layer by layer in metal powder, then the powder is blown away from the finished silver part.",
  },
  tldr: [
    {
      label: "Situation",
      text: "The additive manufacturing team had been operating the production floor with a SaaS platform that was determined to be non-compliant with the business plan moving forward. We needed a new system up and running in 10 months.",
    },
    {
      label: "What I did",
      text: "Led product planning and design, conducted user research, and managed the project from start to finish. My baseline requirement was reducing user workload and touch points.",
    },
    {
      label: "Result",
      text: "Launched on time with zero manufacturing downtime. The system has scaled from serving 150 to around 1000 users now. Blue’s Head of IT called it “the perfect solution for our use case.”",
    },
  ],
  sections: [
    {
      heading: "Problem",
      title: "10 months to develop a 0 → 1 holistic system to keep the AM department functional",
      paras: [
        "IT Security was revoking the existing application, Airtable, in July 2025. This meant that the new solution had to be up and running by then, otherwise the additive manufacturing production at Blue Origin would not be able to operate within compliance, which would delay rocket builds and launches.",
      ],
      intro: "Why it mattered",
      bullets: [
        "Every printed part required ITAR compliance, including full traceability.",
        "This software facilitates the production of thousands of engine parts a week.",
      ],
      timeline: [
        { date: "September 2024", label: "Project Begins" },
        { date: "October 2024", label: "MVP Defined" },
        { date: "November 2024", label: "Design and Development" },
        { date: "January 2025", label: "Usability Testing" },
        { date: "February 2025", label: "Refinement" },
        { date: "April 2025", label: "Beta Launch & Refinement" },
        { date: "July 2025", label: "Product Launch" },
      ],
    },
    {
      heading: "Users",
      title: "150+ people across 6 groups use it every day",
      paras: [
        "Every group below used the system in a different way, so I worked with each to ensure that the replacement worked for all of them.",
      ],
      cardCols: 3,
      pinned: true,
      cards: [
        {
          title: "Machine Operators",
          tone: "#033f63",
          text: "**Role:** Set up, start, monitor, and unpack the printers.\n**Need:** Access to machine checklists on tablets that they can use with bulky PPE.",
        },
        {
          title: "Additive Manufacturing Engineers",
          tone: "#f87666",
          text: "**Role:** Ensure the floor is operating efficiently & safely, qualify machines, process powder chemistry results, analyze test results, process and triage anomalies, conduct RCA on anomalies.\n**Need:** Part traceability, dependable records, consistent data input and output, and reliable data automations.",
        },
        {
          title: "Maintenance Staff",
          tone: "#7d4e57",
          text: "**Role:** Track and manage maintenance requests to maintain & repair printers.\n**Need:** Anomaly traceability, easy triage, maintenance request tracking.",
        },
        {
          title: "Post-Processing Operators",
          tone: "#6c8a60",
          text: "**Role:** Prep parts for customer delivery: Remove parts from the build plate, de-powder, tensile test, recover and test powder, and more.\n**Need:** Part traceability, dependable records, consistent data input, and reliable data automations.",
        },
        {
          title: "Managers",
          tone: "#a2abab",
          text: "**Role:** Ensure the floor is running on schedule, safely, and efficiently.\n**Need:** Dashboard views, quick analysis, and notifications of pauses and machine/print issues.",
        },
        {
          title: "Materials & Process Engineers",
          tone: "#5b8aa8",
          text: "**Role:** Manage and engineer the materials used and their tensile properties, analyze test results, conduct root cause analysis (RCA) on anomalies and resolve them.\n**Need:** Part traceability, dependable records, consistent data output, and reliable data automations.",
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
        "Instead of redesigning the existing system as-is, I worked to identify and implement solutions to the most common pitfalls and frustrations with the old system.",
      ],
      research: {
        heading: "User Research",
        steps: [
          "I **shadowed a machine operator** for a full day to understand all use cases as we set up machines, started prints, and unpacked parts.",
          "I **worked closely with operators and other end users** to understand how the system could best support their diverse workflows. I was adamant on continuously gathering critique and feedback - not only to avoid future rework, but also to guide minimum viable product decisions and shape an ideal future state.",
          "Conducted **qualitative research**, interviewing 33 stakeholders:",
        ],
        total: "33",
        groups: [
          { value: 15, label: "Engineers", tone: "#5b8aa8" },
          { value: 12, label: "Machine Operators", tone: "#033f63" },
          { value: 3, label: "Managers", tone: "#a2abab" },
          { value: 3, label: "Maintenance Staff", tone: "#7d4e57" },
        ],
      },
      insights: {
        heading: "Key Insights",
        items: [
          {
            text: "Machine operators built workarounds into the checklists. Personal views and added columns caused confusion and **deviations from the approved process**.",
            detail: "For example, most printers had 4 lasers, but some had 2. The existing checklist asked for 4 laser power inputs instead of dynamically adjusting based on machine type. Some operators made personal views where they hid 2 of the laser input fields, which worked fine for dual laser setups, but when they used that view for a quad laser machine setup, we missed data.",
          },
          { text: "Navigating multiple interfaces to follow a single machine checklist is ripe for opportunities for **lost data, unsaved changes, and operator confusion**." },
          { text: "Using the same web-based browser for computer access and tablet inputs was not working for the operators. **Fat-Finger errors** were common & **frustration** was high." },
          { text: "The maintenance team was juggling multiple channels for updates - their internal Fiix tickets, and the external facing AM software, where anomalies were tracked. This **duplicated efforts** and took time that should have been spent fixing or maintaining machines." },
        ],
      },
    },
    {
      heading: "Challenges",
      title: "Limited resources and bureaucratic approval processes",
      numbered: true,
      cards: [
        {
          title: "Building without a dedicated software engineer.",
          text: "When the only software engineer assigned to this project was only allocated to us for 20% of his time, the machine programmer and I decided to learn to code. We cut nice-to-have features and learned how to code the interface in React so we could move the project forward.",
        },
        {
          title: "Fighting for building a new tool instead of using standard tools",
          text: "Standard approved enterprise tools couldn’t support our relational database or automation needs, so I worked to convince the Enterprise Technology (ET) team that we had cause to develop a custom tool. I mapped out what our team would need standard tools to do for them to work for us. Though this was declined, and we initially got pushback on the custom solution as well, our new product was ultimately approved due to my persistence in identifying the impacts of not approving the tool.",
        },
        {
          title: "We had 10 months to build from scratch",
          text: "Due to such a limited timeline, I had to prioritize and make a lot of decisions on features that would make the cut for the MVP. The remaining features were tabled for post-launch.",
        },
      ],
    },
    {
      heading: "Solution",
      title: "Adaptable checklists and optimized anomaly tracking reduced engineering RCA time & maintenance redundancy.",
      paras: [
        "Of all the features in this product, the operator checklist and the anomaly system were two of the most impactful adjustments that I designed.",
      ],
      numbered: true,
      media: ["Diagram: anomaly flow from submission through triage, root cause, and closure"],
      cards: [
        {
          title: "Optimizing the Operator Checklist for PPE & Tablet Use",
          text: "In the previous system, operators had to navigate multiple interfaces to complete a single machine setup task. The new system design consolidated everything into one touchpoint per task, adjusting based on machine and print type. It locks inputs once submitted so that operators cannot accidentally change values later on, which allows for consistent and reliable data. I designed the UI with large buttons and grouped tasks on one screen to increase functionality on the manufacturing floor, where these checklists are used with bulky PPE & gloves. I made sure to include an auto-save feature as well, in case the Submit button got forgotten in the bustle.",
          demoAfter: "laser-checklist",
        },
        {
          title: "The Anomaly System Communicates with Maintenance Tickets",
          text: "If anyone in any role notices an anomaly, they can submit the same Anomaly form. A multidisciplinary triage team will work the submission through assignment, containment, RCA, and closure on one dashboard. Whereas in the old system we would have to go through a separate Maintenance Ticketing software to request machine fixes, I built the new system so that the maintenance ticketing, assignment, and updates all happened in the same dashboard. This allowed everyone invested to stay up to date, all in one place.",
        },
      ],
    },
    {
      heading: "Results and impact",
      title: "Delivered on time and has since scaled from 150 users to around 1000",
      userGrowth: {
        label: "Users growing from 150+ to around 1000 across Engines, Lunar, and Alloy",
        // One circle per person. The split between roles follows the proportions of the 33 people interviewed.
        groups: [
          { name: "Additive Manufacturing Engineers", tone: "#f87666", start: 34, end: 227 },
          { name: "Managers", tone: "#a2abab", start: 14, end: 91 },
          { name: "Materials & Process Engineers", tone: "#5b8aa8", start: 34, end: 227 },
          { name: "Maintenance Staff", tone: "#7d4e57", start: 14, end: 91 },
          { name: "Machine Operators", tone: "#033f63", start: 27, end: 182 },
          { name: "Post-Processing Operators", tone: "#6c8a60", start: 27, end: 182 },
        ],
      },
      bullets: [
        "Zero production downtime.",
        "Rollout completed on time.",
        "Scaled from 150 daily users to around 1000 across Engines, Lunar, and Alloy.",
        "Better data: Standardized, QA compliant checklists, fewer manual entry errors, and improved anomaly traceability.",
        "Central hub across the company for additive manufacturing data.",
      ],
    },
    {
      heading: "Next Step",
      title: "The deferred features are now being built",
      bullets: [
        "Non-critical automations and dashboards",
        "Automated report generation for engineers",
        "Customizable Flows",
      ],
    },
    {
      heading: "Reflection",
      title: "Co-design was a win, would rethink approval strategy",
      paras: [
        "I really liked the co-design of the system with end users, and I would do that again in a heartbeat. If I were to do this again, one thing I would change would be that I would be much more direct with my software approval asks right out of the gate since the timeline was so crunched and we spent a lot of time going back and forth on approvals.",
      ],
    },
  ],
};
