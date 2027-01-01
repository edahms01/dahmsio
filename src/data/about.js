import { ROUTE_PATHS } from "../routes.js";

// Approved copy, Nov 2026 update. Company voice ("we"/"our") throughout except
// FOUNDERS_NOTE, the one deliberate first-person exception (paired with the headshot). No em
// or en dashes anywhere, Oxford comma in every list of three or more, no employer names.
// Positioning is "businesses of any size, scoped and priced to fit your goals" — keep it that
// way in any future edits here.
// "fifteen years" (London tenure, not total career length) is the current figure per Eric's
// 2026-08 rewrite — update if it drifts out of date.

export const META = {
  path: ROUTE_PATHS.about,
  title: "About | DahmsIO",
  description:
    "DahmsIO brings data, technology, and AI expertise to businesses of any size. Founded by Eric Dahms and backed by a network of specialists.",
};

export const HERO = {
  eyebrow: "About",
  heroPrefix: "Global experience,",
  heroAccent: "applied to your business",
  heroSubcopy:
    "Our team has spent careers solving data and technology problems inside large, complex organizations. DahmsIO brings that experience to businesses of any size, scoped and priced to fit your goals.",
  primaryCtaLabel: "Get in touch",
};

// Hero mockup: GlobeMockup, the headline as a picture.
export const MOCKUP = {
  alt: "A globe made of small squares. Lines from places around the world lead to one solid square in the center.",
};

export const BACKGROUND = {
  eyebrow: "Background",
  heading: "Enterprise capability, brought within reach.",
  paragraphs: [
    "Most businesses aren't short on tools or data. They're short on the time to get value from them. Numbers get reconciled by hand, the same spreadsheet gets rebuilt every month, and everyone works around systems that don't talk to each other.",
    "None of that is a technology problem. The fixes have existed for years, but most of them assume someone in-house has the time to set them up and keep them running.",
    "DahmsIO exists to put that innovation and intelligence to work for you. Twenty years of building data and technology systems for large organizations means we know which parts matter for a business like yours, and which you can safely leave out.",
    "You might know what's broken, or you might not be sure where to start. Either way, we begin with a clear look at where you are and where you want to go next.",
  ],
};

export const HOW_WE_WORK = {
  eyebrow: "Our network",
  heading: "The right specialist for each part of the job.",
  paragraph:
    "Very few people are expert in infrastructure, data science, software engineering, and product development combined. We build each team from a vetted network of specialists, chosen for the work in front of us. You get the right people for the problem, and one person accountable for the whole project.",
};

// "Our network" graphic: PartnerNetworkMockup. The order of the specialists sets where each sits.
// `needed` ones have a solid line to the partner; the rest are dashed.
export const NETWORK = {
  specialists: [
    { name: ["Data", "Scientist"], needed: true },
    { name: ["Cloud", "Architect"], needed: false },
    { name: ["Backend", "Engineer"], needed: true },
    { name: ["UX", "Designer"], needed: false },
    { name: ["Security", "Specialist"], needed: true },
    { name: ["DevOps", "Engineer"], needed: false },
  ],
  hub: { title: "Engagement Partner", subtitle: ["Your single", "point of contact"] },
  youLabel: "You",
  alt: "An engagement partner searches a network of specialists and brings in the ones a project needs: here, a data scientist, a backend engineer, and a security specialist. You deal with one person, the engagement partner.",
};

// Ordered from smallest commitment to largest.
export const WORKING_TOGETHER = {
  eyebrow: "Working together",
  heading: "Three ways to work with us.",
  models: [
    {
      title: "Advisory",
      description:
        "We assess where you stand, find what's holding the business back, and give you a roadmap. Run it yourself or bring it back to us.",
    },
    {
      title: "Project",
      description:
        "We design, build, and hand over a finished system, with the documentation your team needs to run it.",
    },
    {
      title: "Ongoing partner",
      description:
        "We act as your data and technology department, with a set number of hours each month for maintenance, improvements, and new work.",
    },
  ],
  note: "You can start with one and move to another as your needs change.",
};

export const HEADSHOT = {
  // AppWindowMockup's fake browser-chrome filename label, not the actual served path (see
  // src below) — kept as the display name shown in the mock titlebar.
  filename: "eric_dahms.jpg",
  src: "/founder-photo.jpg",
  alt: "Eric Dahms, founder of DahmsIO",
};

export const FOUNDERS_NOTE = {
  eyebrow: "Founder's Note",
  heading: "A note from our founder",
  paragraphs: [
    "I grew up in Westbrook, Maine, and I've spent the last fifteen years in London, building data and technology systems for large multinational companies.",
    "I've stayed hands-on the whole time: designing and shipping custom products, building data platforms and automations with engineering teams, and now creating AI tools. I can tell you quickly and honestly what today's technology will do for your business and, just as usefully, what it won't.",
    "I'm building DahmsIO to bring that experience to businesses that haven't had access to it. For bigger projects, I bring in specialists I've worked alongside for years, so you get a full team with one person accountable. If you want more from your data or technology, send us a message and let's talk.",
  ],
  // Source copy styles the signature as "— Eric Dahms, Founder" with a leading em dash;
  // omitted here since the page-wide "no em dash" constraint takes precedence over that one
  // styling choice.
  signature: "Eric Dahms, Founder",
  portfolio: { label: "View my portfolio", href: "https://eric.dahms.io" },
  credentials: [
    "MSc International Economics, University of Essex",
    "BSc Marketing & Information Technology, Bentley University",
    "Certified Product Manager",
    "Certified Google Cloud Leader",
  ],
};

export const CTA = {
  heading: "Work with us.",
  text: "You'll deal with one person who learns your company in depth and brings in the right specialists as your plans grow.",
  buttonLabel: "Speak to a partner",
};
