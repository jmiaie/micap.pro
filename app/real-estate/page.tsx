import { PracticeView } from "@/components/PracticeView";
import { pageMetadata } from "@/lib/metadata";
import { serviceBySlug } from "@/lib/site";
const practice = serviceBySlug["real-estate"];
export const metadata = pageMetadata({
  title: practice.title,
  description: practice.description,
  path: "/real-estate/",
});
export default function PracticePage() {
  return <PracticeView practice={practice} />;
}
