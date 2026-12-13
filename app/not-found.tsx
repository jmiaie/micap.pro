import { Arrow } from "@/components/Frame";
export default function NotFound() {
  return (
    <section className="wrap pad">
      <p className="label">404</p>
      <h1>Page not found.</h1>
      <a className="btn" href="/">
        Return home <Arrow />
      </a>
    </section>
  );
}
