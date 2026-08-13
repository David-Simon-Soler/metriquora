"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="empty-state site-container">
      <section className="reading-width" aria-labelledby="error-title">
        <p className="eyebrow">Error inesperado</p>
        <h1 className="type-display" id="error-title">
          No hemos podido cargar esta página.
        </h1>
        <p className="empty-state__summary">
          Puedes intentarlo de nuevo o volver al inicio de MarketingCalc.
        </p>
        <div className="error-actions">
          <button className="button" onClick={reset} type="button">
            Intentar de nuevo
          </button>
          <Link href="/es">Volver al inicio</Link>
        </div>
      </section>
    </main>
  );
}
