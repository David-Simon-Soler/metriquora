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
            <p className="eyebrow">Calculadoras gratuitas</p>
            <h2 id="tools-title">Herramientas disponibles</h2>
            <p>
              Calcula dos métricas esenciales de campaña con fórmulas transparentes
              y resultados fáciles de interpretar.
            </p>
          </div>

          <div className="tool-list">
            <article className="tool-card">
              <h3>Calculadora ROAS</h3>
              <p>
                Relaciona ingresos atribuibles e inversión publicitaria para saber
                cuántos euros genera cada euro invertido.
              </p>
              <Link className="tool-link" href="/es/roas-calculator">
                <span>Calcular ROAS</span>
                <span aria-hidden="true">→</span>
              </Link>
            </article>
            <article className="tool-card">
              <h3>Calculadora CPA</h3>
              <p>
                Divide la inversión publicitaria entre las conversiones para
                conocer el coste medio de cada acción objetivo.
              </p>
              <Link className="tool-link" href="/es/cpa-calculator">
                <span>Calcular CPA</span>
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
