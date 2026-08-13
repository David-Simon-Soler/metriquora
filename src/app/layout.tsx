import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { JsonLd } from "@/components/seo/json-ld";
import { getCanonicalSiteUrl } from "@/config/site-url";
import { socialImages } from "@/config/social-image";
import { createSiteStructuredData } from "@/lib/seo/structured-data";

import "./globals.css";

const siteUrl = getCanonicalSiteUrl();
const structuredData = createSiteStructuredData();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Metriquora",
    template: "%s | Metriquora",
  },
  description:
    "Herramientas gratuitas para entender métricas y tomar mejores decisiones de marketing.",
  openGraph: {
    images: socialImages,
    type: "website",
    locale: "es_ES",
    siteName: "Metriquora",
    title: "Metriquora",
    description:
      "Herramientas gratuitas para entender métricas y tomar mejores decisiones de marketing.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Metriquora",
    description:
      "Herramientas gratuitas para entender métricas y tomar mejores decisiones de marketing.",
    images: socialImages,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html data-scroll-behavior="smooth" lang="es">
      <body>
        <JsonLd data={structuredData} />
        <div className="site-shell">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
