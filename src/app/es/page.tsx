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
              Simula la rentabilidad de una campaña o consulta seis calculadoras
              especializadas con fórmulas transparentes.
            </p>
          </div>

          <article className="featured-tool">
            <div>
              <p className="eyebrow">Herramienta destacada</p>
              <h3>Simulador de rentabilidad de campañas</h3>
              <p>
                Conecta inversión, CPC, conversión, ticket, margen y costes para
                estimar beneficio, ROAS, CPA, ROI y punto de equilibrio.
              </p>
            </div>
            <Link
              className="tool-link"
              href="/es/campaign-profitability-simulator"
            >
              <span>Simular una campaña</span>
              <span aria-hidden="true">→</span>
            </Link>
          </article>

          <div className="tool-groups">
            <section className="tool-group" aria-labelledby="profitability-tools">
              <h3 id="profitability-tools">Rentabilidad</h3>
              <div className="tool-list">
              <article className="tool-card">
              <h4>Calculadora ROAS</h4>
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
              <h4>Calculadora CPA</h4>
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
            </section>
            <section className="tool-group" aria-labelledby="traffic-tools">
              <h3 id="traffic-tools">Coste y tráfico</h3>
              <div className="tool-list">
                <article className="tool-card"><h4>Calculadora CPC</h4><p>Calcula el coste medio de cada clic conseguido por una campaña.</p><Link className="tool-link" href="/es/cpc-calculator"><span>Calcular CPC</span><span aria-hidden="true">→</span></Link></article>
                <article className="tool-card"><h4>Calculadora CPM</h4><p>Obtén el coste medio de cada 1.000 impresiones publicitarias.</p><Link className="tool-link" href="/es/cpm-calculator"><span>Calcular CPM</span><span aria-hidden="true">→</span></Link></article>
                <article className="tool-card"><h4>Calculadora CTR</h4><p>Mide qué porcentaje de las impresiones generó un clic.</p><Link className="tool-link" href="/es/ctr-calculator"><span>Calcular CTR</span><span aria-hidden="true">→</span></Link></article>
              </div>
            </section>
            <section className="tool-group" aria-labelledby="conversion-tools">
              <h3 id="conversion-tools">Conversión</h3>
              <div className="tool-list">
                <article className="tool-card"><h4>Tasa de conversión</h4><p>Calcula qué porcentaje de los clics terminó en una conversión.</p><Link className="tool-link" href="/es/conversion-rate-calculator"><span>Calcular tasa de conversión</span><span aria-hidden="true">→</span></Link></article>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
