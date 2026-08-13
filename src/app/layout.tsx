import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

import "./globals.css";

export const metadata: Metadata = {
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
    <html lang="es">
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
