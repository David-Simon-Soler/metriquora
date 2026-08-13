import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getSiteUrl } from "@/config/site-url";

import "./globals.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: "MarketingCalc",
    template: "%s | MarketingCalc",
  },
  description:
    "Herramientas gratuitas para entender métricas y tomar mejores decisiones de marketing.",
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "MarketingCalc",
    title: "MarketingCalc",
    description:
      "Herramientas gratuitas para entender métricas y tomar mejores decisiones de marketing.",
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
