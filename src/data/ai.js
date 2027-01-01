import { ROUTE_PATHS } from "../routes.js";

// The framework's name is set once here so it can be changed in one place.
const FRAMEWORK = "Steer";

export const META = {
  path: ROUTE_PATHS.ai,
  title: "AI Services | DahmsIO",
  description:
    "DahmsIO helps you evolve your business with AI: team workshops, custom assistants and tools, AI automation, and full AI transformation.",
};

export const HERO = {
  eyebrow: "AI",
  heroPrefix: "Turn AI into the",
  heroAccent: "fulcrum of your business",
  heroSubcopy:
    "We can train your team, automate processes with AI embedded, or rebuild the whole business around AI, and we'll help you work out where to start.",
  primaryCtaLabel: "Scope an AI project",
};

// Hero mockup: RequestFlowMockup. A cleaning company's customer asks for a quote, and the
// conversation runs down the process to a booked job. The figures are illustrative and add up.
export const MOCKUP = {
  stages: [
    "Customer asks for a quote",
    "AI does the work",
    "Human gives final approval",
    "Customer confirms",
    "AI books the job",
  ],
  request: "Can you quote weekly cleaning for our new office, starting on the 14th?",
  steps: ["Read the request", "Checked the crew schedule", "Priced the job and drafted the quote"],
  draft: {
    message: "Hi Sam, our Tuesday crew can start on the 14th.",
    lines: [
      { item: "4 weekly visits at $240", amount: "$960" },
      { item: "First-visit deep clean", amount: "$180" },
    ],
    total: { item: "First month", amount: "$1,140" },
  },
  waiting: { status: "Waiting for your approval", action: "Approve and send" },
  approved: "Approved and sent",
  confirmation: "That works for us. See you on the 14th!",
  followUp: ["Added the visits to the crew's calendar", "Sent Sam a booking confirmation", "Scheduled the first invoice"],
  label: "Example: a cleaning company's quote request, from first message to booked job",
};

