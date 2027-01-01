import { ROUTE_PATHS } from "../routes.js";
import { NAV_CTA_LABEL } from "./site.js";

export const META = {
  path: ROUTE_PATHS.home,
  title: "DahmsIO | Where innovation meets intelligence",
  description:
    "DahmsIO helps businesses of any size move forward with data, technology, AI, and consulting, scoped and priced to fit your goals.",
};

// heroAccent has no trailing period — Home.jsx appends it, same convention as
// InteriorPageTemplate/About's {heroPrefix} <span>{heroAccent}.</span> pattern.
// primaryCtaLabel reuses NAV_CTA_LABEL rather than its own string since the hero button and
// the nav CTA are meant to say the same thing site-wide; single-sourced here instead of a
// third hardcoded copy.
export const HERO = {
  heroLine1: "Where innovation",
  heroPrefix: "meets",
  heroAccent: "intelligence",
  heroSubcopy:
    "We partner with ambitious leaders to design and build the next evolution of their business, driving growth, resilience, and lasting competitive advantage.",
  primaryCtaLabel: NAV_CTA_LABEL,
  secondaryCtaLabel: "Explore services",
};


export const SERVICES_EYEBROW = "What we do";
export const SERVICES_HEADING = "Four ways we move your business forward.";

export const METHODOLOGY_EYEBROW = "How we work";
export const METHODOLOGY_HEADING = "Check-ins before every phase, so nothing surprises you.";
export const METHODOLOGY_TEXT =
  "Every project follows the same steps, with regular check-ins scheduled. If your needs change, we adjust the plan, and you always know where things stand.";

export const SERVICES = [
  {
    title: "Data",
    description:
      "We pull your scattered data into one place and turn it into reports and forecasts you can trust.",
    bullets: [
      "Data Foundations",
      "Reporting & Dashboards",
      "Analytics & Forecasting",
      "Data Science & Machine Learning",
    ],
    href: ROUTE_PATHS.data,
    linkLabel: "See Data",
    icon: "square",
  },
  {
    title: "Technology",
    description: "We build software, connect your systems, and automate manual work.",
    bullets: [
      "Custom Software Development",
      "Systems Integration",
      "Workflow Automation",
    ],
    href: ROUTE_PATHS.technology,
    linkLabel: "See Technology",
    icon: "circle",
  },
  {
    title: "AI",
    description:
      "We train your team, build AI into your tools and workflows, and lead full transformations.",
    bullets: ["Workshops", "Assistants & Tools", "Automation", "Transformation"],
    href: ROUTE_PATHS.ai,
    linkLabel: "See AI",
    icon: "diamond",
  },
  {
    title: "Consulting",
    description: "We help you decide what to do next, and bring in experienced people to get it done.",
    // 5 bullets here vs. 3 or 4 on the cards above — Consulting has 5 sub-services
    // (3 Advisory + 2 Talent) and Eric's call was to list all of them rather than force a
    // match with the other cards.
    bullets: [
      "Assessment & Audit",
      "Strategy & Roadmap",
      "Product & Delivery",
      "Embedded Specialists",
      "Interim Leadership",
    ],
    href: ROUTE_PATHS.consulting,
    linkLabel: "See Consulting",
    icon: "triangle",
  },
];

export const METHODOLOGY_STEPS = [
  {
    number: "01",
    title: "Discover",
    description:
      "We map your goals, data, and systems, whether you know exactly what you need or are still defining it.",
  },
  {
    number: "02",
    title: "Strategize",
    description:
      "We design the approach around your industry, timeline, and budget, and agree up front how to measure success.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "We deliver end to end, whether that's a new platform or new capabilities connected into what you already run.",
  },
  {
    number: "04",
    title: "Optimize",
    description:
      "We measure, refine, and maintain systems to keep your data and technology running smoothly as your business grows.",
  },
];

// What working with us is like on the commercial side: no lock-in, price first, ownership, and
// plain advice. Every line here is a promise, so only add one we keep on every project.
export const PRINCIPLES = {
  eyebrow: "Our principles",
  heading: "We earn the next project.",
  items: [
    {
      lead: "Start with one project.",
      body: "You don't need a long-term contract to work with us, and there's no minimum project size. Ongoing support is there if you want it.",
    },
    {
      lead: "Know the price first.",
      body: "You get a written scope, a price, and an estimated timeline before work starts. If something changes, we talk to you before it affects the bill.",
    },
    {
      lead: "Own what we build.",
      body: "The code, data, and accounts are in your name from day one. We document the work so another developer can pick it up.",
    },
    {
      lead: "Get advice in plain English.",
      body: "We'll tell you what something does, what it costs, and whether you need it. If a smaller fix will do, we'll say so.",
    },
  ],
};

export const CTA = {
  heading: "Define the next evolution of your business.",
  text: "If you know the business needs to evolve but not yet how, we can help. We'll assess where you stand today, recommend where to take the company, and build the strategy and the team to deliver it.",
  buttonLabel: "Speak to a partner",
};
