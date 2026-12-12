import { practiceBySlug } from "./site";

export const legalPracticeNames = [
  "AI & Software Development",
  practiceBySlug.business.title,
  practiceBySlug.fractional.title,
  "Owner\u2019s Representation",
  practiceBySlug["real-estate"].title,
] as const;

export function legalPracticeList() {
  const names = [...legalPracticeNames];
  const last = names.pop();
  return `${names.join(", ")}, and ${last}`;
}