export const SUBSERVICE_GROUPS = [
  {
    eyebrow: "What we do",
    heading: "Train one team or transform the whole company.",
    paragraphs: [
      "Some of your teams are using AI already, but each in their own way, and it saves them an hour here and there. The true value comes when everybody can use AI to an advanced degree and it's integrated directly into your workflows.",
      "The biggest opportunity goes beyond daily tasks: evolving the business itself around AI, with a long-term vision and strategy that shape how you operate, compete, and grow.",
      "If you're not sure which service best fits your current need, start with a workshop and we will uncover where AI could help your business the most.",
    ],
    numbered: true,
    items: [
      {
        number: "01",
        id: "ai-workshops",
        // RESERVED, unrouted, same as every `slug` on the other service pages.
        slug: "/ai/workshops/",
        title: "AI Workshops",
        outcome: "Get your team trained-up and using AI in a more advanced way for their everyday work.",
        body: "Generic AI training is easy to forget. We build each workshop around your business, so people practice on their own tasks. We also look at how each team works, then finish by choosing where AI would add the most value and which ideas you could implement quickly.",
        symptoms: [
          "Some people on your team use AI every day and others haven't touched it",
          "You're paying for AI tools and can't tell whether they're helping",
          "You've been pitched AI and want a plain answer on what's worth the investment",
        ],
        deliverables: [
          "Hands-on sessions built around your team's own work",
          "Prompts and examples your team can keep using afterward",
          "Ground rules for using AI safely, including what information to keep out of it",
          "A ranked list of where AI would help most, and which ideas are most valuable to implement",
        ],
      },
      {
        number: "02",
        id: "ai-assistants-tools",
        slug: "/ai/assistants-tools/",
        title: "AI Assistants & Tools",
        outcome: "AI that knows your business, built into your own processes and operation.",
        body: "We put your company's own information at the center of the AI we build. Wherever possible, it's built directly into or connected to the tools, systems, and software you already use. The AI can read from all of your systems together, so you can see the state of your business at any point in time. If nothing easily fits your current tools, we can build something more customized. We'll decide with you what's worth building and what isn't before any work begins.",
        symptoms: [
          "Getting an answer means digging through several sources, and simply searching for info steals your team away from more valuable tasks",
          "Knowing where a project stands means checking several tools, chasing updates, and pulling it all together yourself",
          "You tried a public AI tool and it didn't know enough about your business to be useful",
        ],
        deliverables: [
          "An assistant that knows your business's own information",
          "Connections to the systems you already use, so every response from AI has awareness of the present state of your business",
          "AI features added to the software your team already uses",
          "Access controls, so people only see what they're meant to",
          "Testing on your team's own questions before launch",
        ],
        crossLink: {
          before: "An assistant is only as good as the information behind it. Getting that in order is ",
          linkText: "Data Foundations",
          after: ".",
          to: ROUTE_PATHS.data,
        },
      },
      {
        number: "03",
        id: "ai-automation",
        slug: "/ai/automation/",
        title: "AI Automation",
        outcome: "Automation with the skills to take on your most complex, tedious tasks.",
        body: "Standard automation follows fixed rules, so it only handles steps that are the same every time. AI adds skills on top of those rules: it can read and summarize, research a question online, compare options, draft a response, and decide what should happen next. When a customer emails a request, for example, AI can work out what they need, look up the details, and prepare a reply for your team to approve. We build those skills into your workflows, connect them to the systems you already use, and agree with you which decisions still go to a person.",
        symptoms: [
          "A process is too complex or varied for standard automation, so your team still does it by hand",
          "Routine tasks need some quick research or a judgment call before they can move forward",
          "Someone reads every incoming email or form to decide where it goes next",
          "You want software that takes action across your tools, and stops when you want it to",
        ],
        deliverables: [
          "Workflows that read, research, sort, draft, and update records on their own",
          "Assistants that can take action in the tools you already use",
          "Rules that link several steps into one process that runs on its own",
          "Built-in human approval steps when you want a person to make or approve a final decision",
          "A record of what the AI did, so you can check its work",
        ],
        crossLink: {
          before: "",
          linkText: "Workflow Automation",
          after: " is the foundation. Once it's in place, we can add AI on top of it.",
          to: ROUTE_PATHS.technology,
        },
      },
      {
        number: "04",
        id: "ai-transformation",
        slug: "/ai/transformation/",
        title: "AI Transformation",
        outcome: "Rebuild how your business operates, with AI at the center.",
        body: `Adding AI to the way you already work has a ceiling. A full transformation redesigns the core of your business with AI as the fulcrum: how you sell, deliver, manage services, and make decisions. We lead that work over several months using ${FRAMEWORK}™, our own AI transformation framework. We're embedded with your leadership team and your operations throughout the process, outlining your transformation and helping you with change management within the business.`,
        symptoms: [
          "You have AI projects in several departments and no overall plan",
          "Your leadership team agrees AI matters, but nobody owns it",
          "You've bought the tools and can't point to what they've changed in the numbers",
          "You can picture a competitor built around AI, and you'd like to get there first",
        ],
        deliverables: [
          "An executive assessment of where your business stands on AI, with baselines for time, cost, and margin",
          "A long-term AI vision and growth strategy, shaped with and owned by your leadership team",
          "A new operating model that sets out how your teams, roles, workflows, and systems work around AI",
          "A phased transformation roadmap, with investment priorities ranked by business value",
          "Priority workflows redesigned and fully implemented, with results measured against your baselines",
          "An AI governance framework that gives your board, clients, and regulators confidence",
          "A change management program that prepares your people to run and keep improving the business after we leave",
        ],
      },
    ],
  },
];

export const PIPELINE_EYEBROW = `The ${FRAMEWORK}™ framework`;
export const PIPELINE_HEADING = "From AI experiments to an AI-first business.";
export const PIPELINE_INTRO = `We studied ten AI transformation models from the leading management consultancies, along with university research and industry benchmarks, and combined the strongest thinking into one framework: ${FRAMEWORK}. It takes your leadership team from a clear starting point to a business that runs with AI as its fulcrum.`;

export const PIPELINE = [
  {
    label: "STEP 01",
    title: "Assess",
    description: "Establish where the business stands on AI today, and set the baselines for measuring progress later.",
  },
  {
    label: "STEP 02",
    title: "Chart",
    description: "Define the vision, strategy, and operating model, then build the roadmap to deliver them.",
  },
  {
    label: "STEP 03",
    title: "Launch",
    description: "Redesign and implement priority workflows first, and prove their value before proceeding further.",
  },
  {
    label: "STEP 04",
    title: "Expand",
    description: "Scale what works across the business, hand it over to your teams, and refresh the strategy as AI continues to advance.",
    highlighted: true,
  },
];

export const CTA = {
  heading: "Find out where AI belongs in your business.",
  text: "We'll look at how you work today, where AI would make the biggest difference, and whether you need a workshop, a single build, or a full transformation.",
  buttonLabel: "Speak to a partner",
};
