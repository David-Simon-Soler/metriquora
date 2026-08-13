import type { Metadata } from "next";
import Link from "next/link";

import { socialImages } from "@/config/social-image";

export const metadata: Metadata = {
  title: "Calculadoras de marketing gratuitas",
  description:
    "Calcula, analiza y entiende el rendimiento de tus campañas con siete herramientas gratuitas, fórmulas transparentes y resultados claros.",
  openGraph: {
    description:
      "Calcula, analiza y entiende campañas con herramientas gratuitas, fórmulas transparentes y resultados claros.",
    images: socialImages,
    locale: "es_ES",
    siteName: "Metriquora",
    title: "Calculadoras de marketing gratuitas",
    type: "website",
  },
};

const calculatorGroups = [
  {
    id: "profitability-tools",
    label: "Rentabilidad",
    tools: [
      {
        description: "Relaciona ingresos atribuibles e inversión publicitaria.",
        href: "/es/roas-calculator",
        label: "ROAS",
        linkLabel: "Calcular ROAS",
      },
      {
        description: "Calcula el coste medio de cada conversión.",
        href: "/es/cpa-calculator",
        label: "CPA",
        linkLabel: "Calcular CPA",
      },
    ],
  },
  {
    id: "traffic-tools",
    label: "Coste y tráfico",
    tools: [
      {
        description: "Obtén el coste medio de cada clic.",
        href: "/es/cpc-calculator",
        label: "CPC",
        linkLabel: "Calcular CPC",
      },
      {
        description: "Mide el coste de cada 1.000 impresiones.",
        href: "/es/cpm-calculator",
        label: "CPM",
        linkLabel: "Calcular CPM",
      },
      {
        description: "Calcula qué porcentaje de impresiones generó un clic.",
        href: "/es/ctr-calculator",
        label: "CTR",
        linkLabel: "Calcular CTR",
      },
    ],
  },
  {
    id: "conversion-tools",
    label: "Conversión",
    tools: [
      {
        description: "Mide qué porcentaje de clics terminó en conversión.",
        href: "/es/conversion-rate-calculator",
        label: "Tasa de conversión",
        linkLabel: "Calcular tasa de conversión",
      },
    ],
  },
] as const;

const causalSteps = [
  "Inversión",
  "Clics",
  "Conversiones",
  "Ingresos",
  "Margen",
  "Beneficio",
] as const;

const metricRelations = [
  "Inversión",
  "Tráfico",
  "Conversión",
  "Ingresos",
  "Rentabilidad",
] as const;

export default function SpanishHomePage() {
  return (
    <main className="home-page">
      <section className="home-hero" aria-labelledby="page-title">
        <div className="home-hero__inner site-container">
          <div className="home-hero__copy">
            <p className="eyebrow">Herramientas de marketing</p>
            <h1 className="type-display" id="page-title">
              Entiende los números detrás de tus campañas.
            </h1>
            <p className="home-hero__summary">
              Calcula métricas, conecta resultados y comprende la rentabilidad
              de tus campañas con fórmulas transparentes.
            </p>
            <div className="home-hero__actions">
              <Link
                className="home-action home-action--primary"
                href="/es/campaign-profitability-simulator"
              >
                <span>Simular rentabilidad</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                className="home-action home-action--secondary"
                href="#calculators"
              >
                Ver calculadoras
              </Link>
            </div>
          </div>

          <div
            className="hero-data data-geometry data-grid"
            aria-hidden="true"
          >
            <div className="hero-data__header">
              <span>Escenario ejemplo</span>
              <span>Datos → relación → rentabilidad</span>
            </div>
            <div className="hero-data__primary">
              <span>ROAS</span>
              <strong>4,82x</strong>
              <span>Retorno publicitario</span>
            </div>
            <div className="hero-data__connection">
              <span className="hero-data__node" />
              <span className="hero-data__line" />
              <span className="hero-data__node" />
            </div>
            <div className="hero-data__secondary">
              <div>
                <span>ROI</span>
                <strong>+37,4 %</strong>
              </div>
              <div>
                <span>CPA</span>
                <strong>12,40 €</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="home-simulator section-space"
        aria-labelledby="simulator-title"
      >
        <div className="home-simulator__inner site-container">
          <div className="home-section-heading">
            <p className="eyebrow">El sistema completo</p>
            <h2 id="simulator-title">Simulador de rentabilidad de campañas</h2>
            <p>
              Conecta inversión, CPC, conversión, ticket medio, margen y costes
              para estimar el beneficio y entender qué sostiene el resultado.
            </p>
            <Link
              className="home-action home-action--dark"
              href="/es/campaign-profitability-simulator"
            >
              <span>Abrir el simulador</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <ol className="causal-flow" aria-label="Cadena causal del simulador">
            {causalSteps.map((step, index) => (
              <li key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{step}</strong>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="home-calculators section-space"
        aria-labelledby="calculators-title"
        id="calculators"
      >
        <div className="site-container">
          <div className="home-section-heading home-section-heading--wide">
            <p className="eyebrow">Calculadoras</p>
            <h2 id="calculators-title">Una respuesta clara para cada métrica</h2>
            <p>
              Seis herramientas independientes para comprobar costes,
              rendimiento y conversión sin mezclar sus definiciones.
            </p>
          </div>

          <div className="calculator-groups">
            {calculatorGroups.map((group) => (
              <section
                className="calculator-group"
                aria-labelledby={group.id}
                key={group.id}
              >
                <h3 id={group.id}>{group.label}</h3>
                <div className="calculator-grid">
                  {group.tools.map((tool) => (
                    <article className="calculator-card" key={tool.href}>
                      <h4>{tool.label}</h4>
                      <p>{tool.description}</p>
                      <Link className="calculator-card__link" href={tool.href}>
                        <span>{tool.linkLabel}</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section
        className="metric-relations section-space"
        aria-labelledby="relations-title"
      >
        <div className="metric-relations__inner site-container">
          <div className="home-section-heading">
            <p className="eyebrow">Métricas conectadas</p>
            <h2 id="relations-title">Una métrica explica solo una parte.</h2>
            <p>
              Metriquora reúne herramientas independientes y un simulador para
              comprender cómo inversión, adquisición, ingresos y margen se
              relacionan con la rentabilidad.
            </p>
          </div>

          <ol className="relation-flow" aria-label="Relación entre métricas">
            {metricRelations.map((step, index) => (
              <li key={step}>
                <span>{step}</span>
                {index < metricRelations.length - 1 ? (
                  <span aria-hidden="true">→</span>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
