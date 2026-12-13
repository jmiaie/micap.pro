import { practices, propertyPractice, CONTACT_EMAIL } from "@/lib/site";
export function Arrow({ direction = "" }: { direction?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={"arrow " + direction}
      viewBox="0 0 24 24"
      width="21"
      height="21"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
    >
      <path d="M2 12h19m-8-8 8 8-8 8" />
    </svg>
  );
}
export function Logo() {
  return (
    <a className="logo" aria-label="Micap LLC home" href="/">
      <svg
        viewBox="0 0 54 44"
        width="48"
        height="40"
        aria-hidden="true"
        fill="currentColor"
      >
        <path d="M1 41V13L11 3v38zm14 0V3l12 12v14L15 17v24zM30 15 42 3v38H32V19l-2 2zM46 7l7 7v27h-7z" />
      </svg>
      <span>MICAP</span>
      <small>LLC</small>
    </a>
  );
}
export function PropertyLinks() {
  return (
    <div className="property-links">
      {propertyPractice.links.map(({ slug, label }) => (
        <a key={slug} href={"/" + slug + "/"}>
          {label} <Arrow direction="up" />
        </a>
      ))}
    </div>
  );
}
function PracticeLinks() {
  return (
    <div className="practice-links">
      {practices.map((p) =>
        p.slug === propertyPractice.slug ? (
          <div className="property-group" key={p.slug}>
            <span>{p.nav}</span>
            <PropertyLinks />
          </div>
        ) : (
          <a key={p.slug} href={"/" + p.slug + "/"}>
            {p.nav}
          </a>
        ),
      )}
    </div>
  );
}
export function SiteHeader() {
  return (
    <header className="mast">
      <div className="wrap bar">
        <Logo />
        <nav aria-label="Main" className="desktop">
          <details>
            <summary>
              Practices{" "}
              <svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true">
                <path
                  d="m1 1 5 5 5-5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="none"
                />
              </svg>
            </summary>
            <div className="dropdown">
              <PracticeLinks />
            </div>
          </details>
          <a href="/about/">Our firm</a>
          <a href="/#approach">Workflow demo</a>
        </nav>
        <a className="btn contact" href="/contact/">
          Get in touch <Arrow direction="up" />
        </a>
        <details className="mobile">
          <summary aria-label="Menu">
            <i />
            <i />
          </summary>
          <nav className="dropdown" aria-label="Mobile">
            <a href="/#divisions">Our practices</a>
            <PracticeLinks />
            <a href="/about/">Our firm</a>
            <a href="/#approach">Workflow demo</a>
            <a href="/contact/">Get in touch</a>
          </nav>
        </details>
      </div>
    </header>
  );
}
export function SiteFooter() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <Logo />
            <a className="mail" href={"mailto:" + CONTACT_EMAIL}>
              {CONTACT_EMAIL}
            </a>
          </div>
          <div>
            <h2>Practices</h2>
            <PracticeLinks />
          </div>
          <div>
            <h2>Micap LLC</h2>
            <a href="/about/">Our firm</a>
            <a href="/#approach">Workflow demo</a>
            <a href="/contact/">Get in touch</a>
          </div>
        </div>
        <div className="bottom">
          <span>© Micap LLC</span>
          <a href="/privacy/">Privacy Policy</a>
          <a href="/terms/">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
export function Inquiry({ slug = "" }: { slug?: string }) {
  return (
    <section className="inquiry">
      <div className="wrap">
        <h2>Discuss your project.</h2>
        <a
          className="btn"
          href={"/contact/?request=call" + (slug ? "&practice=" + slug : "")}
        >
          Request a discovery call <Arrow direction="up" />
        </a>
      </div>
    </section>
  );
}
export function Figures() {
  return (
    <section className="scale">
      <div className="wrap pad">
        <p className="label">Capital program experience</p>
        <h2>Class A+ multifamily portfolio</h2>
        <p>
          These figures describe the experience our practices draw on across one
          portfolio.
        </p>
        <dl>
          {[
            ["$3 billion+", "Portfolio value"],
            ["$250M+", "Project size"],
            ["$25M+", "Annual spend"],
            ["3,600+", "Units in the program"],
            ["Class A", "Retail Spaces"],
          ].map(([n, d]) => (
            <div key={d}>
              <dt>{n}</dt>
              <dd>{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
export function PracticeIcon({ index }: { index: number }) {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      stroke="currentColor"
      fill="none"
      strokeWidth="1.55"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {
        [
          <g key="chip">
            <rect x="10" y="10" width="28" height="28" rx="3" />
            <path d="M16 4v6m8-6v6m8-6v6M16 38v6m8-6v6m8-6v6M4 16h6m-6 8h6m-6 8h6m28-16h6m-6 8h6m-6 8h6M21 19l-5 5 5 5m6-10 5 5-5 5" />
          </g>,
          <path
            key="chart"
            d="M5 42h38M9 36V25h6v11m6 0V20h6v16m6 0V14h6v22M5 18l12-8 8 3L40 3m-9 0h9v8"
          />,
          <g key="exec">
            <circle cx="24" cy="12" r="6" />
            <path d="M13 41v-7a11 11 0 0 1 22 0v7M11 20a5 5 0 1 1 3-9m20 0a5 5 0 1 1 3 9M3 37v-4a9 9 0 0 1 10-9m22 0a9 9 0 0 1 10 9v4M24 25v9" />
          </g>,
          <path
            key="crane"
            d="M5 43h22M12 43V17m8 0v26M4 12h40v5H4zM6 12 16 3l25 9M16 3v9m-4 5 8 8-8 8 8 9m17-25v12c0 4-6 4-6 0M5 17v5h4v-5"
          />,
          <path
            key="estate"
            d="M3 43h42M7 43V15l17-9v37m0-29 15 7v22M13 20v3m5-6v3m-5 8v3m5-6v3m-5 8v3m5-6v3m12-13v3m4-1v3m-4 3v3m4-1v3"
          />,
        ][index]
      }
    </svg>
  );
}
