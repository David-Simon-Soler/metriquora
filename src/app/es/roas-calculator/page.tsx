import type { Metadata } from "next";
import Link from "next/link";

import { RoasCalculator } from "@/components/calculator/roas-calculator";
import { socialImages } from "@/config/social-image";

export const metadata: Metadata = {
  title: "Calculadora ROAS: retorno de la inversión publicitaria",
  description:
    "Calcula gratis el ROAS de una campaña con la inversión publicitaria y los ingresos atribuibles. Fórmula transparente y resultado fácil de interpretar.",
  openGraph: {
    description:
      "Calcula el retorno de tu inversión publicitaria con una fórmula transparente y un resultado fácil de interpretar.",
    images: socialImages,
    locale: "es_ES",
    siteName: "Metriquora",
    title: "Calculadora ROAS",
    type: "website",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  applicationCategory: "BusinessApplication",
  description:
    "Calculadora gratuita para obtener el ROAS a partir de la inversión publicitaria y los ingresos atribuibles.",
  isAccessibleForFree: true,
  name: "Calculadora ROAS de Metriquora",
  offers: {
    "@type": "Offer",
    price: 0,
    priceCurrency: "EUR",
  },
  operatingSystem: "Cualquier navegador web moderno",
};

export default function RoasCalculatorPage() {
  return (
    <main className="calculator-page calculator-page--metric-focus">
      <article>
        <header className="calculator-page__header site-container">
          <nav className="breadcrumb" aria-label="Migas de pan">
            <ol>
              <li>
                <Link href="/es">Inicio</Link>
              </li>
              <li aria-current="page">Calculadora ROAS</li>
            </ol>
          </nav>

          <p className="eyebrow">Herramienta gratuita</p>
          <h1>Calculadora ROAS</h1>
          <p className="calculator-page__summary">
            Introduce tu inversión publicitaria y los ingresos atribuibles para
            conocer cuántos euros genera cada euro invertido.
          </p>
        </header>

        <section
          className="calculator-section site-container"
          aria-label="Calculadora ROAS"
        >
          <RoasCalculator />
        </section>

        <div className="calculator-content site-container">
          <section aria-labelledby="what-is-roas">
            <p className="eyebrow">Concepto</p>
            <h2 id="what-is-roas">¿Qué es el ROAS?</h2>
            <p>
              ROAS significa <em>Return on Ad Spend</em>. Mide cuántos ingresos
              atribuibles genera una campaña por cada unidad monetaria invertida
              en publicidad. Un ROAS de 4,00x indica 4 € de ingresos por cada 1 €
              de inversión publicitaria.
            </p>
          </section>

          <section aria-labelledby="roas-formula">
            <p className="eyebrow">Fórmula</p>
            <h2 id="roas-formula">Cómo se calcula</h2>
            <div
              className="formula"
              role="math"
              aria-label="ROAS es igual a ingresos atribuibles divididos entre inversión publicitaria"
            >
              <span>ROAS</span>
              <span aria-hidden="true">=</span>
              <span>Ingresos atribuibles ÷ inversión publicitaria</span>
            </div>
            <p>
              La fórmula conserva toda la precisión durante el cálculo. Los dos
              decimales se aplican únicamente al mostrar el resultado.
            </p>
          </section>

          <section aria-labelledby="roas-example">
            <p className="eyebrow">Ejemplo</p>
            <h2 id="roas-example">Una campaña con ROAS 4,00x</h2>
            <p>
              Si inviertes 1.000 € en publicidad y atribuyes 4.000 € de ingresos
              a esa campaña, el cálculo es 4.000 ÷ 1.000 = 4. El resultado se
              presenta como 4,00x, equivalente a 400 %.
            </p>
          </section>

          <section aria-labelledby="roas-vs-roi">
            <p className="eyebrow">Diferencia importante</p>
            <h2 id="roas-vs-roi">ROAS no es lo mismo que ROI</h2>
            <p>
              El ROAS compara ingresos atribuibles e inversión publicitaria. El
              ROI evalúa el retorno respecto al coste y suele incorporar beneficio
              y otros gastos. Por eso no deben utilizarse como si fueran la misma
              métrica. Si quieres medir el coste medio de cada acción conseguida,
              utiliza la <Link href="/es/cpa-calculator">calculadora CPA</Link>. Si
              quieres combinar ROAS, margen y costes, prueba el{" "}
              <Link href="/es/campaign-profitability-simulator">
                simulador de rentabilidad
              </Link>
              .
            </p>
          </section>

          <section aria-labelledby="roas-faq">
            <p className="eyebrow">Preguntas frecuentes</p>
            <h2 id="roas-faq">Dudas habituales</h2>
            <dl className="faq-list">
              <div>
                <dt>¿Qué significa un ROAS de 1,00x?</dt>
                <dd>
                  Que los ingresos atribuibles igualan la inversión publicitaria:
                  1 € de ingresos por cada 1 € invertido.
                </dd>
              </div>
              <div>
                <dt>¿Puede el ROAS ser cero?</dt>
                <dd>
                  Sí. Si existe inversión publicitaria pero no hay ingresos
                  atribuibles, el ROAS es 0,00x.
                </dd>
              </div>
              <div>
                <dt>¿Un ROAS alto siempre implica rentabilidad?</dt>
                <dd>
                  No necesariamente. La rentabilidad también depende del margen,
                  costes adicionales, devoluciones y criterio de atribución.
                </dd>
              </div>
            </dl>
          </section>
        </div>
      </article>

      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        type="application/ld+json"
      />
    </main>
  );
}
