export const CONTACT_EMAIL = "info@micap.pro";
export const LEGAL_EFFECTIVE_DATE = "December 10, 2026";
export const SITE = {
  name: "Micap LLC",
  url: "https://micap.pro",
  locale: "en_US",
  description:
    "Micap LLC is a consulting firm offering AI Engineering & Software Development, business consulting, fractional executive services, and Built Environment & Real Estate Services.",
};

export const services = [
  {
    slug: "software",
    nav: "AI & Software Dev",
    title: "AI Engineering & Software Development",
    card: "Build custom applications and deploy AI agents that work across your business systems.",
    lede: "We build software around the work your people do. That can mean an AI assistant for field reports, a customer portal or an integration that keeps orders in sync across systems.",
    description:
      "AI Engineering & Software Development by Micap LLC. Custom applications, AI agent deployment, API integrations and workflow automation for enterprises.",
    image: "server.jpg",
    alt: "Server racks in a data center",
    covers: [
      [
        "AI applications",
        "Extract key details from incoming documents, search internal knowledge or draft responses for review. We define which actions require human approval and test for missing or conflicting information.",
      ],
      [
        "Custom software",
        "Build internal tools and customer portals around your operating process. Define what each role can see, edit and approve.",
      ],
      [
        "Agentic Deployment",
        "Deploy AI agents that route requests and update records across your systems. Define access permissions, test exceptions and require approval for sensitive actions.",
      ],
      [
        "System integrations",
        "Connect the applications you already use through APIs. Define which system owns each record and how to handle duplicates, failed updates and retries.",
      ],
    ],
    question: "What does a first release look like?",
    answer:
      "Start with one workflow and agree on a test for success. We map the inputs, build a working version and review it with the people who use it. Before rollout, we agree on access, data handling, documentation and support.",
  },
  {
    slug: "business",
    nav: "Business Consulting",
    title: "Business Consulting",
    card: "Map operations, clarify responsibilities and remove bottlenecks.",
    lede: "We trace how work moves through a business, from the initial request to the final handoff. That gives your team a practical way to simplify routine work.",
    description:
      "Business Consulting from Micap LLC. Process reviews, operating procedures and implementation planning for business teams.",
    image: "business-1600.webp",
    alt: "San Francisco’s financial district from above",
    covers: [
      [
        "Process review",
        "Identify where information gets lost and where people repeat work.",
      ],
      [
        "Operating procedures",
        "Define the steps, exceptions and approvals for a recurring process.",
      ],
      [
        "Implementation planning",
        "Sequence changes, document responsibilities and make the new workflow easy to adopt.",
      ],
    ],
    question: "Where do customer requests stall?",
    answer:
      "We trace a request from intake to resolution. Often the most useful change is a clear handoff between teams, a single place to check status or an automated prompt for missing information.",
  },
  {
    slug: "fractional",
    nav: "Fractional Executive Services",
    title: "Fractional Executive Services",
    card: "Part-time executive support for operations, technology and change initiatives.",
    lede: "Micap LLC provides part-time executive support for a defined operational or technology initiative. We agree on responsibilities, decision authority and a handover plan up front.",
    description:
      "Fractional Executive Services from Micap LLC for technology delivery, AI adoption and business operations.",
    image: "boardroom/3-1920.webp",
    alt: "Sunlit boardroom with a long conference table",
    covers: [
      [
        "Leadership & Operations",
        "Coordinate priorities across departments, establish a reporting rhythm and resolve operational bottlenecks.",
      ],
      [
        "Technology & AI",
        "Oversee software delivery, assess vendor proposals and guide adoption of AI workflows.",
      ],
      [
        "Finance & Growth",
        "Connect project spending to operating milestones and make commitments visible to leadership.",
      ],
    ],
    question: "How do we keep a rollout on track?",
    answer:
      "We agree on the decisions that need executive attention, review progress with the people doing the work and maintain a record of risks and commitments through handover.",
  },
  {
    slug: "construction",
    nav: "Built Environment",
    title: "Built Environment",
    card: "Construction management, value engineering and cost-overrun prevention.",
    lede: "We provide construction management, value engineering and cost-overrun prevention from design review through closeout. We advise on mission-critical facilities, battery energy storage systems (BESS) and solar projects.",
    description:
      "Micap LLC provides construction management, value engineering and cost-overrun prevention for capital projects through its Built Environment & Real Estate Services practice.",
    image: "construction-1600.webp",
    alt: "A construction crew working on scaffolding in San Francisco",
    covers: [
      [
        "Construction management",
        "Coordinate design, procurement and field work against the approved scope, budget and schedule.",
      ],
      [
        "Value engineering",
        "Compare material and design alternatives against installation cost, long-term performance and maintenance needs.",
      ],
      [
        "Cost-overrun prevention",
        "Review allowances, contingencies and change orders. Track how proposed changes affect the forecast before approving them.",
      ],
    ],
    question: "How can we bring the project back within budget?",
    answer:
      "We review bids, drawings and proposed changes together. We identify savings that preserve performance and show what each alternative means for the schedule.",
  },
  {
    slug: "real-estate",
    nav: "Real Estate Advising & Strategy",
    title: "Real Estate Advising & Strategy",
    card: "Owner’s Representation, acquisitions and capital planning for property portfolios.",
    lede: "Owner’s Representation brings our team to your side of the table. We advise on acquisitions, capital plans and improvements for multifamily and commercial properties.",
    description:
      "Owner’s Representation leads Real Estate Advising & Strategy at Micap LLC, alongside acquisition reviews and capital planning for properties and portfolios.",
    image: "real-estate-1600.webp",
    alt: "Lakeside residential properties in Irvine, California",
    covers: [
      [
        "Owner’s Representation",
        "We represent your interests across a single property or a portfolio, reviewing documents, coordinating project teams and checking work in the field.",
      ],
      [
        "Acquisitions",
        "Test the purchase assumptions against property condition and the work required after closing.",
      ],
      [
        "Capital planning",
        "Prioritize repairs and improvements by urgency, cost and the impact of deferring the work.",
      ],
      [
        "Property improvements",
        "Plan renovations around occupancy, lease obligations and the sequence of work on site.",
      ],
    ],
    question: "What will this property need after closing?",
    answer:
      "We review the acquisition assumptions alongside site conditions, then sequence improvements and estimate their impact on the capital plan. Our work includes Southern California and Maricopa County, Arizona.",
  },
] as const;
export type Service = (typeof services)[number];
export const serviceBySlug = Object.fromEntries(
  services.map((service) => [service.slug, service]),
) as Record<Service["slug"], Service>;

export const propertyPractice = {
  slug: "construction-real-estate",
  title: "Built Environment & Real Estate Services",
  nav: "Built Environment & Real Estate Services",
  card: "Construction management and value engineering for capital projects. Owner’s Representation and acquisition advice for real estate.",
  links: [
    { slug: "construction", label: "Built Environment" },
    { slug: "real-estate", label: "Real Estate" },
  ],
} as const;

// Four practices share five service routes. The directory, form and legal lists
// always use the practice names, while the sitemap lists every service page.
export const practices = [
  serviceBySlug.software,
  serviceBySlug.business,
  serviceBySlug.fractional,
  propertyPractice,
] as const;
export const routes = [
  "/",
  ...services.map((p) => "/" + p.slug + "/"),
  "/about/",
  "/contact/",
  "/privacy/",
  "/terms/",
];
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.name,
  url: SITE.url,
  email: CONTACT_EMAIL,
  description: SITE.description,
  knowsAbout: [...practices.map((p) => p.title), "Owner’s Representation"],
};
