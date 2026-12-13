import { CONTACT_EMAIL } from "./site";

export const inquiryBand = {
  title: "Tell us what you are deciding.",
  body: "A short note is enough. It reaches the practice.",
  cta: "Start a conversation",
} as const;

export const practiceCtas = {
  discuss: "Discuss this work",
  allDivisions: "All divisions",
  covers: "What the work covers",
  background: "Background",
  others: "The other divisions",
} as const;

export const homeCopy = {
  metaTitle:
    "Micap LLC — Consulting for software, business, construction, and real estate",
  metaDescription:
    "Micap LLC is a multinational business and technology consultancy. Five practices: fractional executive services, software, business, construction, and real estate, for enterprise clients.",
  titleLines: ["Five practices.", "One standard of judgment."] as const,
  lede: "Micap is a multinational business and technology consultancy. Fractional executive services, software, business, construction, and real estate for enterprise clients, with our practice leads on the work.",
  divisionsCta: "The five divisions",
  divisionsHeading: "Five divisions.",
  divisionsIntro:
    "Each practice is a way into the same firm. Start with the decision you actually have.",
  viewPractice: "View the practice",
  whyHeading: "Why clients call Micap",
  practiceEyebrow: "The practice",
  bringsHeading: "What the firm brings",
  bringsBody:
    "Five practices in one firm: fractional executive services, software, business, construction, and real estate. The figures below describe the scale of work our consultants draw on. They are not a client roster.",
  aboutCta: "About the firm",
} as const;

export const aboutCopy = {
  metaDescription:
    "Micap LLC is a multinational business and technology consultancy. Fractional executive services, software, business, construction, and real estate for enterprise clients.",
  eyebrow: "The firm",
  title:
    "A multinational business and technology consultancy for enterprise decisions.",
  lede: "Micap advises clients who build, buy, and operate across markets. Five practices, one standard, and consultants who stay with the engagement.",
  organizedHeading: "How the firm is organized",
  organizedFirst:
    "Micap LLC is a multinational business and technology consultancy. We work with enterprise clients through five practices: fractional executive services, software development and tech consulting, business consulting, construction consulting, and real estate consulting. A client can start in one practice. The work often crosses them.",
  sisterBefore:
    "Engagements are staffed with our consultants and practice leads. Software lab work and AI engineering sit with the sister firm, ",
  sisterName: "Micap AI",
  sisterHref: "https://micap.ai",
  sisterAfter: ". Micap LLC is the consulting firm.",
  roster:
    "We do not publish a client list or testimonials. The capability notes on this site describe the scale of work the practices draw on. They are not case studies and they are not a roster.",
  capabilityHeading: "Practice capability",
  writeTo: "Write to",
  divisionsHeading: "The five divisions",
} as const;

export const contactCopy = {
  metaDescription: `Contact Micap LLC at ${CONTACT_EMAIL} about software, business, construction, or real estate consulting.`,
  eyebrow: "Contact",
  title: "Start with the decision.",
  lede: "Write to the firm. A few sentences on the asset, the project, or the system — and the question you need answered — are enough to begin.",
  writeHeading: "Write directly",
  writeBefore: "The address is ",
  writeAfter:
    ". The form composes that email in your own mail app. The site does not store the message and does not use a third-party form service.",
  usefulHeading: "Useful to include",
  useful: [
    "Which division the question belongs to, if you know.",
    "The asset, project, or system, in a sentence.",
    "The decision you have to make, and when.",
    "Where the asset or the team sits. We advise enterprise clients across markets.",
  ],
} as const;

export const contactFormCopy = {
  name: "Name",
  email: "Email",
  organization: "Organization",
  division: "Division",
  unsure: "Not sure yet",
  deciding: "What you are deciding",
  submit: "Open email to send",
  hint: "This opens your email app. Nothing is stored on the site.",
  nameError: "Enter your name.",
  emailError: "Enter a valid email address.",
  messageError: "Tell us what you are deciding.",
  formError: "Check the fields above before sending.",
  sentBefore:
    "Your email app should open with this message. If it does not, write to",
} as const;

export const fractionalClusters = {
  kicker: "Three clusters",
  lead: "Fractional C-suite leadership: CEO, CFO, COO, CTO, CAIO, CMO/GTM, and CXO.",
} as const;

export const softwareSister = {
  eyebrow: "Sister firm",
  title: "Micap AI is the Software Lab.",
  body: "Micap AI, at micap.ai, is the sister company and the AI engineering firm. Product builds, applied AI, and lab work live there. This division is the consulting side: what to build, how to structure it, and whether the plan in front of you is sound.",
  cta: "Visit micap.ai",
  href: "https://micap.ai",
  stack:
    "Python, TypeScript, AWS, Terraform, Docker, Kubernetes, PostgreSQL.",
} as const;

export const constructionScale = {
  heading: "Scale of the work",
  body: "Experience on a Class A+ multifamily portfolio of over $3 billion. Project size is over $250 million. Annual spend on that portfolio is over $25 million. The same portfolio includes 30+ commercial doors. These figures describe practice capability. They are not a client roster.",
  figures: [
    { value: "$3 billion+", label: "Class A+ multifamily portfolio" },
    { value: "$250M+", label: "Project size" },
    { value: "$25M+", label: "Annual spend" },
    { value: "3,600+", label: "Units in the program" },
    { value: "30+", label: "Commercial doors" },
  ],
} as const;

export const realEstateFocus = {
  heading: "Capital, acquisitions, value-add",
  items: [
    {
      title: "Capital",
      body: "What the work costs, when it has to be spent, and what can wait without damaging the asset.",
    },
    {
      title: "Acquisitions",
      body: "A read of basis and condition before the price becomes a plan you have to live with.",
    },
    {
      title: "Value-add",
      body: "Improvements scoped the way they will actually be built, including work done while a property is occupied.",
    },
  ],
} as const;
