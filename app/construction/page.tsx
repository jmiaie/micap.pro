import { PracticeView } from "@/components/PracticeView";
import { pageMetadata } from "@/lib/metadata";
import { serviceBySlug } from "@/lib/site";
const practice = serviceBySlug["construction"];
export const metadata = pageMetadata({
  title: practice.title,
  description: practice.description,
  path: "/construction/",
});
export default function PracticePage() {
  return <PracticeView practice={practice} />;
}
