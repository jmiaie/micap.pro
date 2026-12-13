import { practices } from "./site";

export const legalPracticeNames = practices.map((practice) => practice.title);

export function legalPracticeList() {
  const names = [...legalPracticeNames];
  const last = names.pop();
  return `${names.join(", ")}, and ${last}`;
}
