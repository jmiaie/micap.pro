import { Workflow } from "@/components/Workflow";
import {
  Arrow,
  PracticeIcon,
  Inquiry,
  PropertyLinks,
} from "@/components/Frame";
import { practices, propertyPractice, SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata({
  title: "Micap LLC | Consulting & Advisory Services",
  description: SITE.description,
  path: "/",
});
export default function Home() {
  return (
    <>
      <section className="hero">
        <img
          className="facade"
          alt=""
          src="/media/facade.webp"
          srcSet="/media/facade-sm.webp 1150w, /media/facade.webp 1902w"
          sizes="(max-width: 740px) 1250px, 100vw"
          fetchPriority="high"
          width="1902"
          height="827"
        />
        <div className="wrap">
          <p className="label">Micap LLC · Consulting &amp; advisory</p>
          <h1>
            <span>Custom AI &amp; Software Engineering</span>
            <br />
            <em>Agentic Deployment</em>
          </h1>
          <p className="intro">
            We build software, optimize operations, and deploy AI agents that
            process requests, update records, and flag exceptions for review.
            Our industry experience
            spans technology, healthcare, legal, manufacturing, real estate,
            and the built environment.
          </p>
          <div className="actions">
            <a className="btn light" href="/contact/">
              Discuss your project <Arrow direction="up" />
            </a>
            <a className="link" href="#approach">
              Try a workflow <Arrow direction="down" />
            </a>
          </div>
        </div>
      </section>
      <section className="wrap directory" id="divisions">
        <div className="ruled">
          <h2>Our consulting practices</h2>
        </div>
        <div className="cards">
          {practices.map((p, i) =>
            p.slug === propertyPractice.slug ? (
              <article
                key={p.slug}
                className="property-card"
                id="construction-real-estate"
              >
                <div className="symbols">
                  <PracticeIcon index={i} />
                </div>
                <h3>{p.nav}</h3>
                <div className="service-summary">
                  <p>{p.card}</p>
                  <PropertyLinks />
                </div>
              </article>
            ) : (
              <a key={p.slug} href={"/" + p.slug + "/"}>
                <div className="symbols">
                  <PracticeIcon index={i} />
                  <Arrow direction="up" />
                </div>
                <h3>{p.nav}</h3>
                <p>{p.card}</p>
              </a>
            ),
          )}
        </div>
      </section>
      <section className="technology">
        <div className="wrap ruled">
          <h2>What we build</h2>
        </div>
        <div className="wrap services" aria-label="Software services">
          {[
            [
              "AI applications",
              "Turn documents and messages into structured data your team can review.",
            ],
            [
              "Agentic Deployment",
              "Connect AI agents to your tools and define which actions need approval.",
            ],
            [
              "Custom software",
              "Build portals, dashboards and integrations around your operations.",
            ],
          ].map(([service, desc], i) => (
            <a
              key={service}
              href={"/software/#" + ["ai", "automation", "apps"][i]}
            >
              <div>
                <BuildIcon index={i} />
                <Arrow direction="up" />
              </div>
              <h2>{service}</h2>
              <p>{desc}</p>
            </a>
          ))}
        </div>
      </section>
      <Workflow />
      <section className="approach">
        <div className="wrap split pad">
          <img
            src="/media/boardroom/1-1280.webp"
            loading="lazy"
            width="1280"
            height="850"
            alt="Conference table overlooking the hills"
          />
          <div>
            <p className="label">Our software process</p>
            <h2>Start with one workflow.</h2>
            <p>
              Show us a task your team repeats. We’ll map the steps, identify
              where software can help and agree on what a successful first
              release should do.
            </p>
            <p>
              We build a working version for your team to test. Together we
              check the exceptions, permissions and handoffs before rollout.
            </p>
            <a className="link" href="/software/">
              Explore our software services <Arrow />
            </a>
          </div>
        </div>
      </section>
      <Inquiry />
    </>
  );
}

function BuildIcon({ index }: { index: number }) {
  return (
    <svg
      width="43"
      height="43"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {
        [
          <g key="ai">
            <path d="M20 6Q21 24 38 25Q21 26 20 43Q19 26 2 25Q19 24 20 6ZM37 3Q37 11 45 11Q37 11 37 19Q37 11 29 11Q37 11 37 3Z" />
          </g>,
          <g key="flow">
            <rect x="3" y="6" width="14" height="12" rx="3" />
            <rect x="31" y="30" width="14" height="12" rx="3" />
            <path d="M17 12h16q5 0 5 5v7m-4-4 4 4 4-4M31 36H15q-5 0-5-5v-7m-4 4 4-4 4 4" />
          </g>,
          <g key="apps">
            <rect x="3" y="6" width="42" height="36" rx="4" />
            <path d="M3 15h42M9 10h1m5 0h1m3 13-6 5 6 5m10-10 6 5-6 5m-3-12-4 14" />
          </g>,
        ][index]
      }
    </svg>
  );
}
