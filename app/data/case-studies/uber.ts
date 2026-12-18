import type { Project } from "../types";

export const uber: Project = {
  slug: "uber",
  cardFlip: true,
  wideText: true,
  headerImage: {
    src: "/images/uber/header/header-static.jpg",
    width: 2752,
    height: 1536,
    alt: "Illustration of a city street: a rider with a phone waits beside an Uber car at the curb.",
    focus: "92% 100%",
    stripeRgb: "243 243 243",
    // Slides the artwork down: the empty road runs off the bottom, and the nav sits on open sky above the car.
    trimBottom: 0.125,
    clearSky: true,
  },
  // The looping header video is parked for now: re-add headerVideo { mp4, webm, focus } to bring it back
  // (files are in /images/uber/header/uber-header.mp4 and .webm).
  heroImage: {
    src: "/images/uber/hero-gemini.jpg",
    width: 1280,
    height: 832,
    alt: "Pixel-art illustration of a line of cars waiting along an airport pickup curb at dusk, beneath a curved terminal roof and a pink and purple sky.",
    stripeRgb: "120 114 118",
  },
  hoverVideo: {
    mp4: "/images/uber/pickup-far-clip.mp4",
    webm: "/images/uber/pickup-far-clip.webm",
    poster: "/images/uber/pickup-far-clip-poster.jpg",
    width: 444,
    height: 960,
    alt: "A participant's phone recording, with captions quoting them: a rider choosing a pickup spot on a campus map finds the suggested spots far from where they are.",
  },
  findingsGlance: true,
  heroMedia: "Image: hero shot of the Uber pickup map from a participant recording",
  name: "Uber",
  logo: { src: "/images/logos/uber.png", width: 778, height: 275 },
  kicker: "UX research case study · Mobility",
  headline: "Why riders miss their drivers at pickup",
  status: { label: "Research", tone: "purple" },
  tags: ["Usability study", "Mobility"],
  role: "UX researcher and project manager · 10 weeks",
  cardSummary:
    "A usability study of the rendezvous phase, from driver acceptance to vehicle entry, at complex pickup spots: multi-level garages, inaccurate GPS, one-way streets, and dense urban blocks.",
  result: "9 riders tested; 5 findings, rated by severity, presented to Uber's Rendezvous team.",
  hideStats: true,
  stats: [],
  meta: [
    { label: "Role", value: ["UX researcher", "Project manager"] },
    { label: "Team", value: ["Jenn Park", "Grace Liu", "Yudie Xia", "Liz Stolnicki"] },
    { label: "Timeline", value: ["10 weeks", "Jan - Mar 2026"] },
    { label: "Uber partners", value: ["Joan Williams", "Jonathon Markowski"] },
    { label: "Project type", value: "Usability study, sponsored by Uber" },
  ],
  tldr: [
    {
      label: "Focus",
      href: "#research-questions",
      text: "The rendezvous phase: from a driver accepting a ride to the rider getting in the car.",
      detail: "This includes interpreting and navigating to the pickup point, tracking the driver’s arrival, and coordinating with the driver in the Uber rider app.",
    },
    {
      label: "What we did",
      href: "#methods",
      text: "Ran unmoderated, think-aloud usability tests with 9 riders who regularly face complex pickups.",
      detail: "We looked for riders who deal with multi-level pickup areas and places with GPS or coordination challenges, and followed each test with a questionnaire and interview.",
    },
    {
      label: "What we found",
      href: "#findings",
      text: "Riders couldn’t count on the app to put them in the right place.",
      detail: "Pickup point suggestions, the map, and GPS weren’t meeting expectations, so riders fell back on instinct. One gap highlighted a safety concern: the app never indicates which side of the road the rider should wait on.",
    },
  ],
  tldrMore: [
    {
      label: "Participants",
      href: "#participants",
      text: "9 riders who had experienced complex pickups.",
    },
    {
      label: "Interaction map",
      href: "#interaction-map",
      text: "Mapping the pickup flow showed us where to look for breakdowns.",
    },
    {
      label: "Deliverables",
      href: "#deliverables",
      text: "Findings passed to the Uber Maps team.",
    },
    {
      label: "Reflection",
      href: "#reflection-and-next-steps",
      text: "A future study should broaden the sample and observe drivers too.",
    },
  ],
  sections: [
    {
      heading: "Research Questions",
      hideTitle: true,
      intro: "Research Questions",
      pinned: true,
      cards: [
        { text: "How well do riders understand where to go for pickup?", tone: "#033f63" },
        { text: "How do riders navigate to confusing or complex pickup locations?", tone: "#f87666" },
        { text: "How effectively do riders coordinate with their driver during the rendezvous?", tone: "#7d4e57" },
        { text: "Do riders feel they have enough information to complete the pickup?", tone: "#6c8a60" },
      ],
    },
    {
      heading: "Methods",
      staticNumbers: true,
      title: "We utilized mixed-methods research to conduct the study",
      numbered: true,
      cards: [
        {
          title: "Screening survey",
          text: "We filtered for people likely to face pickup challenges. These challenges could involve multi-level buildings, GPS drift, dense urban areas, and buildings with many exits. As part of the screening process, participants submitted a test recording to confirm screen and audio quality, and gave informed consent.",
        },
        {
          title: "Unmoderated usability test",
          text: "Participants screen-recorded throughout an Uber pickup, from booking to entering the vehicle. All were asked to think aloud as they went so that we could analyze how they interpreted the app's guidance and how they responded when it didn't match reality.",
          aside: {
            src: "/images/uber/participant-materials.png",
            alt: "3 pages of the participant instructions: the study purpose, think-aloud and recording instructions, and step-by-step study steps.",
            caption: "",
            width: 837,
            height: 848,
            bare: true,
            viewer: {
              pageWidth: 1445,
              pageHeight: 1870,
              pages: [
                { src: "/images/uber/participant-instructions-1.jpg", alt: "Participant instructions, page 1: purpose of the study, think-aloud instructions, and recording instructions." },
                { src: "/images/uber/participant-instructions-2.jpg", alt: "Participant instructions, page 2: privacy and the step-by-step study instructions." },
                { src: "/images/uber/participant-instructions-3.jpg", alt: "Participant instructions, page 3: the final steps once the ride is complete, and additional notes for the waiting period." },
              ],
              // Front to back. Positions come from where the pages sit in the original flat preview image.
              sheets: [
                { page: 0, left: 0.2, top: 14.9, width: 48.9, rotate: 0 },
                { page: 1, left: 54.0, top: 23.6, width: 48.9, rotate: 21.5 },
                { page: 2, left: 32.6, top: 0.2, width: 48.9, rotate: 7.75 },
              ],
            },
          },
        },
        {
          title: "Post-test questionnaire",
          // One labeled line each (a "\n" starts a new line; **double asterisks** make the label bold).
          text: "**Purpose:** Gather quantitative data to align participant perceptions of the pickup experience. This included 6 curated questions that incorporated mixed-methods research.\n**Format:** Survey with 5-point Likert-scale ratings & an open-ended “why” follow-up for each question.\n**Goal:** Pair numeric ratings with qualitative reasoning to identify patterns.",
          chat: [
            { from: "interviewer", name: "Interviewer", text: "How would you rate the clarity of your pickup\u00a0location?" },
            { from: "participant", name: "P8", text: "4" },
            { from: "interviewer", name: "Interviewer", text: "Why did you choose the rating you did?" },
            { from: "participant", name: "P8", text: "The pickup location that the map showed was a little off from where I placed it but I still knew it would work." },
          ],
        },
        {
          title: "Post-test interview",
          text: "**Purpose:** Gather qualitative data to clarify in-app decisions, moments of hesitation, and trust in system guidance.\n**Format:** 1-hour, semi-structured video interview.\n**Priority structure:** Standard questions → tailored questions → exploratory\u00a0follow-ups.",
          chat: [
            { from: "interviewer", name: "Interviewer", text: "How did you understand where the pickup location was?" },
            { from: "participant", name: "P4", text: "At first, I understood the pickup point as defaulting to a commonly used location. If I need to change the starting point, I would move the pin based on my current\u00a0coordinates." },
            { from: "interviewer", name: "Interviewer", text: "If you were picking up from this same location again, would you do anything differently next time?" },
            { from: "participant", name: "P4", text: "I wouldn\u2019t choose a hall again because there are often multiple entrances: Front doors, back doors, and so on. It\u2019s easy to set the pickup at the wrong one." },
          ],
        },
        {
          title: "Analysis",
          text: "We transcribed participant observations and grouped notes with affinity diagramming. We paired questionnaire ratings with recorded behavior and interview reflections to find patterns across participants.",
          figure: {
            src: "/images/uber/affinity-diagram.png",
            alt: "Affinity diagram of color-coded sticky notes from the study, grouped into clusters of related observations, with written findings and design implications beside each cluster.",
            caption: "195 observations grouped into 15 clusters across setup, navigation, and pickup, which became the 5 findings below.",
            width: 1978,
            height: 539,
            bare: true,
            board: {
              openLabel: "See the affinity diagram",
              width: 1442,
              height: 416,
              // Placed where each part sits on the full board, in the board's own units. Workflow order, for Previous/Next.
              sections: [
                { title: "Insights", src: "/images/uber/affinity/insights.webp", width: 3140, height: 4000, x: 60, y: 35, w: 243, h: 310, alt: "Insights: every observation as a sticky note, one column per interview question (Comments, Q1 to Q11, and PQ1 to PQ3), color-coded by participant." },
                { title: "Setup", src: "/images/uber/affinity/setup.webp", width: 4000, height: 2696, x: 321, y: 40, w: 259, h: 175, alt: "Setup: observations grouped into adjusting the pickup point, Uber-suggested pickup points, and pickup behavior, with the core findings and design implications for each." },
                { title: "Navigation", src: "/images/uber/affinity/navigation.webp", width: 4000, height: 3098, x: 604, y: 40, w: 225, h: 174, alt: "Navigation: observations grouped into map and spatial orientation, navigation and GPS, and side of the road, with the quantitative ratings, core findings and design implications." },
                { title: "Pickup", src: "/images/uber/affinity/pickup.webp", width: 4000, height: 3104, x: 860, y: 37, w: 291, h: 226, alt: "Pickup: observations grouped into driver communication, locating the driver, pickup difficulty, timing, and cost, with the quantitative data, core findings and design implications." },
                { title: "Not significant", src: "/images/uber/affinity/not-significant.webp", width: 4000, height: 1549, x: 404, y: 244, w: 316, h: 122, alt: "Not significant: observations that did not become findings, grouped as waiting period, notifications, overall pickup process, and safety." },
                { title: "Findings summary", src: "/images/uber/affinity/findings-summary.webp", width: 2851, height: 4000, x: 1180, y: 36, w: 231, h: 324, alt: "Findings summary: the core findings and design implications for each cluster, beside the quantitative ratings." },
              ],
              arrows: [
                { from: [585, 131], to: [603, 131] },
                { from: [834, 131], to: [852, 153] },
              ],
            },
          },
        },
      ],
      paras: [
      ],
    },
    {
      heading: "Participants",
      title: "9 riders who had experienced complex pickups",
      paras: ["Participants were frequent Uber users, highly confident with the app, and primarily riding in urban environments."],
      intro: "Minimum requirements for a participant",
      bulletCards: true,
      bullets: [
        "Used Uber 1-7 times in the past month",
        "Experienced a complex pickup\u00a0situation",
        "Ages 21-60",
        "Located in the United States",
      ],
      chartsTitle: "Participant breakdown",
      charts: [
        {
          kind: "pie",
          title: "Age range",
          note: "9 responses",
          total: 9,
          items: [
            { label: "22–30", value: 6 },
            { label: "31–40", value: 2 },
            { label: "18–21", value: 1 },
          ],
          alt: "Pie chart of participant ages from 9 responses: 66.7 percent were 22 to 30, 22.2 percent were 31 to 40, and 11.1 percent were 18 to 21.",
        },
        {
          kind: "rows",
          title: "Where are you located?",
          note: "9 responses, closest major city",
          total: 9,
          items: [
            { label: "Seattle, WA", value: 6, accent: true },
            { label: "Los Angeles, CA", value: 1 },
            { label: "New York, NY", value: 1 },
            { label: "Scottsdale, AZ", value: 1 },
          ],
          alt: "Bar chart of participant locations from 9 responses: 6 in Seattle, WA, and 1 each in Los Angeles, CA, New York, NY, and Scottsdale, AZ.",
        },
        {
          kind: "columns",
          title: "How confident are you using the Uber app?",
          note: "9 responses",
          axisLabel: "1 = Can't use at all, 5 = Expert user",
          wide: true,
          total: 9,
          items: [
            { label: "1", value: 0 },
            { label: "2", value: 0 },
            { label: "3", value: 1 },
            { label: "4", value: 5, accent: true },
            { label: "5", value: 3 },
          ],
          alt: "Bar chart of confidence using the Uber app from 9 responses, on a scale where 1 means I cannot use the Uber app at all and 5 means expert user: none rated 1 or 2, one rated 3, 5 rated 4 (55.6 percent), and 3 rated 5.",
        },
        {
          kind: "slanted",
          title: "What kind of areas do you typically use Uber in?",
          note: "9 responses",
          total: 9,
          items: [
            { label: "Urban", value: 9, accent: true },
            { label: "Suburban", value: 2 },
            { label: "Rural", value: 0 },
          ],
          alt: "Bar chart of the areas participants typically use Uber in, from 9 responses: all 9 urban, 2 suburban, and none rural. Participants could pick more than one.",
        },
        {
          kind: "pie",
          title: "Rides with Uber in the past month",
          note: "9 responses",
          total: 9,
          items: [
            { label: "1–3 rides", value: 5 },
            { label: "4–6 rides", value: 3 },
            { label: "7 or more", value: 1 },
          ],
          alt: "Pie chart of rides taken with Uber in the past month from 9 responses: 55.6 percent took 1 to 3 rides, 33.3 percent took 4 to 6, and 11.1 percent took 7 or more.",
        },
        {
          kind: "pie",
          title: "A confusing or difficult pickup in the past 3 months?",
          wide: true,
          note: "9 responses",
          total: 9,
          items: [
            { label: "Yes", value: 7 },
            { label: "No", value: 2 },
          ],
          alt: "Pie chart of whether participants had a confusing or difficult pickup in the past 3 months from 9 responses: 7 said yes (77.8 percent) and 2 said no (22.2 percent).",
        },
      ],
    },
    {
      heading: "Interaction Map",
      title: "Mapping the pickup flow",
      paras: [
        "Before the study, I mapped every screen a rider sees between entering a destination and getting in the car. It showed us where the app gives pickup guidance, which gave us insight into **where to look for breakdowns**.",
      ],
      figure: {
        src: "/images/uber/interaction-map-preview.jpg",
        alt: "Interaction map of the Uber pickup experience: entering a pickup and destination, choosing a ride, confirming the pickup spot, requesting the ride, waiting while the driver approaches, and the driver arriving, with the notification and safety pop-ups.",
        caption: "",
        width: 1327,
        height: 1800,
        pan: { src: "/images/uber/interaction-map.jpg", width: 3835, height: 5200 },
      },
    },
    {
      heading: "Findings",
      title: "5 findings across 3 stages of the pickup",
      paras: [
        "The following are the findings I chose to highlight because they impacted trust and safety.",
        "Each finding was assigned a severity rating based on its impact on the user experience. Anything that puts a rider at **risk of physical harm is rated high**, whereas minor inconveniences or frustrations are rated lower.",
      ],
      scale: [
        { level: "Low", text: "Frustrating, but not task-inhibiting" },
        { level: "Medium", text: "Task-inhibiting, but still completed with detours or delays" },
        { level: "High", text: "Safety-related: could put the rider at risk" },
      ],
      outline: [
        {
          title: "Setup: Riders lose trust",
          findings: [
            {
              title: "Pickup suggestions erode trust",
              takeaway: "Suggested spots feel arbitrary and riders expect friction, so they prefer familiar spots.",
              severity: "Medium",
              points: [
                "Suggested spots feel far away, impractical, or unrelated to what riders expect, and riders didn't see or use the reasoning behind them",
                "Frequent pin changes and automatic location adjustments make riders feel the system overrides their intended spot",
                "4 of 9 expect difficulty finding their driver, especially at airports or buildings with multiple entrances",
              ],
              quote: { text: "Usually I would choose to get picked up at the company entrance because the company has a clear sign and a logo, making it easier for the driver.", by: "P4" },
              clip: {
                participant: "P6",
                mp4: "/images/uber/pickup-far-clip.mp4",
                webm: "/images/uber/pickup-far-clip.webm",
                poster: "/images/uber/pickup-far-clip-poster.jpg",
                width: 444,
                height: 960,
                alt: "Screen recording of a rider choosing a pickup spot on a campus map, sped up, with captions quoting the participant. The suggested spots are far from where they are, so they walk, check other suggestions, still find them far away, and finally pick one.",
                maxWidth: 240,
              },
              recs: [
                "Explain why a spot was suggested, such as safety or traffic flow, and suggest spots where a car can actually stop",
                "Avoid unexpected pin changes and give riders transparent control over the pickup spot",
                "Help riders find clearer pickup spots: highlight visible landmarks and surface spots with many successful pickups",
                "Give clear feedback on distance and alignment between rider and driver",
              ],
            },
          ],
        },
        {
          title: "Navigation: The map falls short",
          findings: [
            {
              title: "The map is perceived as unreliable",
              takeaway: "Orientation is confusing and details are lacking, which leads to uncertainty and mistrust.",
              severity: "Low",
              points: [
                "6 of 9 participants expressed frustration, yet average satisfaction on the questionnaire was about 4 out of 5. **Frustration isn't the same as dissatisfaction**",
                "The app only offers walking directions, and riders didn't follow the suggested path when it wasn't the quickest",
              ],
              quote: {
                text: "The map itself doesn't rotate, so the orientation can sometimes be confusing. The arrow that shows direction can also be inaccurate, especially in areas with many buildings.",
                by: "P5",
              },
              clip: {
                participant: "P7",
                mp4: "/images/uber/walking-path-clip.mp4",
                webm: "/images/uber/walking-path-clip.webm",
                poster: "/images/uber/walking-path-clip-poster.jpg",
                width: 444,
                height: 960,
                alt: "Screen recording of a rider waiting for their driver, sped up to 15 seconds. The map shows a suggested walking path to the pickup point, but the rider doesn't follow it. Caption: Participant does not consider or follow suggested walking path.",
                maxWidth: 240,
              },
              recs: [
                "Add more detailed visuals, like satellite view, street view, and\u00a0sidewalks",
                "Introduce location selection for multi-level structures",
                "Have a course of action to re-establish trust and safety when paths aren't followed",
              ],
            },
            {
              title: "Side of the road is critical",
              takeaway: "The app doesn't say which side of the road to wait on, which raises a safety concern.",
              severity: "High",
              clip: {
                participant: "P5",
                mp4: "/images/uber/pickup-side-clip.mp4",
                webm: "/images/uber/pickup-side-clip.webm",
                poster: "/images/uber/pickup-side-clip-poster.jpg",
                width: 444,
                height: 960,
                alt: "Screen recordings of two Uber pickups, sped up, with captions quoting the participant. In the first, the participant explains that drivers are often confused about which side of a busy street to pick them up on. In the second, the driver arrives, the participant isn't sure which side he will wait on, texts him that they are on the other side of the street, and the driver eventually comes to them.",
                maxWidth: 240,
              },
              points: [
                "Riders are confused about where to stand, which leads to unsafe street-crossing behavior and traffic problems",
                "4 of 9 participants experienced this in the study, and more said in the interview that it comes up often. One of the 2 lowest trust ratings in the questionnaire traced back to it",
              ],
              quote: { text: "I often don't know which direction the car will approach from, so I'm not sure which side of the road I should stand on.", by: "P6" },
              recs: [
                "Add explicit street-side guidance to the pickup map",
                "Ensure the driver approaches on the rider's side of the road before arriving",
              ],
            },
          ],
        },
        {
          title: "Pickup: Waiting under pressure",
          findings: [
            {
              title: "Drivers don't stop where the pin is",
              takeaway: "Since drivers override stopping points, pickup reliability feels\u00a0inconsistent.",
              severity: "Medium",
              clip: {
                participant: "P1",
                mp4: "/images/uber/gps-clip.mp4",
                webm: "/images/uber/gps-clip.webm",
                poster: "/images/uber/gps-clip-poster.jpg",
                width: 444,
                height: 960,
                alt: "Screen recording of a rider's Uber app during a pickup, sped up 2.5 times. The map shows the driver stopped at a red light while the app says the driver has arrived, then driving to the pickup point, then parking on the side of the road. Captions quote the participant describing each moment.",
                maxWidth: 240,
              },
              points: [
                "5 of 9 participants said the GPS wasn't followed: the driver didn't arrive at the pickup point the rider selected, which caused confusion. On multiple occasions, the driver was marked as arrived before they reached the pin",
                "Where drivers stop is shaped by traffic and parking availability. Drivers vary in navigation and communication skills, so pickup reliability feels\u00a0inconsistent",
              ],

              recs: [
                "Recalibrate GPS accuracy, detect true pickup proximity more reliably, and clearly communicate how accurate it is",
                "Clarify the exact pickup location (entrance, level, and side of the street) and give drivers clearer guidance on where to stop",
              ],
            },
            {
              title: "Time pressure and fee uncertainty",
              takeaway: "Riders feel rushed when finding their driver and anxious about canceling rides.",
              severity: "Medium",
              points: [
                "Countdown timers made riders feel rushed even when the driver was still some distance away, and the ETA doesn't reflect real pickup\u00a0conditions. One of the 2 lowest trust ratings traced back to time pressure from an off-pin pickup",
                "Cancellation fees follow defined rules, but how they're calculated is not apparent in the UI. Riders want to know exactly when a fee starts before they decide to cancel",
              ],
              evidence: {
                src: "/images/uber/cancellation-policy.png",
                alt: "Uber's cancellation fee policy. Shared, Economy, and Premium rides each have different cancellation windows. For Economy rides, a fee applies if you cancel more than 2 minutes after your request is accepted. The policy also says fees vary by location and may increase depending on how busy it is.",
                caption: "Uber's cancellation fee policy: the rules depend on ride type, location, and demand. Highlights added.",
                source: { label: "Uber help page", href: "https://help.uber.com/riders/article/review-cancellation-fee?nodeId=6bec690f-ee35-40ba-96ee-c38a8ae796e0" },
                width: 1576,
                height: 1052,
                marks: [
                  { x: 708, y: 200, w: 150, h: 38 },
                  { x: 296, y: 728, w: 244, h: 38 },
                  { x: 1010, y: 728, w: 140, h: 38 },
                ],
              },
              quote: {
                text: "The cancellation fee feels a bit unclear. I might want to cancel, but I don't know exactly when the fee starts, so I prefer to have more information about that.",
                by: "P6",
              },
              recs: [
                "Design to reduce the pressure from countdown timers, and make the ETA reflect real pickup\u00a0conditions",
                "Show when cancellation fees apply, explain why they vary, and provide a clear fee breakdown",
              ],
            },
          ],
        },
      ],
    },
    {
      heading: "Deliverables",
      title: "Findings passed to the Uber Maps team",
      paras: [
        "We worked with Uber's Rendezvous team throughout the study and presented our results to them at the end: the **5 major findings**, the severity of each, and our\u00a0recommendations.",
        "The Rendezvous team then passed our findings and recommendations on to the Maps team, who will assess them further and decide which to take forward for potential implementation.",
      ],
    },
    {
      heading: "Reflection and Next Steps",
      title: "What a future study should explore",
      cardCols: 3,
      pinned: true,
      cards: [
        {
          title: "Sample diversity",
          tone: "#033f63",
          text: "Our participants were mostly aged 22 to 30 and based in Seattle, which limits the range of rider experiences. A future study should recruit across broader age groups and geographies.",
        },
        {
          title: "Real-time rider-driver interaction",
          tone: "#f87666",
          text: "Driver behavior shaped pickup outcomes, but we focused on the rider's side. A future study should observe both rider and driver to see where coordination breaks down.",
        },
        {
          title: "Environmental context",
          tone: "#6c8a60",
          text: "Map mistrust and side-of-road confusion depended on the physical setting. A future study should capture street layout, building levels, and pickup\u00a0infrastructure.",
        },
      ],
    },
  ],
};
