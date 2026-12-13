/** Public markdown mirror for an HTML route. `/` is `/index.md`; `/about/` is `/about.md`. */
export function markdownHref(path: string): string {
  if (path === "/" || path === "") return "/index.md";
  const slug = path.replace(/^\/+|\/+$/g, "");
  return `/${slug}.md`;
}
