import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página no encontrada",
  description: "La página solicitada no existe en MarketingCalc.",
  robots: {
    follow: true,
    index: false,
  },
};

export default function NotFoundPage() {
  return (
    <main className="empty-state site-container">
      <section className="reading-width" aria-labelledby="not-found-title">
        <p className="eyebrow">Error 404</p>
        <h1 className="type-display" id="not-found-title">
          Esta página no existe.
        </h1>
        <p className="empty-state__summary">
          Comprueba la dirección o vuelve al inicio de MarketingCalc.
        </p>
        <p>
          <Link href="/es">Volver al inicio</Link>
        </p>
      </section>
    </main>
  );
}
