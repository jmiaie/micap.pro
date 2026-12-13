import { Arrow, Figures, Inquiry } from "./Frame";
import { practices, propertyPractice, type Service } from "@/lib/site";
export function PracticeView({ practice: p }: { practice: Service }) {
  const shared = p.slug === "construction" || p.slug === "real-estate";
  const sibling = propertyPractice.links.find((link) => link.slug !== p.slug);
  const url = "/contact/?practice=" + p.slug;
  return (
    <>
      <section className="inner">
        <div className="wrap split">
          <div>
            <a
              href={shared ? "/#construction-real-estate" : "/#divisions"}
              className="label"
            >
              {shared
                ? propertyPractice.title
                : "Our practices / " +
                  String(
                    practices.findIndex((item) => item.slug === p.slug) + 1,
                  ).padStart(2, "0")}
            </a>
            <h1>{p.title}</h1>
            <p>{p.lede}</p>
            <a href={url} className="btn light">
              Discuss your project <Arrow direction="up" />
            </a>
          </div>
          <img
            className={p.slug === "software" ? "server" : undefined}
            src={"/media/" + p.image}
            alt={p.alt}
            width="900"
            height="800"
          />
        </div>
      </section>
      <section
        className="wrap pad listing"
        id={p.slug === "fractional" ? "fractional-executive-services" : "scope"}
      >
        <div>
          <h2>What we cover</h2>
          {shared && sibling && (
            <a className="link sibling" href={"/" + sibling.slug + "/"}>
              Explore {sibling.label} <Arrow direction="up" />
            </a>
          )}
        </div>
        <div>
          {p.covers.map(([title, body], i) => (
            <section
              key={title}
              id={
                p.slug === "fractional"
                  ? [
                      "leadership-operations",
                      "technology-ai",
                      "finance-growth",
                    ][i]
                  : p.slug === "software"
                    ? ["ai", "apps", "automation", "integrations"][i]
                    : undefined
              }
            >
              <span>0{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </section>
          ))}
        </div>
      </section>
      {["construction", "real-estate"].includes(p.slug) && <Figures />}
      <section className="wrap pad split question">
        <div>
          <p className="label">A question we can help answer</p>
          <h2>{p.question}</h2>
        </div>
        <div>
          <p>{p.answer}</p>
          {p.slug === "real-estate" && (
            <p>
              <small>
                This page is not an offer of securities or a brokerage
                solicitation.
              </small>
            </p>
          )}
          <a href="/#divisions" className="link">
            All practices <Arrow />
          </a>
        </div>
      </section>
      <Inquiry slug={p.slug} />
    </>
  );
}
