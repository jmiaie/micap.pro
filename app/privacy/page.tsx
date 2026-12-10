import Link from "next/link";
import {
  EmailLink,
  LegalDocument,
  LegalSection,
  legalPracticeList,
} from "@/components/LegalDocument";
import { pageMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL, LEGAL_EFFECTIVE_DATE, SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy for Micap LLC. How we handle information from web forms, booking calendars, phone calls, and text messages, and how to opt out or request deletion.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <LegalDocument
      kicker="Privacy"
      title="Privacy Policy"
      effective={LEGAL_EFFECTIVE_DATE}
      lede="This policy describes how Micap LLC collects, uses, and shares personal information when you use this website, submit a form, book a conversation, call us, or exchange text messages with us."
    >
      <LegalSection title="Who we are">
        <p>
          {SITE.name} operates {SITE.url.replace("https://", "")}. In this
          policy, Micap LLC, we, and us mean that company. For a privacy
          request, email <EmailLink />.
        </p>
        <p>
          Micap LLC is a business and technology consultancy. The practices
          are {legalPracticeList()}.
        </p>
      </LegalSection>

      <LegalSection title="Information we collect">
        <p>
          We collect information you give us through web forms, booking
          calendars, phone calls, and text messages, and limited technical
          data that comes with those uses.
        </p>
        <p>
          <span className="font-medium text-ink">Web forms.</span> An intake
          form may ask for your name, email address, phone number,
          organization, and the inquiry itself. The contact form on this
          website is separate: it opens your own email application, and the
          site does not store that message.
        </p>
        <p>
          <span className="font-medium text-ink">Booking calendars.</span> When
          you book a time, we receive the details the calendar collects,
          including your name, email address, phone number, the time you
          choose, and any note you add.
        </p>
        <p>
          <span className="font-medium text-ink">Phone calls.</span> When you
          call, we receive your phone number and what you tell us on the call.
          Phone calls may be recorded and transcribed. An AI receptionist may
          answer calls.
        </p>
        <p>
          <span className="font-medium text-ink">Text messages.</span> We send
          text messages only to people who opt in. When you do, we receive
          your mobile number, the content of the messages, and a record of
          your consent.
        </p>
      </LegalSection>

      <LegalSection title="How we use information">
        <p>We use this information for:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Responding to inquiries</li>
          <li>Scheduling</li>
          <li>Appointment confirmations and reminders</li>
          <li>Service updates</li>
        </ul>
        <p>
          We also use it to keep a record of consent and of opt-outs, to
          protect the website, and to meet legal duties.
        </p>
      </LegalSection>

      <LegalSection title="Service providers">
        <p>
          Web forms, booking calendars, and messaging are provided through
          third-party service providers acting on our behalf. HighLevel
          provides those tools. A provider processes the information so we can
          receive an inquiry, schedule an appointment, or send a message. The
          provider may not use that information for its own marketing.
        </p>
      </LegalSection>

      <LegalSection title="Mobile information">
        <p>
          No mobile information will be shared with third parties or
          affiliates for marketing or promotional purposes. Text messaging
          originator opt-in data and consent will not be shared with any third
          parties.
        </p>
        <p>We do not sell personal information.</p>
      </LegalSection>

      <LegalSection title="How to opt out">
        <p>Reply STOP to opt out at any time. Reply HELP for help.</p>
        <p>
          You may also email <EmailLink /> and ask us to stop texts, email, or
          calls. An opt-out of texts applies to this text program. It does
          not, by itself, end a written engagement with Micap LLC.
        </p>
      </LegalSection>

      <LegalSection title="Access and deletion">
        <p>
          Email <EmailLink /> to request access to the personal information we
          hold about you, or to ask us to delete it. We will respond and
          complete the request as applicable law requires. We may keep a
          record we need for a legal duty, for security, or to show that you
          opted out.
        </p>
      </LegalSection>

      <LegalSection title="Cookies and analytics">
        <p>
          This website does not use analytics cookies or advertising cookies,
          and it does not load a third-party analytics script.
        </p>
        <p>
          A form, calendar, or messaging tool that a service provider hosts
          for us may set a cookie or similar technology the tool needs in
          order to run. That technology belongs to the tool. We do not add an
          analytics product to this website.
        </p>
      </LegalSection>

      <LegalSection title="Security">
        <p>
          We use reasonable administrative and technical safeguards to protect
          personal information. No method of transmission or storage is
          perfectly secure.
        </p>
      </LegalSection>

      <LegalSection title="Children">
        <p>
          This website, and the forms, calls, and texts described here, are
          for businesses and adults. They are not directed to children under
          13, and we do not knowingly collect personal information from
          children under 13. If you believe we have, email <EmailLink /> and
          we will delete it.
        </p>
      </LegalSection>

      <LegalSection title="Changes">
        <p>
          We may update this policy. When we do, we change the effective date
          at the top of this page. The version published here is the current
          one.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <address className="not-italic">
          Micap LLC
          <br />
          <EmailLink />
        </address>
        <p>
          Questions about this policy go to {CONTACT_EMAIL}. The{" "}
          <Link href="/terms/" className="font-medium text-brass">
            Terms of Service
          </Link>{" "}
          cover use of the website and the text message program.
        </p>
      </LegalSection>
    </LegalDocument>
  );
}
