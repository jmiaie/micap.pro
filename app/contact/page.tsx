import { ContactForm } from "@/components/ContactForm";
import { SplitHero } from "@/components/SplitHero";
import { contactCopy } from "@/lib/page-copy";
import { pageMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description: contactCopy.metaDescription,
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <SplitHero
        eyebrow={contactCopy.eyebrow}
        title={contactCopy.title}
        lede={contactCopy.lede}
        mediaKey="contact"
      >
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="inline-flex min-h-12 items-center bg-cream px-5 text-sm font-semibold text-ink hover:bg-white"
        >
          {CONTACT_EMAIL}
        </a>
      </SplitHero>

      <section className="mx-auto grid max-w-page gap-12 px-6 py-16 sm:px-10 sm:py-24 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="font-display text-3xl font-medium tracking-tight text-ink">
            {contactCopy.writeHeading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {contactCopy.writeBefore}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-medium text-brass"
            >
              {CONTACT_EMAIL}
            </a>
            {contactCopy.writeAfter}
          </p>
          <h3 className="mt-10 font-display text-2xl font-medium text-ink">
            {contactCopy.usefulHeading}
          </h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
            {contactCopy.useful.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="border border-line bg-panel p-6 sm:p-8 lg:col-span-8">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
