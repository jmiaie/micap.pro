import { CONTACT_EMAIL, practices } from "@/lib/site";
import { Arrow } from "@/components/Frame";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Micap LLC at info@micap.pro to discuss a project or request a discovery call with our advisory team.",
  path: "/contact/",
});
export default function Contact() {
  return (
    <section className="wrap pad intake">
      <div>
        <p className="label">Contact Micap LLC</p>
        <h1>Start a conversation.</h1>
        <p>
          Tell us about the project, the challenge you face and what you want to
          accomplish. A short description is enough to start.
        </p>
        <p>
          <a className="link" href={"mailto:" + CONTACT_EMAIL}>
            {CONTACT_EMAIL} <Arrow direction="up" />
          </a>
        </p>
        <p className="note">
          This form prepares an email in your own mail app. The site does not
          store your message. Please leave out confidential details.
        </p>
      </div>
      <form
        id="inquiry"
        action={"mailto:" + CONTACT_EMAIL}
        method="post"
        encType="text/plain"
      >
        <fieldset>
          <legend>How can we help?</legend>
          <label>
            <input type="radio" name="request" value="project" defaultChecked />{" "}
            Discuss a project
          </label>
          <label>
            <input type="radio" name="request" value="call" /> Request a
            discovery call
          </label>
        </fieldset>
        <div className="fields">
          <label>
            Name
            <input
              name="name"
              autoComplete="name"
              required
              maxLength={90}
              pattern={".*\\S.*"}
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              required
              maxLength={150}
              autoComplete="email"
            />
          </label>
        </div>
        <label>
          Organization (optional)
          <input
            name="organization"
            maxLength={100}
            autoComplete="organization"
          />
        </label>
        <label>
          Practice
          <select name="practice">
            <option value="">Not sure yet</option>
            {practices.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.nav}
              </option>
            ))}
          </select>
        </label>
        <label>
          How can Micap help with your project?
          <textarea name="message" required rows={4} maxLength={750} />
        </label>
        <label id="availability" hidden>
          Preferred times and time zone (optional)
          <input name="availability" maxLength={100} />
          <small>
            We’ll confirm availability by email. This request does not reserve a
            time or opt you into texts.
          </small>
        </label>
        <p className="note">
          Review and send the draft in your mail app. See our{" "}
          <a href="/privacy/">Privacy Policy</a> and{" "}
          <a href="/terms/">Terms of Service</a>.
        </p>
        <button type="submit" className="btn">
          Open email draft <Arrow direction="up" />
        </button>
        <div id="fallback" role="status" hidden>
          <p>
            If your email app didn’t open, copy the text below into an email to{" "}
            {CONTACT_EMAIL}. Nothing has been sent by this site.
          </p>
          <textarea aria-label="Copy of your inquiry" readOnly rows={6} />
        </div>
      </form>
    </section>
  );
}
