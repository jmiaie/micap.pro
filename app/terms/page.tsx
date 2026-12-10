import Link from "next/link";
import {
  EmailLink,
  LegalDocument,
  LegalSection,
  legalPracticeList,
} from "@/components/LegalDocument";
import { pageMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL, LEGAL_EFFECTIVE_DATE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "Terms of Service for the Micap LLC website and text message program, including appointment confirmations, reminders, inquiry replies, and how to opt out.",
  path: "/terms/",
});

export default function TermsPage() {
  return (
    <LegalDocument
      kicker="Terms"
      title="Terms of Service"
      effective={LEGAL_EFFECTIVE_DATE}
      lede="These terms govern use of the Micap LLC website and the Micap LLC text message program. By using the site, or by opting in to texts, you agree to these terms."
    >
      <LegalSection title="The website">
        <p>
          Micap LLC operates this website. The site describes our practices:{" "}
          {legalPracticeList()}. Material on the site is general information
          about the firm. It is not an offer of securities and not a brokerage
          solicitation. It is not legal, tax, accounting, or investment advice.
        </p>
      </LegalSection>

      <LegalSection title="Engagements">
        <p>
          Submitting a form, booking a time, calling, or texting does not
          create a client relationship. Consulting work starts only when Micap
          LLC and the client agree in a written engagement. That agreement,
          not these terms, governs the work.
        </p>
      </LegalSection>

      <LegalSection title="Using the site">
        <p>
          Use the site for a lawful inquiry. Do not interfere with the site,
          attempt to break its security, or submit information you do not have
          the right to share. We may decline a request that is outside the
          work the firm does.
        </p>
      </LegalSection>

      <LegalSection title="Intellectual property">
        <p>
          The text, design, and other materials on the site belong to Micap
          LLC or are used with permission. You may view them and share a link
          to a public page. You may not copy the site for a commercial purpose
          without written permission from Micap LLC.
        </p>
      </LegalSection>

      <LegalSection title="Text messages">
        <p>The program name is Micap LLC.</p>
        <p>
          Messages are appointment confirmations and reminders, replies to
          inquiries, and service updates. We send text messages only to people
          who opt in. You opt in by giving us a mobile number and agreeing to
          receive texts, for example on a web form or a booking calendar.
        </p>
        <p>Message frequency varies. Message and data rates may apply.</p>
        <p>
          Reply STOP to opt out at any time. Reply HELP for help. You can also
          email <EmailLink />.
        </p>
        <p>Carriers are not liable for delayed or undelivered messages.</p>
        <p>
          Consent to receive texts is not required to browse this website, and
          it is not a condition of any purchase. The{" "}
          <Link href="/privacy/" className="font-medium text-brass">
            Privacy Policy
          </Link>{" "}
          describes how we handle information from texts and from forms,
          calendars, and calls.
        </p>
      </LegalSection>

      <LegalSection title="Phone calls">
        <p>
          Phone calls may be recorded and transcribed. An AI receptionist may
          answer calls. The{" "}
          <Link href="/privacy/" className="font-medium text-brass">
            Privacy Policy
          </Link>{" "}
          describes what we collect on a call and how to ask us to stop
          calling.
        </p>
      </LegalSection>

      <LegalSection title="Disclaimers">
        <p>
          The site is provided as available. We do not warrant that it will be
          uninterrupted or free of errors. A description of a practice is not
          a promise of a particular outcome.
        </p>
      </LegalSection>

      <LegalSection title="Liability">
        <p>
          To the extent the law allows, Micap LLC is not liable for indirect
          or consequential damages arising from use of the site or from a
          delayed or undelivered message. Nothing in these terms limits a
          liability the law does not allow us to limit. A written engagement
          is governed by that agreement.
        </p>
      </LegalSection>

      <LegalSection title="Changes">
        <p>
          We may update these terms by posting a new version on this page and
          changing the effective date. If you keep using the site after that
          date, the new terms apply to that use. The text program uses the
          terms posted here.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <address className="not-italic">
          Micap LLC
          <br />
          <EmailLink />
        </address>
        <p>
          Questions about these terms go to {CONTACT_EMAIL}. Read the{" "}
          <Link href="/privacy/" className="font-medium text-brass">
            Privacy Policy
          </Link>{" "}
          for how we handle personal information and how to request access or
          deletion.
        </p>
      </LegalSection>
    </LegalDocument>
  );
}
