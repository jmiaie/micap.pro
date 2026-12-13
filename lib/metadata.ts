import type { Metadata } from "next";
import { markdownHref } from "./markdown-path";
import { SITE } from "./site";

const image = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Micap LLC — Custom AI & Software Engineering, Agentic Deployment",
};

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = SITE.url + (path === "/" ? "/" : path);
  const fullTitle = path === "/" ? title : `${title} — Micap LLC`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: url,
      types: {
        "text/markdown": markdownHref(path),
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE.name,
      type: "website",
      locale: SITE.locale,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/og.png"],
    },
  };
}
