import { PracticeView } from "@/components/PracticeView";
import { realEstateFocus } from "@/lib/page-copy";
import { pageMetadata } from "@/lib/metadata";
import { practiceBySlug } from "@/lib/site";

const practice = practiceBySlug["real-estate"];

export const metadata = pageMetadata({
  title: practice.title,
  description: practice.description,
  path: "/real-estate/",
});

export default function RealEstatePage() {
  return (
    <PracticeView practice={practice}>
      <section className="border-y border-line">
        <div className="mx-auto max-w-page px-6 py-16 sm:px-10">
          <h2 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            {realEstateFocus.heading}
          </h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-3">
          {realEstateFocus.items.map((item) => (
            <div key={item.title}>
              <h3 className="font-display text-3xl font-medium text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {item.body}
              </p>
            </div>
          ))}
          </div>
        </div>
      </section>
    </PracticeView>
  );
}
