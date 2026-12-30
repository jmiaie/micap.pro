import type { MetadataRoute } from "next";
import { routes, SITE } from "@/lib/site";

const meta: Record<string, { priority: number; lastModified?: string }> = {
  "/": { priority: 1, lastModified: "2026-12-13" },
  "/software/": { priority: 0.8, lastModified: "2026-12-13" },
  "/business/": { priority: 0.8, lastModified: "2026-12-13" },
  "/fractional/": { priority: 0.8, lastModified: "2026-12-13" },
  "/construction/": { priority: 0.8, lastModified: "2026-12-13" },
  "/real-estate/": { priority: 0.8, lastModified: "2026-12-13" },
  "/about/": { priority: 0.6, lastModified: "2026-12-13" },
  "/contact/": { priority: 0.6, lastModified: "2026-12-13" },
  "/privacy/": { priority: 0.3, lastModified: "2026-12-10" },
  "/terms/": { priority: 0.3, lastModified: "2026-12-10" },
};

// Required by `output: "export"` since Next 15: metadata routes are static.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: path === "/" ? `${SITE.url}/` : `${SITE.url}${path}`,
    lastModified: meta[path]?.lastModified ?? "2026-12-13",
    changeFrequency: "monthly",
    priority: meta[path]?.priority ?? 0.5,
  }));
}
