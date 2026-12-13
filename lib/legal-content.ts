import { legalPracticeList } from "./legal";
import { CONTACT_EMAIL, SITE } from "./site";

export type Inline =
  | { kind: "text"; text: string }
  | { kind: "strong"; text: string }
  | { kind: "email" }
  | { kind: "page"; page: "privacy" | "terms"; label: string };

export type LegalBlock =
  | { kind: "p"; parts: Inline[] }
  | { kind: "ul"; items: string[] }
  | { kind: "address" };

export type LegalSectionData = {
  title: string;
  blocks: LegalBlock[];
};

export type LegalDoc = {
  kicker: string;
  title: string;
  description: string;
  lede: string;
  sections: LegalSectionData[];
};

const text = (value: string): Inline => ({ kind: "text", text: value });
const strong = (value: string): Inline => ({ kind: "strong", text: value });
const email: Inline = { kind: "email" };
const pageLink = (page: "privacy" | "terms", label: string): Inline => ({
  kind: "page",
  page,
  label,
});
const paragraph = (...parts: Inline[]): LegalBlock => ({ kind: "p", parts });
const list = (...items: string[]): LegalBlock => ({ kind: "ul", items });
const address: LegalBlock = { kind: "address" };

const practiceSentence = `Micap LLC is a business and technology consultancy. The practices are ${legalPracticeList()}.`;

export const privacyPolicy: LegalDoc = {
  kicker: "Privacy",
  title: "Privacy Policy",
  description:
    "Privacy Policy for Micap LLC. How we handle information from web forms, booking calendars, phone calls, and text messages, and how to opt out or request deletion.",
  lede: "This policy describes how Micap LLC collects, uses, and shares personal information when you use this website, submit a form, book a conversation, call us, or exchange text messages with us.",
  sections: [
    {
      title: "Who we are",
      blocks: [
        paragraph(
          text(
            `${SITE.name} operates ${SITE.url.replace("https://", "")}. In this policy, Micap LLC, we, and us mean that company. For a privacy request, email `,
          ),
          email,
          text("."),
        ),
        paragraph(text(practiceSentence)),
      ],
    },
    {
      title: "Information we collect",
      blocks: [
        paragraph(
          text(
            "We collect information you give us through web forms, booking calendars, phone calls, and text messages, and limited technical data that comes with those uses.",
          ),
        ),
        paragraph(
          strong("Web forms."),
          text(
            " An intake form may ask for your name, email address, phone number, organization, and the inquiry itself. The contact form on this website is separate: it opens your own email application, and the site does not store that message.",
          ),
        ),
        paragraph(
          strong("Booking calendars."),
          text(
            " When you book a time, we receive the details the calendar collects, including your name, email address, phone number, the time you choose, and any note you add.",
          ),
        ),
        paragraph(
          strong("Phone calls."),
          text(
            " When you call, we receive your phone number and what you tell us on the call. Phone calls may be recorded and transcribed. An AI receptionist may answer calls.",
          ),
        ),
        paragraph(
          strong("Text messages."),
          text(
            " We send text messages only to people who opt in. When you do, we receive your mobile number, the content of the messages, and a record of your consent.",
          ),
        ),
      ],
    },
    {
      title: "How we use information",
      blocks: [
        paragraph(text("We use this information for:")),
        list(
          "Responding to inquiries",
          "Scheduling",
          "Appointment confirmations and reminders",
          "Service updates",
        ),
        paragraph(
          text(
            "We also use it to keep a record of consent and of opt-outs, to protect the website, and to meet legal duties.",
          ),
        ),
      ],
    },
    {
      title: "Service providers",
      blocks: [
        paragraph(
          text(
            "Web forms, booking calendars, and messaging are provided through third-party service providers acting on our behalf. HighLevel provides those tools. A provider processes the information so we can receive an inquiry, schedule an appointment, or send a message. The provider may not use that information for its own marketing.",
          ),
        ),
      ],
    },
    {
      title: "Mobile information",
      blocks: [
        paragraph(
          text(
            "No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Text messaging originator opt-in data and consent will not be shared with any third parties.",
          ),
        ),
        paragraph(text("We do not sell personal information.")),
        paragraph(
          text("Message frequency varies. Message and data rates may apply."),
        ),
        paragraph(
          text("Carriers are not liable for delayed or undelivered messages."),
        ),
      ],
    },
    {
      title: "How to opt out",
      blocks: [
        paragraph(text("Reply STOP to opt out at any time. Reply HELP for help.")),
        paragraph(
          text("You may also email "),
          email,
          text(
            " and ask us to stop texts, email, or calls. An opt-out of texts applies to this text program. It does not, by itself, end a written engagement with Micap LLC.",
          ),
        ),
      ],
    },
    {
      title: "Access and deletion",
      blocks: [
        paragraph(
          text("Email "),
          email,
          text(
            " to request access to the personal information we hold about you, or to ask us to delete it. We will respond and complete the request as applicable law requires. We may keep a record we need for a legal duty, for security, or to show that you opted out.",
          ),
        ),
      ],
    },
    {
      title: "Cookies and analytics",
      blocks: [
        paragraph(
          text(
            "This website does not use analytics cookies or advertising cookies, and it does not load a third-party analytics script.",
          ),
        ),
        paragraph(
          text(
            "A form, calendar, or messaging tool that a service provider hosts for us may set a cookie or similar technology the tool needs in order to run. That technology belongs to the tool. We do not add an analytics product to this website.",
          ),
        ),
      ],
    },
    {
      title: "Security",
      blocks: [
        paragraph(
          text(
            "We use reasonable administrative and technical safeguards to protect personal information. No method of transmission or storage is perfectly secure.",
          ),
        ),
      ],
    },
    {
      title: "Children",
      blocks: [
        paragraph(
          text(
            "This website, and the forms, calls, and texts described here, are for businesses and adults. They are not directed to children under 13, and we do not knowingly collect personal information from children under 13. If you believe we have, email ",
          ),
          email,
          text(" and we will delete it."),
        ),
      ],
    },
    {
      title: "Changes",
      blocks: [
        paragraph(
          text(
            "We may update this policy. When we do, we change the effective date at the top of this page. The version published here is the current one.",
          ),
        ),
      ],
    },
    {
      title: "Contact",
      blocks: [
        address,
        paragraph(
          text(`Questions about this policy go to ${CONTACT_EMAIL}. The `),
          pageLink("terms", "Terms of Service"),
          text(" cover use of the website and the text message program."),
        ),
      ],
    },
  ],
};

