import type { ReactNode } from "react";
import { CONTACT_EMAIL, practiceBySlug } from "@/lib/site";

export const legalPracticeNames = [
  "AI & Software Development",
  practiceBySlug.business.title,
  practiceBySlug.fractional.title,
  "Owner\u2019s Representation",
  practiceBySlug["real-estate"].title,
] as const;

export function legalPracticeList() {
  const names = [...legalPracticeNames];
  const last = names.pop();
  return `${names.join(", ")}, and ${last}`;
}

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
