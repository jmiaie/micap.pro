import { practices, propertyPractice } from "@/lib/site";
import { Arrow, Figures, Inquiry, PropertyLinks } from "@/components/Frame";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata({
  title: "Our firm",
  description:
    "Micap LLC is a consulting firm with four practices and experience in technology, healthcare, legal, manufacturing, real estate, and the built environment.",
  path: "/about/",
});
export default function About() {
  return (
    <>
      <section className="inner">
        <div className="wrap split">
          <div>
            <p className="label">Our firm</p>
            <h1>About Micap LLC</h1>
            <p>
              Micap LLC is a consulting firm with four practices. We build
              software, improve business operations, provide fractional
              executive support and manage capital projects for property owners.
              Our industry experience also includes technology, healthcare,
              legal, and manufacturing.
            </p>
            <a className="btn light" href="/contact/">
              Contact Micap <Arrow direction="up" />
            </a>
          </div>
          <img
            src="/media/about-1600.webp"
            alt="Aerial view of a lakefront neighborhood in Irvine"
            width="900"
            height="800"
          />
        </div>
      </section>
      <section className="wrap pad listing">
        <h2>Firm capabilities</h2>
        <div>
          {practices.map((p, i) => (
            <section key={p.slug}>
              <span>0{i + 1}</span>
              <div>
                <h3>
                  {p.slug === propertyPractice.slug ? (
                    p.title
                  ) : (
                    <a href={"/" + p.slug + "/"}>
                      {p.title} <Arrow direction="up" />
                    </a>
                  )}
                </h3>
                <p>{p.card}</p>
                {p.slug === propertyPractice.slug && <PropertyLinks />}
              </div>
            </section>
          ))}
        </div>
      </section>
      <Figures />
      <Inquiry />
    </>
  );
}
