import Link from "next/link";
import { InquiryBand } from "@/components/InquiryBand";
import { SplitHero } from "@/components/SplitHero";
import { aboutCopy } from "@/lib/page-copy";
import { pageMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL, firmCapabilities, practices } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About",
  description: aboutCopy.metaDescription,
  path: "/about/",
});

export default function AboutPage() {
  return (
    <>
      <SplitHero
        eyebrow={aboutCopy.eyebrow}
        title={aboutCopy.title}
        lede={aboutCopy.lede}
        mediaKey="about"
      />

      <section className="mx-auto max-w-page px-6 py-16 sm:px-10 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:col-span-4">
            {aboutCopy.organizedHeading}
          </h2>
          <div className="max-w-prose space-y-4 text-base leading-relaxed text-muted lg:col-span-8">
            <p>{aboutCopy.organizedFirst}</p>
            <p>
              {aboutCopy.sisterBefore}
              <a
                href={aboutCopy.sisterHref}
                className="font-medium text-brass"
                rel="noopener noreferrer"
                target="_blank"
              >
                {aboutCopy.sisterName}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              {aboutCopy.sisterAfter}
            </p>
            <p>{aboutCopy.roster}</p>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-panel">
        <div className="mx-auto max-w-page px-6 py-16 sm:px-10 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-4xl font-medium tracking-tight text-ink">
                {aboutCopy.capabilityHeading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {aboutCopy.writeTo}{" "}
                <a
                  className="font-medium text-brass"
                  href={`mailto:${CONTACT_EMAIL}`}
                >
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </div>
            <dl className="lg:col-span-8">
              {firmCapabilities.map((fact) => (
                <div key={fact.term} className="border-t border-line py-5">
                  <dt className="text-sm font-semibold text-ink">{fact.term}</dt>
                  <dd className="mt-2 max-w-prose text-sm leading-relaxed text-muted">
                    {fact.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-page px-6 py-16 sm:px-10 sm:py-20">
        <h2 className="font-display text-3xl font-medium tracking-tight text-ink">
          {aboutCopy.divisionsHeading}
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {practices.map((practice) => (
            <li key={practice.slug}>
              <Link
                href={`/${practice.slug}/`}
                className="flex h-full flex-col border border-line p-6 hover:border-ink"
              >
                <span className="text-xs font-semibold uppercase tracking-eyebrow text-brass">
                  {practice.index}
                </span>
                <span className="mt-3 text-balance font-display text-2xl font-medium leading-tight text-ink">
                  {practice.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <InquiryBand />
    </>
  );
}
