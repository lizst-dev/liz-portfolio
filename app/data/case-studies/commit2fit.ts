import type { Img, Project } from "../types";

const c2f = (file: string, width: number, height: number, alt: string, extra: Partial<Img> = {}): Img => ({
  src: `/images/commit2fit/wix/${file}`,
  alt,
  width,
  height,
  ...extra,
});

/** Full-resolution ideation images, exported from the group's Ideation & Sketching deck. */
const idea = (file: string, width: number, height: number, alt: string, extra: Partial<Img> = {}): Img => ({
  src: `/images/commit2fit/ideation/${file}`,
  alt,
  width,
  height,
  ...extra,
});

/** Full-resolution photos of the paper prototype. */
const paper = (file: string, width: number, height: number, alt: string, extra: Partial<Img> = {}): Img => ({
  src: `/images/commit2fit/paper-prototype/${file}`,
  alt,
  width,
  height,
  ...extra,
});

export const commit2fit: Project = {
  slug: "commit2fit",
  heroImage: {
    src: "/images/commit2fit/hero-gemini.jpg",
    width: 1280,
    height: 832,
    alt: "Pixel-art illustration of four people trail running single file along a hillside path in warm sunset light, above a river valley with a small village.",
    stripeRgb: "50 36 33",
    focus: "72% 50%",
  },
  homeDeck: {
    background: "linear-gradient(160deg, #eef2eb, #d3ded0 55%, #fbd0c9)",
    phone: { src: "/images/commit2fit/home/phone-dashboard.webp", width: 520, height: 965, alt: "The Commit2Fit dashboard on a phone: a welcome message, a 5k goal with weekly progress, and a 12 day streak." },
    cards: [
      {
        front: { src: "/images/commit2fit/home/front-squats.webp", width: 560, height: 785, alt: "Half squats exercise card, front." },
        back: { src: "/images/commit2fit/home/back-squats.webp", width: 560, height: 785, alt: "Half squats exercise card, step-by-step directions." },
      },
      {
        front: { src: "/images/commit2fit/home/front-bent-over.webp", width: 560, height: 785, alt: "Bent-over horizontal abduction exercise card, front." },
        back: { src: "/images/commit2fit/home/back-bent-over.webp", width: 560, height: 785, alt: "Bent-over horizontal abduction exercise card, step-by-step directions." },
      },
      {
        front: { src: "/images/commit2fit/home/front-crossover.webp", width: 560, height: 785, alt: "Crossover arm stretch exercise card, front." },
        back: { src: "/images/commit2fit/home/back-crossover.webp", width: 560, height: 785, alt: "Crossover arm stretch exercise card, step-by-step directions." },
      },
      {
        front: { src: "/images/commit2fit/home/front-rotation.webp", width: 560, height: 785, alt: "Internal rotation exercise card, front." },
        back: { src: "/images/commit2fit/home/back-rotation.webp", width: 560, height: 785, alt: "Internal rotation exercise card, step-by-step directions." },
      },
      {
        front: { src: "/images/commit2fit/home/front-bracing.webp", width: 560, height: 785, alt: "Abdominal bracing exercise card, front." },
        back: { src: "/images/commit2fit/home/back-bracing.webp", width: 560, height: 785, alt: "Abdominal bracing exercise card, step-by-step directions." },
      },
    ],
  },
  cardVideo: {
    src: "/images/commit2fit/wix/mid-fidelity.mp4",
    poster: "/images/commit2fit/wix/mid-fidelity-poster.jpg",
    mask: "/images/commit2fit/wix/phone-mask-titanium.png",
    width: 732,
    height: 1358,
    alt: "Screen recording of the Commit2Fit mid-fidelity prototype, starting on the welcome screen and moving through the app.",
    background: "linear-gradient(160deg, #eef2eb, #d3ded0 55%, #fbd0c9)",
  },
  headerImage: {
    src: "/images/commit2fit/wix/hero-slide.jpg",
    width: 2400,
    height: 1484,
    alt: "The Commit2Fit companion app open on a phone, beside a fan of exercise cards, on a wooden table with trailing plants.",
    stripeRgb: "118 62 9",
  },
  showcase: { id: "I58s0mZ8LKg", title: "Commit2Fit: Final Showcase", label: "Watch the final showcase", poster: "/images/commit2fit/wix/showcase-thumb.jpg" },
  heroMedia: "Image: hero shot of the Commit2Fit app screens with the exercise cards",
  name: "Commit2Fit",
  kicker: "UX case study · Health and wellness",
  headline:
    "Habit-stacking cards and a companion app that help adults stick to at-home physical therapy through community accountability.",
  result: "A concept for the 30–50% of adults who stop their at-home therapy routines.",
  status: { label: "Concept", tone: "blue" },
  tags: ["Mobile app", "Health and wellness"],
  role: "UX designer and researcher · 10 weeks",
  wideText: true,
  highlightBold: true,
  cardSummary:
    "Habit-stacking cards and a companion app that help adults stick to at-home physical therapy through community accountability.",
  stats: [
    { value: "50M+", label: "U.S. adults in PT each year" },
    { value: "30–50%", label: "stick to at-home exercises" },
    { value: "10 weeks", label: "Fall 2025" },
    { value: "4", label: "person team" },
  ],
  hideStats: true,
  meta: [
    { label: "Role", value: ["UX designer", "Researcher"] },
    { label: "Duration", value: "Fall 2025 — 10 Weeks" },
    { label: "Team", value: ["Raquel Eisele", "Molly Dicke", "Liz Stolnicki", "Hayley Stout"] },
    { label: "Project Type", value: "4-Person Group Project (UW HCDE)" },
  ],
  tldr: [
    {
      label: "Problem",
      href: "#problem",
      text: "Over 50 million adults in the U.S. go to physical therapy each year, and only about 30-50% adhere to their at-home exercise routines, leading to reduced recovery outcomes.",
    },
    {
      label: "Solution",
      href: "#design-solution",
      text: "Commit2Fit leverages the power of habit stacking and community accountability through a set of cards and companion app.",
    },
    {
      label: "Impact",
      text: "By improving consistency and motivation outside the clinic, Commit2Fit will enhance adherence to at-home physical therapy plans and ultimately support faster, more effective recovery.",
    },
  ],
  sections: [
    {
      heading: "Problem",
      title: "Up to 70% of adults don't do their at-home PT exercises",
      numbered: true,
      cardCols: 3,
      intro: "Our secondary research found:",
      cards: [
        {
          title: "Going to PT ≠ Improvement",
          text: "Adults experiencing physical limitations often turn to physical therapists to help them improve their physical capabilities. However, many patients have difficulties transitioning from their first appointment with a physical therapist to experiencing the improvement that they seek.",
        },
        {
          title: "Recovery can be Lonely",
          text: "It’s not often that someone with an injury in need of rehabilitation has connections with others going through the same experiences at the same time. This can lead to frustration and uncertainty in the way they are progressing.",
        },
        {
          title: "Changing Routine is Hard",
          text: "For many, the issue is finding the motivation to get started and to continue doing their exercises consistently. There are no PT-specific resources to assist in reducing the mental load of implementing the exercises into an existing routine.",
        },
      ],
    },
    {
      heading: "Design Question",
      statement: true,
      paras: [
        "How might we help adults effectively complete at home therapy routines to achieve their desired outcomes?",
      ],
    },
    {
      heading: "Research",
      title: "5 semi-structured interviews + a 29 respondent survey",
      cardCols: 3,
      paras: [
        "We conducted semi-structured interviews with 2 physical therapists and 3 former physical therapy patients.",
        "Three themes pointed us to a solution. By connecting the findings below, we aimed to lessen the resistance of working exercises into routines and make the path to reaching goals easier.",
      ],
      cards: [
        {
          title: "Lack of Motivation",
          icon: c2f("finding-motivation.png", 280, 280, "Illustration of two hilltops with winding paths up to flags."),
          text: "It is clear that lack of motivation is a common thread throughout those in Physical Therapy who have Home Exercise Plans assigned to them.",
          solution: "Implement habit stacking & community accountability to assist with motivation",
        },
        {
          title: "Working towards Goals",
          icon: c2f("finding-goals.png", 280, 280, "Illustration of a folded map with a dotted route."),
          text: "Setting and working towards goals and clear exercise expectations were mentioned many times as being a motivating factor.",
          solution: "Encourage the setting & tracking of milestones and progress towards personal goals",
        },
        {
          title: "How & Why Matters",
          icon: c2f("finding-how-why.png", 280, 280, "Illustration of a head in profile with a question mark."),
          text: "Knowing how to do their assigned exercises and why they are doing each specific movement is motivating because they know how it makes a difference.",
          solution: "Include directions for how to complete exercises presented via multiple modalities",
        },
      ],
    },
    {
      heading: "Ideation",
      galleryMid: {
        cols: 1,
        items: [
          c2f("ideation-board.webp", 2000, 790, "A board of brainstorm sketches grouped into ten themes: Calibrator, Strava, Pain, Bracelets, Cards, Digital tutor, Creating environment, Virtual Community, Physical Community, and Physical reminders."),
        ],
      },
      sketchViewer: {
        title: "Browse the individual sketches",
        images: [
          idea("sketch-01.jpg", 2048, 1404, "Sketch: a kit shape placed on a desk, with an open box of pieces nearby and a note to place the kit on or off a spot to signify use."),
          idea("sketch-02.jpg", 1573, 2028, "Sketch: Community Park and PT collab, with a pull-up frame for strength, a balance bowl, and a rack of resistance bands."),
          idea("sketch-03.jpg", 1153, 2048, "Sketch: a screen of leg lifts above a digital friend that encourages the patient and tracks their exercises."),
          idea("sketch-04.jpg", 2048, 1433, "Sketch: a TV with a person exercising and arrows to follow, noted as similar to Wii Fit or Kinect."),
          idea("sketch-05.jpg", 1783, 1588, "Four-panel storyboard sketch: a reminder to go outside, a prompt asking how you will make it there, and a message on a screen."),
          idea("sketch-06.jpg", 1427, 2048, "Sketch: a card deck to motivate, with Day 1 create your environment, Day 2 your trigger, Day 3 visualize your goal, and Day 4."),
          idea("sketch-07.jpg", 2048, 1374, "Sketch: a stack of flashcards; one side shows the exercise and the other shows what it will lead to."),
          idea("sketch-08.jpg", 2048, 1351, "Sketch: a bracelet with a marquee message from other patients or the PT, and haptic feedback notifications."),
          idea("sketch-09.jpg", 1354, 755, "Sketch: a toothbrush counter for habit stacking: rotate it each time you do the activity."),
          idea("sketch-10.jpg", 1577, 2048, "Sketch: a circle of lights that light up when each friend works out, with a button you press when you complete an exercise."),
          idea("sketch-11.jpg", 1520, 2048, "Sketch: a gingerbread-shaped body outline for tracking pain, with notes about PT programs."),
          idea("sketch-12.jpg", 1354, 863, "Sketch: Strava 4 PT, an app on a phone that logs what you did."),
          idea("sketch-13.jpg", 1356, 2048, "Sketch: a watch whose bands grow as you do your reps, leading to a Today's Summary with progress rings."),
          idea("sketch-14.jpg", 1874, 1539, "Two-frame storyboard sketch: a stick figure at a table, then the same figure lifting a framed picture."),
          idea("sketch-15.jpg", 1354, 738, "Sketch: the PT Ghoul, a figure that vibrates and makes noise when you pass by, and only turns off once you've completed your PT for the day."),
          idea("sketch-16.jpg", 2048, 1310, "Sketch: a touch point on a target zone that corresponds to information in an app."),
          idea("sketch-17.jpg", 1728, 1573, "Sketch: stick figures moving around and a pair interacting in the foreground."),
          idea("sketch-18.jpg", 2048, 1266, "Sketch: a mentorship program that matches patients with people who have gone through the same PT regimen."),
          idea("sketch-19.jpg", 2048, 1345, "Sketch: a weekly or monthly kit with equipment, exercises, a brochure, and cards."),
          idea("sketch-20.jpg", 1382, 525, "Sketch: Your PT Sanctuary, a tent for a person to do PT in."),
          idea("sketch-21.jpg", 2048, 1020, "Sketch: Your PT Sanctuary #2, a decorative display for your PT equipment to make it more seen."),
          idea("sketch-22.jpg", 1382, 1180, "Sketch: Stairs for PT, a staircase with added extra steps for PT exercises."),
          idea("sketch-23.jpg", 1218, 2048, "Sketch: a PT vibe gym without the PTs, with a mirror, PT tools, and a table to gather and chat."),
          idea("sketch-24.jpg", 1375, 791, "Sketch: TV assistance, a screen asking if you would like to add PT to your day."),
          idea("sketch-25.jpg", 1389, 2048, "Sketch: app screens for education, with today's exercises, a prompt to break your goal down, and habit stacking tips."),
          idea("sketch-26.jpg", 1314, 1424, "Sketch: Goal Progress, adding a ring for each step or time you do PT, shown as a stack of rings beside a thermometer that fills toward a goal."),
          idea("sketch-27.jpg", 1314, 786, "Sketch: Mindful Pain Meditation, a figure putting weight on the pain area to get body connection."),
          idea("sketch-28.jpg", 741, 2048, "Sketch: Strava, kinda, an app screen listing 3x leg press sets above a progress graph."),
          idea("sketch-29.jpg", 1208, 2048, "Sketch: a mirror with lights and rep counters around its edge, and a bluetooth wristband."),
          idea("sketch-30.jpg", 1271, 2048, "Sketch: the connection bracelet, which connects you with people who have your same injury, lets you make a friend, sync your bracelets, and see how your buddy is doing; it buzzes when your buddy completes their PT."),
        ],
      },
      paras: [
        "As a group we held a quick brainstorming session where we challenged ourselves to sketch solutions that could address our research findings and goals.",
        "From those initial sketches, we were able to identify 10 key themes across the 30 ideas.",
      ],
      intro: "After reviewing our goals for this solution, we decided to focus on",
      imageCards: [
        {
          text: "A card that could educate and connect to existing technology.",
          image: idea("direction-1.png", 2048, 1535, "Sketch of the card concept: a watch and education cards that connect through NFC, with a workout tracker and motivation cards."),
          description: [
            "This idea consists of a deck of flashcards, with one side pointing to a specific muscle group & exercise and the other side showing examples of the types of activities these exercises will empower you to do (could be digital). These cards could have categories of either exercise type or intensity, with physical therapists using them to build a plan (ex. This week complete #2 and #9). Like cue cards, users can hang them up in their home where they plan to do their physical therapy exercises. There would also be colors associated with each muscle group or type of exercise. The cards would be equipped with NFC technology and would transfer the exercise information, instructions, and data to your smartwatch. This makes it so that the smartwatch (or other wearable) could track your movements & provide haptic and visual feedback on whether the exercises were performed correctly, as well as track reps for each exercise. When your activity was complete, the application would display a summary of your session and progress towards your overall goal.",
          ],
        },
      ],
      subsections: [
        {
          heading: "Pivot - Alternate Use Cases Considered",
          collapsible: true,
          /** Shown without its own heading or divider, right under the card concept image. */
          noHeading: true,
          collapseLabel: "Alternate paths considered",
          paras: [
            "Although we pivoted away from these initial concepts, we gained many valuable insights from exploring these use cases. All features demonstrated ended up reappearing in our final product. We didn't choose to pursue these directions because they were not as effective at addressing our research findings and goals.",
          ],
          gallery: {
            cols: 2,
            items: [
              c2f("usecase-1.png", 2400, 2364, "Sketch from a driver’s seat with a hand on the wheel and a smartwatch buzzing a “Don’t forget” reminder. Caption: Alex’s watch reminds him to do his exercises when he gets home."),
              c2f("usecase-2.png", 2400, 1209, "Use case 2 of 4: a sketched scenario with its caption."),
              c2f("usecase-3.png", 2400, 1283, "Use case 3 of 4: a sketched scenario with its caption."),
              c2f("usecase-4.png", 2400, 1313, "Use case 4 of 4: a sketched scenario with its caption."),
            ],
          },
          intro: "We also explored two other product directions: an alarm clock and a light.",
          introFirst: true,
          imageCards: [
            {
              text: "An alarm clock that could alert the patient in their environment.",
              image: idea("direction-2.jpg", 2048, 1535, "Storyboard sketch of the alarm clock concept: a bedside alarm, a phone, an exercise in the home, a backyard stretch, and a smartwatch with a goal."),
              description: [
                "This idea consists of a smart alarm clock. In the morning, it gives a wake up alarm and gives the direction that, “you have 5 minutes to go outside”. It then gives recommendations of different exercises to do on the way out. This idea seeks to build upon the need for external motivation and help with creating habits. It does this by scheduling a time for the exercise in a consistent location. This design is intended to get the ball rolling. By habit stacking and creating a consistent environment, this design helps to eliminate mental blocks that may come from knowing you have to force yourself to exercise - you just have to get outside. After an exercise is complete an image of a custom goal is displayed reinforcing that the habit they are building is more valuable than the actions alone.",
              ],
            },
            {
              text: "A light that could connect communities of patients.",
              image: idea("direction-3.png", 1226, 1622, "Sketch of the Silicon Light Community concept: a dome of friends’ lights, a wearable rep counter, and handwritten notes on how it works."),
              description: [
                "This design consists of a dome shaped device that has bulbs that light up to represent each of your friends. When you finish your physical therapy routine for the day, you push a button and that button then lights up for you and your friends. If one of your community members sees that your button is not lit, they could send you a reminder to complete the activity for the day. This idea covered several of the user needs we found in our research, such as desire for community or group activities, being held accountable by the physical presence of someone, or someone knowing that you haven’t done your exercises, and a need for a reminder to do your exercises in a specific environment. It is more geared towards our “community seeker” archetype.",
              ],
            },
          ],
        },
        {
          heading: "User Archetypes",
          labelOnly: true,
          profiles: [
            {
              title: "“Goal Motivated”",
              image: c2f("archetype-goal.jpg", 2400, 2400, "Illustration of the Goal Motivated archetype."),
              groups: [
                {
                  label: "Core Needs:",
                  items: [
                    "Need a goal to work towards, and a process to do so (tracking, taking notes, etc.)",
                    "Success to them is seeing a metric improve or increase.",
                    "It is important to them to be able to measure their progress and see improvement",
                  ],
                },
                {
                  label: "Behaviors:",
                  items: [
                    "Always thinking of the “big picture” or end results to work towards in their lives.",
                    "Breaking down larger goals into smaller, attainable steps.",
                    "Struggles with fitting all of their goals into their day",
                    "Has a smartwatch and loves music as a form of motivation",
                    "Is willing to follow a plan or treatment that will ultimately help them in their efforts to reach their goals.",
                  ],
                },
              ],
            },
            {
              title: "“Community Seeker”",
              image: c2f("archetype-community.jpg", 2400, 2400, "Illustration of the Community Seeker archetype."),
              groups: [
                {
                  label: "Core Needs:",
                  items: [
                    "Wants more fun and silliness in their exercise",
                    "To return to full health so that they can exercise with their friends again",
                    "Needs a connection and trust with their PT in order to be motivated to keep going back",
                  ],
                },
                {
                  label: "Behaviors:",
                  items: [
                    "Chooses group activities over solo, such as group exercise classes, hikes with friends, etc.",
                    "Is more likely to stick to meaningful habits or activities if they are in community",
                    "Gravitates towards group therapy or apps to help them motivate themselves",
                    "May stop going to physical therapy if they don’t trust their therapist or don’t feel they are being listened to",
                    "Struggles with self-motivation, and needs external support to get started",
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      heading: "Design",
      subsections: [
        {
          heading: "User Flows",
          noHeading: true,
          gallery: {
            cols: 1,
            items: [
              c2f("userflow-1-clean.png", 2036, 959, "User flow diagram for setting up habit stacking in the companion app. A patient opens the Exercise tab and sees their weekly exercises. If a reminder is already set up, the app shows its details and asks whether to stack another habit; if not, it shows an Add a Reminder banner and asks whether they want a notification. They then select exercises and a start date, choose a time or, for location-based reminders, enable location sharing and pick a location, add an optional early reminder or repeat, and save.", { bare: true, diagram: "reminders",
                label: "User Flow 1",
                heading: "Set up habit stacking on companion app",
              }),
              c2f("userflow-2-clean.png", 1599, 802, "User flow diagram for planning exercises based on social connectivity. A buddy sends a nudge. If the patient wants to do today's exercise, a new session autoplays, they complete it, see the session summary, and land on the Community page where the Daily Buddy Challenge progress bar grows. If not, they long-press the notification to mark it complete or snooze it for 15, 30 or 60 minutes; a snooze brings a notification at the chosen time, otherwise the exercise is marked complete.", { bare: true, diagram: "nudge",
                label: "User Flow 2",
                heading: "Planning exercises based on social connectivity",
              }),
            ],
          },
        },
        {
          heading: "Prototypes",
          title: "From paper to mid-fidelity in four stages",
          stages: [
            {
              name: "Paper prototype",
              images: [
                paper("paper-1.jpg", 1800, 2400, "Paper prototype: a Let’s Get Physical welcome screen with App Store and Google Play buttons."),
                paper("paper-2.jpg", 1800, 2400, "Paper prototype: a home screen on sticky notes with a notification that the PT uploaded exercises, an accountability group prompt, and a tab bar."),
                paper("paper-3.jpg", 1800, 2400, "Paper prototype: a Calf Raises tutorial screen with a video placeholder and step-by-step directions."),
                paper("paper-4.jpg", 1800, 2400, "Paper prototype: a progress screen with a goal, rep counts, a progress chart, and a November calendar."),
                paper("paper-5.jpg", 1800, 2400, "Paper prototype: six notification strips, such as congratulating a friend on completing their exercises or sending a reminder."),
                paper("paper-6.jpg", 2400, 1800, "Paper prototype: Feed, Dashboard, and Leaderboard screens drawn on orange paper."),
              ],
            },
            {
              name: "Wireframes",
              video: {
                src: "/images/commit2fit/wix/wireframes.mp4",
                poster: "/images/commit2fit/wix/wireframes-poster.jpg",
                mask: "/images/commit2fit/wix/phone-mask.png",
                width: 732,
                height: 1358,
                alt: "Screen recording of the grayscale wireframes, starting on the Let’s Get Physical welcome screen and moving through the app.",
              },
            },
            {
              name: "Low-fidelity",
              video: {
                src: "/images/commit2fit/wix/low-fidelity.mp4",
                poster: "/images/commit2fit/wix/low-fidelity-poster.jpg",
                mask: "/images/commit2fit/wix/phone-mask.png",
                width: 732,
                height: 1358,
                alt: "Screen recording of the low-fidelity prototype, starting on an onboarding screen that reads Plan: set up times that your exercises will fit in your life.",
              },
            },
            {
              name: "Mid-fidelity",
              video: {
                src: "/images/commit2fit/wix/mid-fidelity.mp4",
                poster: "/images/commit2fit/wix/mid-fidelity-poster.jpg",
                mask: "/images/commit2fit/wix/phone-mask-titanium.png",
                width: 732,
                height: 1358,
                alt: "Screen recording of the mid-fidelity prototype, starting on the Commit2Fit welcome screen with a Get Started button and moving through the app.",
              },
            },
          ],
        },
        {
          heading: "Information Architecture",
          labelOnly: true,
          gallery: {
            cols: 1,
            items: [c2f("info-architecture.png", 1861, 1139, "Information architecture diagram of the Commit2Fit companion app. After onboarding, the Home screen leads to three main tabs: Exercises (new cards, sessions, weekly lists and reminders), Community (groups, challenges and the feed) and User profile (settings, goals and general reminders). Home also holds an alert, a start-session button and widgets for the buddy nudge, streak and goal progress.", { bare: true, diagram: "sitemap" })],
          },
        },
        {
          heading: "Style Guide",
          labelOnly: true,
          gallery: {
            cols: 2,
            items: [
              c2f("style-palette.jpg", 2400, 1896, "Color palette with primary, secondary, and accent colors, each labeled with its name, hex code, and CMYK value.", {
             heading: "Color Palette",
             caption: "Color Name · Hex Code (digital) · CMYK (for print)",
           }),
              c2f("style-variations.jpg", 2400, 1896, "Variations of each primary and accent color.", { heading: "Color Variations" }),
            ],
          },
        },
        {
          heading: "Color Coordinated Cards",
          paras: [
            "Each accent color and its variations is associated with a different main muscle group targeted by the exercise.",
          ],
          gallery: {
            layout: "dock",
            cols: 5,
            items: [
              c2f("card-legs.jpg", 1276, 1528, "Exercise card color-coded for legs.", { title: "Legs", bare: true }),
              c2f("card-back.jpg", 1276, 1528, "Exercise card color-coded for back.", { title: "Back", bare: true }),
              c2f("card-arms.jpg", 1276, 1528, "Exercise card color-coded for arms.", { title: "Arms", bare: true }),
              c2f("card-chest.jpg", 1276, 1528, "Exercise card color-coded for chest.", { title: "Chest", bare: true }),
              c2f("card-abs.jpg", 1276, 1528, "Exercise card color-coded for abdominals.", { title: "Abdominals", bare: true }),
            ],
          },
        },
      ],
    },
    {
      heading: "Design Solution",
      title: "Cards + Companion App was the solution",
      paras: [
        "A set of cards and a companion app that leverage the power of habit stacking and community accountability to help adults adhere to their at-home physical therapy plans.",
      ],
      intro: "Key Features",
      bullets: [
        "Habit stacking guidance",
        "Online PT community",
        "Exercise education",
        "Goal-focused tracking",
        "Tech-free guidance options",
      ],
      splitGallery: true,
      gallery: {
        cols: 1,
        items: [c2f("solution-overview.png", 1491, 1291, "Overview of the Commit2Fit companion app screens and exercise cards.", { bare: true })],
      },
      features: [
        {
          heading: "Adapting Exercises into Existing Routines",
          paras: [
            "Habit stacking is a method to create new habits by linking them to existing ones. Patients are more likely to complete their exercises if they are **reminded in a time of transition** between activities or before/during/after an **existing habit** such as brushing their teeth, coming home from work, or brewing their morning coffee.",
            "With this feature, patients have fewer barriers in introducing new exercises into their existing routine.",
          ],
          chips: true,
          imageWide: true,
          listLabel: "Opt-in notifications",
          listIntro: "Completely customizable by:",
          list: ["Exercise(s)", "Time-based OR Location-based", "Repetition", "Early reminder"],
          image: c2f("solution-habit-stacking-tight.png", 2156, 2066, "Companion app screens for setting up habit stacking and opt-in notifications.", { bare: true }),
        },
        {
          heading: "Building Accountability through Online Community",
          paras: [
            "Personalized, **community-driven** support groups that connect people navigating similar physical therapy journeys - motivating them through shared accountability, friendly competition, and encouragement to complete their exercises more consistently. Patients can opt in to these features.",
          ],
          chips: true,
          list: [
            "PT Focused Group Participation",
            "Daily Buddy Challenges",
            "Daily Leaderboard",
            "Community Encouragement Feed",
            "Progress & Goal Sharing",
          ],
          image: c2f("solution-community-tight.png", 951, 910, "Companion app community screens with a buddy challenge, a daily leaderboard, and an encouragement feed.", { bare: true }),
        },
        {
          heading: "Increasing Confidence through Education",
          paras: [
            "Simple, **instructive physical and digital exercise cards** designed for PT patients, delivered in small, manageable sets to serve as effective reminders. When paired with the companion app videos, the system builds confidence, clarifies purpose, and reinforces that exercises are achievable and meaningful.",
          ],
          list: [
            "Incremental distribution of cards by PT to prevent overwhelm and guide progression",
            "Form improvement tips",
            "QR code on card opens digital version in app",
            "Step-by-Step written, video, and audio guidance",
            "Frequency and duration guidance",
            "Muscle group color coding for immediate focus",
          ],
          image: c2f("solution-education-tight.png", 1342, 1655, "Physical exercise cards beside the companion app’s digital exercise guidance.", { bare: true }),
        },
        {
          heading: "Helping Motivate through Prioritizing Personal Goals",
          paras: [
            "Having a personal goal outside of your Physical Therapy achievements can **help with motivation** because it is valuable to the individual patient. Recovery progress can be linked to an activity they previously enjoyed that they want to be able to partake in again.",
          ],
          list: [
            "Lifetime Statistics Tracked",
            "Progress bar shown around goal icon and adjusts daily",
            "Goals can be adjusted at any time",
            "Milestones can break down long term goals into achievable short-term targets",
            "Seeing friend's goals adds interest and a level of humanity to recovery",
          ],
          image: c2f("solution-goals-tight.png", 657, 1322, "Companion app goal screens with a daily progress ring, lifetime statistics, and milestones.", { bare: true }),
        },
      ],
    },
    {
      heading: "Reflection",
      title: "What I learned and what I'd do next",
      cardCols: 3,
      paras: [
        "Commit2Fit is a concept, so what I took from it is as much about process as outcome.",
      ],
      cards: [
        {
          title: "What worked",
          text: "Tying every feature back to a research finding kept the project focused. Sketching 29 ideas and then pivoting from an alarm clock and a light to cards plus an app gave us a stronger direction than any single early idea.",
        },
        {
          title: "What I'd do differently",
          text: "We haven't tested Commit2Fit with real patients or physical therapists yet. I'd put the mid-fidelity prototype in front of people mid-recovery to see whether habit stacking and buddy nudges actually change what they do at home.",
        },
        {
          title: "What's next",
          text: "Measure adherence over several weeks, work with PTs on how cards are handed out, and check that the app works for people who are in pain or less comfortable with technology.",
        },
      ],
    },
  ],
};
