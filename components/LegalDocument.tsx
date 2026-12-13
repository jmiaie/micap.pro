import Link from "next/link";
import type { ReactNode } from "react";
import type { Inline, LegalBlock, LegalSectionData } from "@/lib/legal-content";
import { legalPracticeList, legalPracticeNames } from "@/lib/legal";
import { CONTACT_EMAIL } from "@/lib/site";

export { legalPracticeList, legalPracticeNames };

export function EmailLink({ children }: { children?: ReactNode }) {
  return (
    <a className="font-medium text-brass" href={`mailto:${CONTACT_EMAIL}`}>
      {children ?? CONTACT_EMAIL}
    </a>
  );
}

export function LegalDocument({
  kicker,
  title,
  effective,
  lede,
  children,
}: {
  kicker: string;
  title: string;
  effective: string;
  lede: string;
  children: ReactNode;
}) {
  return (
    <article className="mx-auto max-w-page px-6 py-16 sm:px-10 sm:py-24">
      <header className="max-w-prose">
        <p className="text-xs font-semibold uppercase tracking-eyebrow text-brass">
          {kicker}
        </p>
        <h1 className="mt-4 text-balance font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-sm text-faint">Effective {effective}</p>
        <p className="mt-6 text-base leading-relaxed text-muted">{lede}</p>
      </header>
      <div className="mt-4 max-w-prose">{children}</div>
    </article>
  );
}

function InlineView({ part }: { part: Inline }) {
  if (part.kind === "text") return part.text;
  if (part.kind === "strong") {
    return <span className="font-medium text-ink">{part.text}</span>;
  }
  if (part.kind === "email") return <EmailLink />;
  const href = part.page === "privacy" ? "/privacy/" : "/terms/";
  return (
    <Link href={href} className="font-medium text-brass">
      {part.label}
    </Link>
  );
}

function BlockView({ block }: { block: LegalBlock }) {
  if (block.kind === "ul") {
    return (
      <ul className="list-disc space-y-2 pl-5">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  if (block.kind === "address") {
    return (
      <address className="not-italic">
        Micap LLC
        <br />
        <EmailLink />
      </address>
    );
  }
  return (
    <p>
      {block.parts.map((part, index) => (
        <InlineView key={index} part={part} />
      ))}
    </p>
  );
}

export function LegalBlocks({ sections }: { sections: LegalSectionData[] }) {
  return (
    <>
      {sections.map((section) => (
        <LegalSection key={section.title} title={section.title}>
          {section.blocks.map((block, index) => (
            <BlockView key={index} block={block} />
          ))}
        </LegalSection>
      ))}
    </>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-10 border-t border-line pt-8">
      <h2 className="font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
        {children}
      </div>
    </section>
  );
}
