import { ROUTE_PATHS } from "../routes.js";

export const META = {
  path: ROUTE_PATHS.contact,
  title: "Contact | DahmsIO",
  description: "Tell us about your data, technology, or AI challenge and we'll start planning your tech future.",
};

export const HERO = {
  eyebrow: "Contact",
  heroPrefix: "Let's talk about your",
  heroAccent: "next steps",
  heroSubcopy: "You don't need to have the answer yet. Tell us what you're dealing with, and we'll take it from there.",
  primaryCtaLabel: "Jump to the form",
};

// Hero graphic: EmailMockup. No response-time claim (deliberately dropped per Eric's review, as it's
// not a promise we want to make).
export const MOCKUP = {
  photo: "/founder-avatar.jpg",
  from: "Eric Dahms",
  role: "Founder, DahmsIO",
  subject: "Re: Our weekly reports",
  reply: [
    "Hi Sam,",
    "Thanks for getting in touch. When reports don't match, the numbers are often coming from different places, so I'd start there.",
  ],
  question: { before: "Are you available for a call ", time: "Wednesday at 2pm", after: "?" },
  quote: {
    from: "You wrote:",
    text: "Hi, our weekly reports take days to pull together and never match. Where would you start?",
  },
  alt: "An email reply from Eric Dahms, founder of DahmsIO. You asked where to start with weekly reports that take days and never match. The reply suggests starting with where the numbers come from, and asks if you're available for a call on Wednesday at 2pm.",
};

export const FORM_INTRO = "Send us a message about your business goals, and a partner will be in touch.";
export const FORM_INTRO_EMAIL = "If you'd rather email, write to us at";

export const FIELDS = {
  companyName: { name: "companyName", label: "Company Name", required: true, type: "text" },
  website: { name: "website", label: "Website", required: false, type: "text", placeholder: "http://" },
  location: {
    name: "location",
    label: "Location",
    required: false,
    type: "text",
    helper: "Your city, state, or country, so we know your time zone.",
  },
  services: {
    name: "services",
    label: "Services You're Interested In",
    required: false,
    type: "checkboxGroup",
    options: ["Data", "Technology", "AI", "Consulting"],
  },
  budget: {
    name: "budget",
    label: "Estimated Budget",
    required: false,
    type: "select",
    placeholder: "Select a range…",
    options: ["Not sure yet", "Under $5k", "$5k to $15k", "$15k to $35k", "$35k to $50k", "$50k+"],
  },
  firstName: { name: "firstName", label: "First Name", required: true, type: "text" },
  lastName: { name: "lastName", label: "Last Name", required: true, type: "text" },
  email: { name: "email", label: "Email", required: true, type: "email" },
  message: {
    name: "message",
    label: "Message",
    required: true,
    type: "textarea",
    helper: "If you're not sure what you need, describe the problem you're facing.",
  },
};

// Three section labels split the form into: who you are (Business Info), what you need
// (Project Details — leaves room to grow if project-description fields are added later),
// and how to reach you (Contact Info).
export const BUSINESS_INFO_HEADING = "Business Info";
export const PROJECT_DETAILS_HEADING = "Project Details";
export const CONTACT_INFO_HEADING = "Contact Info";

// Netlify Forms uses a field literally named "subject" to set the notification email's
// subject line. There's no visible Subject field on the form (removed — asking visitors to
// summarize their own message was unnecessary friction), so this fixed value is sent as a
// hidden field instead, just to keep notification emails out of Netlify's generic default
// subject line.
export const SUBJECT_FALLBACK = "New contact form submission";
export const SUBMIT_LABEL = "Send Message";
export const SUBMITTING_LABEL = "Sending…";

// Em dashes replaced with periods here (were "reaching out — a consultant" / "sending that —
// try again") to match the site-wide no-em-dash convention — both strings render live on
// error/success states, not just in hidden metadata, so the rule applies same as visible copy.
export const SUCCESS = {
  heading: "Message sent.",
  text: "Thanks for reaching out. We'll be in touch with our thoughts on where to start.",
};

export const HONEYPOT_LABEL = "Don't fill this out if you're human:";

// Trailing text before the mailto link, same pattern as FORM_INTRO (plain string, link and
// closing period appended in JSX).
export const ERROR_TEXT = "Something went wrong sending that. Try again, or email us directly at";
