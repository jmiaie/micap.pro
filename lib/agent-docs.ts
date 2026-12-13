import type { Inline, LegalBlock, LegalDoc } from "./legal-content";
import { privacyPolicy, termsOfService } from "./legal-content";
import { markdownHref } from "./markdown-path";
import {
  CONTACT_EMAIL,
  LEGAL_EFFECTIVE_DATE,
  SITE,
  practices,
  propertyPractice,
  services,
  routes,
  type Service,
} from "./site";

export type AgentDoc = {
  /** Root-relative URL, for example `/about.md`. */
  href: string;
  filename: string;
  linkTitle: string;
  note: string;
  body: string;
};

const FORBIDDEN = ["AI LLC", "Jeffrey"];

const PORTFOLIO_FIGURES = [
  ["$3 billion+", "Portfolio value"],
  ["$250M+", "Project size"],
  ["$25M+", "Annual spend"],
  ["3,600+", "Units in the program"],
  ["Class A", "Retail Spaces"],
] as const;

const SOFTWARE_ANCHORS = ["ai", "apps", "automation", "integrations"] as const;
const FRACTIONAL_ANCHORS = [
  "leadership-operations",
  "technology-ai",
  "finance-growth",
] as const;

function oneLine(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function joinBlocks(blocks: Array<string | undefined>): string {
  return blocks
    .map((block) => block?.trim())
    .filter((block): block is string => Boolean(block))
    .join("\n\n");
}

function mailto(address = CONTACT_EMAIL): string {
  return `[${address}](mailto:${address})`;
}

function page(title: string, lede: string, blocks: Array<string | undefined>): string {
  return `${joinBlocks([`# ${title}`, `> ${oneLine(lede)}`, ...blocks])}\n`;
}

function inquiryBlock(slug = ""): string {
  const href = slug
    ? `/contact/?request=call&practice=${slug}`
    : "/contact/?request=call";
  return joinBlocks([
    "## Discuss your project.",
    `[Request a discovery call](${href})`,
    mailto(),
  ]);
}

function figuresBlock(): string {
  const rows = PORTFOLIO_FIGURES.map(([value, label]) => `- ${value}: ${label}`).join(
    "\n",
  );
  return joinBlocks([
    "## Capital program experience",
    "### Class A+ multifamily portfolio",
    "These figures describe the experience our practices draw on across one portfolio.",
    rows,
  ]);
}

function coversBlock(service: Service): string {
  const anchors =
    service.slug === "software"
      ? SOFTWARE_ANCHORS
      : service.slug === "fractional"
        ? FRACTIONAL_ANCHORS
        : [];
  const items = service.covers
    .map(([title, body], index) => {
      const anchor = anchors[index];
      const link = anchor
        ? `\n\n[On this page](/${service.slug}/#${anchor})`
        : "";
      return `### ${String(index + 1).padStart(2, "0")} ${title}\n\n${body}${link}`;
    })
    .join("\n\n");
  const scopeId =
    service.slug === "fractional" ? "fractional-executive-services" : "scope";
  return joinBlocks([
    `## What we cover`,
    `[Section anchor](/${service.slug}/#${scopeId})`,
    items,
  ]);
}

function serviceBody(service: Service): string {
  const shared = service.slug === "construction" || service.slug === "real-estate";
  const sibling = propertyPractice.links.find((link) => link.slug !== service.slug);
  const siblingLine =
    shared && sibling
      ? `[Explore ${sibling.label}](/${sibling.slug}/)`
      : undefined;
  const disclaimer =
    service.slug === "real-estate"
      ? "This page is not an offer of securities or a brokerage solicitation."
      : undefined;
  return page(service.title, service.lede, [
    service.description,
    `[Discuss your project](/contact/?practice=${service.slug})`,
    coversBlock(service),
    siblingLine,
    shared ? figuresBlock() : undefined,
    joinBlocks([
      "## A question we can help answer",
      `### ${service.question}`,
      service.answer,
      disclaimer,
    ]),
    inquiryBlock(service.slug),
  ]);
}

function homeBody(): string {
  const directory = practices
    .map((practice, index) => {
      const label = String(index + 1).padStart(2, "0");
      if (practice.slug === propertyPractice.slug) {
        const links = propertyPractice.links
          .map((link) => `- [${link.label}](/${link.slug}/)`)
          .join("\n");
        return joinBlocks([
          `### ${label} ${practice.nav}`,
          practice.card,
          links,
          "[Built Environment & Real Estate Services](/#construction-real-estate)",
        ]);
      }
      return joinBlocks([
        `### ${label} ${practice.title}`,
        practice.card,
        `[${practice.nav}](/${practice.slug}/)`,
      ]);
    })
    .join("\n\n");

  const build = [
    [
      "AI applications",
      "Turn documents and messages into structured data your team can review.",
      "/software/#ai",
    ],
    [
      "Agentic Deployment",
      "Connect AI agents to your tools and define which actions need approval.",
      "/software/#automation",
    ],
    [
      "Custom software",
      "Build portals, dashboards and integrations around your operations.",
      "/software/#apps",
    ],
  ]
    .map(([title, body, href]) => `### ${title}\n\n${body}\n\n[${title}](${href})`)
    .join("\n\n");

  return page(
    "Micap LLC | Consulting & Advisory Services",
    "We build software, optimize operations, and deploy AI agents that process requests, update records, and flag exceptions for review. Our industry experience spans technology, healthcare, legal, manufacturing, real estate, and the built environment.",
    [
      "Custom AI & Software Engineering",
      "Agentic Deployment",
      "[Discuss your project](/contact/)",
      "[Try a workflow](/#approach)",
      joinBlocks(["## Our consulting practices", "[Divisions](/#divisions)", directory]),
      joinBlocks(["## What we build", build]),
      joinBlocks([
        "## See the agent at work.",
        "Fictional simulation · Agentic Deployment",
        "Fictional data, preset rules. Everything stays in this browser. No real payments, approvals, inventory changes, dispatches or messages.",
        "### 01 Supplier payment",
        "120 billed. Only 96 received. The invoice matches the purchase order. Receiving can’t account for part of it. Only the fully documented balance can return to accounts payable for human review.",
        "### 02 Quality hold",
        "One failed lot. Which orders stop? Trace the failed lot across orders. Pause only the shipments that depend on the failed lot. Inventory remains held for warehouse review.",
        "### 03 Field dispatch",
        "Can the crew finish in one visit? Catch missing parts, unconfirmed access and gaps in crew coverage before anyone makes the trip. No crew is dispatched. Notices stay queued until supervisor approval.",
        "The simulations are visibly fictional, run only in the browser, and do not send messages or change records.",
        "[Discuss your workflow](/contact/?request=call&practice=software)",
        "[Request a discovery call](/contact/?request=call&practice=software)",
      ]),
      joinBlocks([
        "## Start with one workflow.",
        "Our software process",
        "Show us a task your team repeats. We’ll map the steps, identify where software can help and agree on what a successful first release should do.",
        "We build a working version for your team to test. Together we check the exceptions, permissions and handoffs before rollout.",
        "[Explore our software services](/software/)",
      ]),
      inquiryBlock(),
    ],
  );
}

function aboutBody(): string {
  const capabilities = practices
    .map((practice, index) => {
      const label = String(index + 1).padStart(2, "0");
      if (practice.slug === propertyPractice.slug) {
        const links = propertyPractice.links
          .map((link) => `- [${link.label}](/${link.slug}/)`)
          .join("\n");
        return joinBlocks([`### ${label} ${practice.title}`, practice.card, links]);
      }
      return joinBlocks([
        `### ${label} ${practice.title}`,
        practice.card,
        `[${practice.title}](/${practice.slug}/)`,
      ]);
    })
    .join("\n\n");

  return page(
    "About Micap LLC",
    "Micap LLC is a consulting firm with four practices and experience in technology, healthcare, legal, manufacturing, real estate, and the built environment.",
    [
      "Micap LLC is a consulting firm with four practices. We build software, improve business operations, provide fractional executive support and manage capital projects for property owners. Our industry experience also includes technology, healthcare, legal, and manufacturing.",
      "[Contact Micap](/contact/)",
      joinBlocks(["## Firm capabilities", capabilities]),
      figuresBlock(),
      inquiryBlock(),
    ],
  );
}

function contactBody(): string {
  const choices = ["Not sure yet", ...practices.map((practice) => practice.nav)];
  return page(
    "Contact",
    "Contact Micap LLC at info@micap.pro to discuss a project or request a discovery call with our advisory team.",
    [
      "Start a conversation.",
      "Tell us about the project, the challenge you face and what you want to accomplish. A short description is enough to start.",
      mailto(),
      "This form prepares an email in your own mail app. The site does not store your message. Please leave out confidential details.",
      joinBlocks([
        "## How can we help?",
        "- Discuss a project",
        "- Request a discovery call",
        "A discovery request can include preferred times and a time zone. It does not reserve a time or opt you into texts.",
        `Query parameters on /contact/ preselect the request and practice. \`request=call\` selects a discovery call. \`practice\` accepts software, business, fractional, construction, real-estate, or ${propertyPractice.slug}. Construction and real estate both select ${propertyPractice.nav}.`,
      ]),
      joinBlocks([
        "## Fields",
        "- Name",
        "- Email",
        "- Organization (optional)",
        `- Practice: ${choices.join("; ")}`,
        "- How can Micap help with your project?",
        "- Preferred times and time zone, when a discovery call is requested",
      ]),
      "Review and send the draft in your mail app. If the mail app does not open, the page shows a copy to paste into an email to info@micap.pro. Nothing is sent by the site.",
      "See the [Privacy Policy](/privacy/) and [Terms of Service](/terms/).",
    ],
  );
}

function inlineMarkdown(part: Inline): string {
  if (part.kind === "text") return part.text;
  if (part.kind === "strong") return `**${part.text}**`;
  if (part.kind === "email") return mailto();
  return `[${part.label}](${markdownHref(`/${part.page}/`)})`;
}

function blockMarkdown(block: LegalBlock): string {
  if (block.kind === "ul") return block.items.map((item) => `- ${item}`).join("\n");
  if (block.kind === "address") return `Micap LLC\n\n${mailto()}`;
  return block.parts.map(inlineMarkdown).join("");
}

function legalBody(doc: LegalDoc): string {
  const sections = doc.sections.map((section) =>
    joinBlocks([
      `## ${section.title}`,
      ...section.blocks.map((block) => blockMarkdown(block)),
    ]),
  );
  return `${joinBlocks([
    `# ${doc.title}`,
    `Effective ${LEGAL_EFFECTIVE_DATE}`,
    `> ${oneLine(doc.lede)}`,
    ...sections,
  ])}\n`;
}

function makeDoc(
  path: string,
  linkTitle: string,
  note: string,
  body: string,
): AgentDoc {
  const href = markdownHref(path);
  return {
    href,
    filename: href.slice(1),
    linkTitle,
    note: oneLine(note),
    body,
  };
}

export function buildDocs(): AgentDoc[] {
  const serviceDocs = services.map((service) =>
    makeDoc(`/${service.slug}/`, service.title, service.description, serviceBody(service)),
  );

  return [
    makeDoc(
      "/",
      "Home",
      SITE.description,
      homeBody(),
    ),
    ...serviceDocs,
    makeDoc(
      "/about/",
      "Our firm",
      "Micap LLC is a consulting firm with four practices and experience in technology, healthcare, legal, manufacturing, real estate, and the built environment.",
      aboutBody(),
    ),
    makeDoc(
      "/contact/",
      "Contact",
      `Contact Micap LLC at ${CONTACT_EMAIL} to discuss a project or request a discovery call with our advisory team.`,
      contactBody(),
    ),
    makeDoc(
      "/privacy/",
      privacyPolicy.title,
      privacyPolicy.description,
      legalBody(privacyPolicy),
    ),
    makeDoc(
      "/terms/",
      termsOfService.title,
      termsOfService.description,
      legalBody(termsOfService),
    ),
  ];
}

export function renderLlmsTxt(docs: AgentDoc[]): string {
  const byHref = new Map(docs.map((doc) => [doc.href, doc]));
  const item = (href: string) => {
    const doc = byHref.get(href);
    if (!doc) throw new Error(`llms.txt is missing ${href}`);
    return `- [${doc.linkTitle}](${doc.href}): ${doc.note}`;
  };
  const practiceLinks = services
    .map((service) => item(markdownHref(`/${service.slug}/`)))
    .join("\n");
  return [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    `Write to ${CONTACT_EMAIL}. Micap LLC is a consulting firm. The four practices are ${practices.map((practice) => practice.title).join(", ").replace(/, ([^,]+)$/, ", and $1")}. Built Environment and Real Estate Advising & Strategy are separate pages inside Built Environment & Real Estate Services. Owner’s Representation leads the real estate page.`,
    "",
    "## Practices",
    "",
    practiceLinks,
    "",
    "## Firm",
    "",
    [item("/index.md"), item("/about.md"), item("/contact.md")].join("\n"),
    "",
    "## Optional",
    "",
    [item("/privacy.md"), item("/terms.md")].join("\n"),
    "",
  ].join("\n");
}

function assertClean(filename: string, body: string) {
  for (const phrase of FORBIDDEN) {
    if (body.includes(phrase)) {
      throw new Error(`${filename} contains forbidden text: ${phrase}`);
    }
  }
  if (/<[a-z!/]/i.test(body)) {
    throw new Error(`${filename} contains HTML`);
  }
}

export function buildAgentFiles(): { filename: string; body: string }[] {
  const docs = buildDocs();
  const llms = renderLlmsTxt(docs);
  const files = [
    { filename: "llms.txt", body: llms },
    ...docs.map((doc) => ({ filename: doc.filename, body: doc.body })),
  ];

  if (!llms.startsWith(`# ${SITE.name}\n`)) {
    throw new Error("llms.txt must start with the site H1");
  }
  const lines = llms.split("\n");
  const blockquote = lines.find((line) => line.startsWith("> "));
  if (!blockquote || !blockquote.slice(2).trim()) {
    throw new Error("llms.txt is missing the summary blockquote");
  }
  for (const heading of ["## Practices", "## Firm", "## Optional"]) {
    if (!lines.includes(heading)) throw new Error(`llms.txt is missing ${heading}`);
  }

  const linked = [...llms.matchAll(/^- \[([^\]]+)\]\(([^)]+)\): (.+)$/gm)];
  const hrefs = new Set(docs.map((doc) => doc.href));
  if (linked.length !== docs.length) {
    throw new Error(
      `llms.txt has ${linked.length} file-list links; expected ${docs.length}`,
    );
  }
  for (const match of linked) {
    if (!hrefs.has(match[2])) {
      throw new Error(`llms.txt links to ${match[2]}, which has no markdown file`);
    }
  }
  for (const href of hrefs) {
    if (!linked.some((match) => match[2] === href)) {
      throw new Error(`llms.txt does not link to ${href}`);
    }
  }

  for (const route of routes) {
    const href = markdownHref(route);
    if (!hrefs.has(href)) throw new Error(`No markdown mirror for ${route}`);
  }

  for (const file of files) {
    assertClean(file.filename, file.body);
    if (file.filename.endsWith(".md") && !file.body.startsWith("# ")) {
      throw new Error(`${file.filename} does not start with an H1`);
    }
    if (!file.body.endsWith("\n")) {
      throw new Error(`${file.filename} must end with a newline`);
    }
  }

  return files;
}