export const termsOfService: LegalDoc = {
  kicker: "Terms",
  title: "Terms of Service",
  description:
    "Terms of Service for the Micap LLC website and text message program, including appointment confirmations, reminders, inquiry replies, and how to opt out.",
  lede: "These terms govern use of the Micap LLC website and the Micap LLC text message program. By using the site, or by opting in to texts, you agree to these terms.",
  sections: [
    {
      title: "The website",
      blocks: [
        paragraph(
          text(
            `Micap LLC operates this website. The site describes our practices: ${legalPracticeList()}. Material on the site is general information about the firm. It is not an offer of securities and not a brokerage solicitation. It is not legal, tax, accounting, or investment advice.`,
          ),
        ),
      ],
    },
    {
      title: "Engagements",
      blocks: [
        paragraph(
          text(
            "Submitting a form, booking a time, calling, or texting does not create a client relationship. Consulting work starts only when Micap LLC and the client agree in a written engagement. That agreement, not these terms, governs the work.",
          ),
        ),
      ],
    },
    {
      title: "Using the site",
      blocks: [
        paragraph(
          text(
            "Use the site for a lawful inquiry. Do not interfere with the site, attempt to break its security, or submit information you do not have the right to share. We may decline a request that is outside the work the firm does.",
          ),
        ),
      ],
    },
    {
      title: "Intellectual property",
      blocks: [
        paragraph(
          text(
            "The text, design, and other materials on the site belong to Micap LLC or are used with permission. You may view them and share a link to a public page. You may not copy the site for a commercial purpose without written permission from Micap LLC.",
          ),
        ),
      ],
    },
    {
      title: "Text messages",
      blocks: [
        paragraph(text("The program name is Micap LLC.")),
        paragraph(
          text(
            "No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Text messaging originator opt-in data and consent will not be shared with any third parties.",
          ),
        ),
        paragraph(
          text(
            "Messages are appointment confirmations and reminders, replies to inquiries, and service updates. We send text messages only to people who opt in. You opt in by giving us a mobile number and agreeing to receive texts, for example on a web form or a booking calendar.",
          ),
        ),
        paragraph(text("Message frequency varies. Message and data rates may apply.")),
        paragraph(
          text("Reply STOP to opt out at any time. Reply HELP for help. You can also email "),
          email,
          text("."),
        ),
        paragraph(text("Carriers are not liable for delayed or undelivered messages.")),
        paragraph(
          text(
            "Consent to receive texts is not required to browse this website, and it is not a condition of any purchase. The ",
          ),
          pageLink("privacy", "Privacy Policy"),
          text(
            " describes how we handle information from texts and from forms, calendars, and calls.",
          ),
        ),
      ],
    },
    {
      title: "Phone calls",
      blocks: [
        paragraph(
          text(
            "Phone calls may be recorded and transcribed. An AI receptionist may answer calls. The ",
          ),
          pageLink("privacy", "Privacy Policy"),
          text(" describes what we collect on a call and how to ask us to stop calling."),
        ),
      ],
    },
    {
      title: "Disclaimers",
      blocks: [
        paragraph(
          text(
            "The site is provided as available. We do not warrant that it will be uninterrupted or free of errors. A description of a practice is not a promise of a particular outcome.",
          ),
        ),
      ],
    },
    {
      title: "Liability",
      blocks: [
        paragraph(
          text(
            "To the extent the law allows, Micap LLC is not liable for indirect or consequential damages arising from use of the site or from a delayed or undelivered message. Nothing in these terms limits a liability the law does not allow us to limit. A written engagement is governed by that agreement.",
          ),
        ),
      ],
    },
    {
      title: "Changes",
      blocks: [
        paragraph(
          text(
            "We may update these terms by posting a new version on this page and changing the effective date. If you keep using the site after that date, the new terms apply to that use. The text program uses the terms posted here.",
          ),
        ),
      ],
    },
    {
      title: "Contact",
      blocks: [
        address,
        paragraph(
          text(`Questions about these terms go to ${CONTACT_EMAIL}. Read the `),
          pageLink("privacy", "Privacy Policy"),
          text(
            " for how we handle personal information and how to request access or deletion.",
          ),
        ),
      ],
    },
  ],
};
