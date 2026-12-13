import type { Inline, LegalBlock, LegalDoc } from "./legal-content";
import { privacyPolicy, termsOfService } from "./legal-content";
import { markdownHref } from "./markdown-path";
import {
  aboutCopy,
  constructionScale,
  contactCopy,
  contactFormCopy,
  fractionalClusters,
  homeCopy,
  inquiryBand,
  practiceCtas,
  realEstateFocus,
  softwareSister,
} from "./page-copy";
import {
  CONTACT_EMAIL,
  LEGAL_EFFECTIVE_DATE,
  SITE,
  firmCapabilities,
  fractionalGroups,
  practices,
  routes,
  whyMicap,
  type Practice,
} from "./site";

export type AgentDoc = {
  /** Root-relative URL, for example `/about.md`. */
  href: string;
  filename: string;
  linkTitle: string;
  note: string;
  body: string;
};

const FORBIDDEN = ["AI LLC"];

function oneLine(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function joinBlocks(blocks: Array<string | undefined>): string {
  return blocks
    .map((block) => block?.trim())
    .filter((block): block is string => Boolean(block))
    .join("\n\n");
}

function numbered(items: { title: string; body: string }[]): string {
  return items
    .map((item, index) => {
      const label = String(index + 1).padStart(2, "0");
      return `### ${label} ${item.title}\n\n${item.body}`;
    })
    .join("\n\n");
}

function mailto(address = CONTACT_EMAIL): string {
  return `[${address}](mailto:${address})`;
}

function inquiryBlock(): string {
  return joinBlocks([
    `## ${inquiryBand.title}`,
    inquiryBand.body,
    `[${inquiryBand.cta}](/contact.md)`,
    mailto(),
  ]);
}

function page(title: string, lede: string, blocks: Array<string | undefined>): string {
  return `${joinBlocks([`# ${title}`, `> ${oneLine(lede)}`, ...blocks])}\n`;
}

function otherDivisions(current: Practice["slug"]): string {
  const items = practices
    .filter((item) => item.slug !== current)
    .map(
      (item) =>
        `- [${item.nav}](${markdownHref(`/${item.slug}/`)}): ${oneLine(item.card)}`,
    );
  return joinBlocks([`## ${practiceCtas.others}`, items.join("\n")]);
}

function practiceBody(practice: Practice, extra?: string): string {
  const covers =
    practice.covers.length > 0
      ? joinBlocks([`## ${practiceCtas.covers}`, numbered(practice.covers)])
      : undefined;
  return page(practice.title, practice.lede, [
    `[${practiceCtas.discuss}](/contact.md)`,
    covers,
    extra,
    joinBlocks([`## ${practice.approachTitle}`, numbered(practice.approach)]),
    joinBlocks([`## ${practiceCtas.background}`, ...practice.background]),
    otherDivisions(practice.slug),
    inquiryBlock(),
  ]);
}

function fractionalExtra(): string {
  const groups = fractionalGroups
    .map((group) => {
      const roles = group.roles
        .map((role) => `#### ${role.title}\n\n${role.body}`)
        .join("\n\n");
      return joinBlocks([`### ${group.title}`, group.framing, roles]);
    })
    .join("\n\n");
  const practice = practices.find((item) => item.slug === "fractional");
  if (!practice) throw new Error("Missing fractional practice");
  return joinBlocks([
    `## ${practice.title}`,
    fractionalClusters.kicker,
    fractionalClusters.lead,
    practice.lede,
    groups,
  ]);
}

function softwareExtra(): string {
  return joinBlocks([
    `## ${softwareSister.eyebrow}`,
    `### ${softwareSister.title}`,
    softwareSister.body,
    `[${softwareSister.cta}](${softwareSister.href})`,
    softwareSister.stack,
  ]);
}

function constructionExtra(): string {
  const figures = constructionScale.figures
    .map((figure) => `- ${figure.value}: ${figure.label}`)
    .join("\n");
  return joinBlocks([
    `## ${constructionScale.heading}`,
    constructionScale.body,
    figures,
  ]);
}

function realEstateExtra(): string {
  const items = realEstateFocus.items
    .map((item) => `### ${item.title}\n\n${item.body}`)
    .join("\n\n");
  return joinBlocks([`## ${realEstateFocus.heading}`, items]);
}

function homeBody(): string {
  const divisions = practices
    .map(
      (practice) =>
        joinBlocks([
          `### ${practice.index} ${practice.title}`,
          practice.card,
          `[${homeCopy.viewPractice}](${markdownHref(`/${practice.slug}/`)})`,
        ]),
    )
    .join("\n\n");
  const why = whyMicap
    .map((item) => `### ${item.index} ${item.title}\n\n${item.body}`)
    .join("\n\n");
  const capabilities = firmCapabilities
    .map((fact) => `### ${fact.term}\n\n${fact.detail}`)
    .join("\n\n");
  return page(homeCopy.titleLines.join(" "), homeCopy.lede, [
    joinBlocks([
      `## ${homeCopy.divisionsHeading}`,
      homeCopy.divisionsIntro,
      divisions,
    ]),
    joinBlocks([`## ${homeCopy.whyHeading}`, why]),
    joinBlocks([
      `## ${homeCopy.bringsHeading}`,
      homeCopy.bringsBody,
      `[${homeCopy.aboutCta}](/about.md)`,
      capabilities,
    ]),
    inquiryBlock(),
  ]);
}

function aboutBody(): string {
  const capabilities = firmCapabilities
    .map((fact) => `### ${fact.term}\n\n${fact.detail}`)
    .join("\n\n");
  const divisions = practices
    .map(
      (practice) =>
        `- [${practice.title}](${markdownHref(`/${practice.slug}/`)})`,
    )
    .join("\n");
  return page(aboutCopy.title, aboutCopy.lede, [
    joinBlocks([
      `## ${aboutCopy.organizedHeading}`,
      aboutCopy.organizedFirst,
      `${aboutCopy.sisterBefore}[${aboutCopy.sisterName}](${aboutCopy.sisterHref})${aboutCopy.sisterAfter}`,
      aboutCopy.roster,
    ]),
    joinBlocks([
      `## ${aboutCopy.capabilityHeading}`,
      `${aboutCopy.writeTo} ${mailto()}.`,
      capabilities,
    ]),
    joinBlocks([`## ${aboutCopy.divisionsHeading}`, divisions]),
    inquiryBlock(),
  ]);
}

function contactBody(): string {
  const divisions = [contactFormCopy.unsure, ...practices.map((practice) => practice.nav)];
  return page(contactCopy.title, contactCopy.lede, [
    mailto(),
    joinBlocks([
      `## ${contactCopy.writeHeading}`,
      `${contactCopy.writeBefore}${mailto()}${contactCopy.writeAfter}`,
      [
        `- ${contactFormCopy.name}`,
        `- ${contactFormCopy.email}`,
        `- ${contactFormCopy.organization} (optional)`,
        `- ${contactFormCopy.division}: ${divisions.join("; ")}`,
        `- ${contactFormCopy.deciding}`,
      ].join("\n"),
      `${contactFormCopy.submit}. ${contactFormCopy.hint}`,
    ]),
    joinBlocks([
      `## ${contactCopy.usefulHeading}`,
      contactCopy.useful.map((item) => `- ${item}`).join("\n"),
    ]),
  ]);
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
  const practiceDocs = practices.map((practice) => {
    const extra =
      practice.slug === "fractional"
        ? fractionalExtra()
        : practice.slug === "software"
          ? softwareExtra()
          : practice.slug === "construction"
            ? constructionExtra()
            : practice.slug === "real-estate"
              ? realEstateExtra()
              : undefined;
    return makeDoc(
      `/${practice.slug}/`,
      practice.title,
      practice.description,
      practiceBody(practice, extra),
    );
  });

  return [
    makeDoc("/", "Home", homeCopy.metaDescription, homeBody()),
    ...practiceDocs,
    makeDoc("/about/", "About", aboutCopy.metaDescription, aboutBody()),
    makeDoc("/contact/", "Contact", contactCopy.metaDescription, contactBody()),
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
  const practiceLinks = practices
    .map((practice) => item(markdownHref(`/${practice.slug}/`)))
    .join("\n");
  const sister = `${aboutCopy.sisterBefore.slice(aboutCopy.sisterBefore.indexOf("Software"))}${aboutCopy.sisterName}${aboutCopy.sisterAfter}`;
  return [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    `${aboutCopy.writeTo} ${CONTACT_EMAIL}. ${sister}`,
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
    const href = markdownHref(route.path);
    if (!hrefs.has(href)) throw new Error(`No markdown mirror for ${route.path}`);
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
