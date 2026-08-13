import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Herramientas de marketing gratuitas",
  description:
    "Calculadoras gratuitas, rápidas y transparentes para entender campañas y tomar mejores decisiones de marketing.",
};

export default function SpanishHomePage() {
  return (
    <main>
      <section className="home-hero site-container" aria-labelledby="page-title">
        <p className="eyebrow">Herramientas de marketing</p>
        <h1 className="type-display" id="page-title">
          Métricas claras para decisiones mejores.
        </h1>
        <p className="home-hero__summary">
          Calculadoras gratuitas, rápidas y transparentes para entender el
          rendimiento de tus campañas sin registro.
        </p>
      </section>

      <section
        className="available-tools section-space"
        aria-labelledby="tools-title"
      >
        <div className="site-container">
          <div className="available-tools__heading reading-width">
            <p className="eyebrow">Primera herramienta disponible</p>
            <h2 id="tools-title">Calculadora ROAS</h2>
            <p>
              Relaciona ingresos atribuibles e inversión publicitaria para saber
              cuántos euros genera cada euro invertido.
            </p>
          </div>

          <Link className="tool-link" href="/es/roas-calculator">
            <span>Calcular ROAS</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
