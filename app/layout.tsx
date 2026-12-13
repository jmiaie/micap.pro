import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter, SiteHeader } from "@/components/Frame";
import { SITE, organizationJsonLd } from "@/lib/site";
import "./globals.css";

const ogImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Micap LLC — Custom AI & Software Engineering, Agentic Deployment",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.name,
    template: "%s — Micap LLC",
  },
  description: SITE.description,
  applicationName: SITE.name,
  creator: SITE.name,
  openGraph: {
    type: "website",
    locale: SITE.locale,
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.name,
    description: SITE.description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.name,
    description: SITE.description,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#fdfdfb",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="describedby" href="/llms.txt" type="text/markdown" />
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <JsonLd data={organizationJsonLd} />
        <Script src="/interactions.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
