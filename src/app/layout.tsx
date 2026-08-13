import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getSiteUrl } from "@/config/site-url";
import { socialImages } from "@/config/social-image";

import "./globals.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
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
        <div className="site-shell">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
