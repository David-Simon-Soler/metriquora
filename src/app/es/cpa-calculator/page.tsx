import type { Metadata } from "next";
import Link from "next/link";

import { CpaCalculator } from "@/components/calculator/cpa-calculator";
import { socialImages } from "@/config/social-image";

export const metadata: Metadata = {
  title: "Calculadora CPA: coste por conversión",
  description:
    "Calcula gratis el CPA de una campaña con la inversión publicitaria y el número de conversiones. Fórmula clara y resultado en euros.",
  openGraph: {
    description:
      "Calcula el coste medio de cada conversión con la inversión publicitaria y las conversiones de tu campaña.",
    images: socialImages,
    locale: "es_ES",
    siteName: "Metriquora",
    title: "Calculadora CPA",
    type: "website",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  applicationCategory: "BusinessApplication",
  description:
    "Calculadora gratuita para obtener el coste por conversión a partir de la inversión publicitaria y las conversiones.",
  isAccessibleForFree: true,
  name: "Calculadora CPA de Metriquora",
  offers: {
    "@type": "Offer",
    price: 0,
    priceCurrency: "EUR",
  },
  operatingSystem: "Cualquier navegador web moderno",
};

export default function CpaCalculatorPage() {
  return (
    <main className="calculator-page calculator-page--metric-focus">
      <article>
        <header className="calculator-page__header site-container">
          <nav className="breadcrumb" aria-label="Migas de pan">
            <ol>
              <li>
                <Link href="/es">Inicio</Link>
              </li>
              <li aria-current="page">Calculadora CPA</li>
            </ol>
          </nav>

          <p className="eyebrow">Herramienta gratuita</p>
          <h1>Calculadora CPA</h1>
          <p className="calculator-page__summary">
            Introduce tu inversión publicitaria y el número de conversiones para
            conocer el coste medio de cada acción conseguida.
          </p>
        </header>

        <section
          className="calculator-section site-container"
          aria-label="Calculadora CPA"
        >
          <CpaCalculator />
        </section>

        <div className="calculator-content site-container">
          <section aria-labelledby="what-is-cpa">
            <p className="eyebrow">Concepto</p>
            <h2 id="what-is-cpa">¿Qué es el CPA?</h2>
            <p>
              CPA significa <em>Cost per Acquisition</em> o{" "}
              <em>Cost per Action</em>. En Metriquora lo usamos como coste por
              conversión: cuánto inviertes en publicidad, de media, por cada
              acción objetivo conseguida.
            </p>
            <p>
              Una conversión depende del objetivo de campaña. Puede ser una
              compra, un lead, un registro, una reserva, una descarga u otra
              acción que hayas definido y medido como objetivo.
            </p>
          </section>

          <section aria-labelledby="cpa-formula">
            <p className="eyebrow">Fórmula</p>
            <h2 id="cpa-formula">Cómo se calcula el CPA</h2>
            <div
              className="formula"
              role="math"
              aria-label="CPA es igual a inversión publicitaria dividida entre conversiones"
            >
              <span>CPA</span>
              <span aria-hidden="true">=</span>
              <span>Inversión publicitaria ÷ conversiones</span>
            </div>
            <p>
              Las conversiones deben ser un número entero mayor que cero. El
              cálculo mantiene su precisión y aplica dos decimales solo al
              presentar el importe.
            </p>
          </section>

          <section aria-labelledby="cpa-example">
            <p className="eyebrow">Ejemplo</p>
            <h2 id="cpa-example">Una campaña con CPA de 50,00 €</h2>
            <p>
              Si inviertes 1.000 € en publicidad y consigues 20 conversiones, el
              cálculo es 1.000 ÷ 20 = 50. Cada conversión te cuesta 50,00 € de
              media.
            </p>
          </section>

          <section aria-labelledby="cpa-vs-cac">
            <p className="eyebrow">Diferencia importante</p>
            <h2 id="cpa-vs-cac">CPA no es lo mismo que CAC</h2>
            <p>
              El CPA mide el coste de conseguir una acción o conversión concreta.
              El CAC mide el coste total de adquirir un cliente, puede incluir más
              costes además de la publicidad y se refiere específicamente a
              clientes adquiridos. Metriquora tratará el CAC como una métrica
              separada.
            </p>
          </section>

          <section aria-labelledby="interpret-cpa">
            <p className="eyebrow">Interpretación</p>
            <h2 id="interpret-cpa">Cómo interpretar el CPA</h2>
            <p>
              Un CPA menor implica menos inversión media por conversión, pero no
              determina por sí solo si una campaña es rentable. El CPA aceptable
              depende del margen, el ticket, el valor de vida del cliente y el
              objetivo. Para observar qué parte de los clics convierte, consulta
              la <Link href="/es/conversion-rate-calculator">tasa de conversión</Link>.
              Para analizar los ingresos generados por la inversión, puedes usar la{" "}
              <Link href="/es/roas-calculator">calculadora ROAS</Link>. Para combinar
              coste, conversión, ticket y margen, utiliza el{" "}
              <Link href="/es/campaign-profitability-simulator">
                simulador de rentabilidad
              </Link>
              .
            </p>
          </section>

          <section aria-labelledby="cpa-faq">
            <p className="eyebrow">Preguntas frecuentes</p>
            <h2 id="cpa-faq">Dudas habituales</h2>
            <dl className="faq-list">
              <div>
                <dt>¿Qué ocurre si no hay conversiones?</dt>
                <dd>
                  No es posible dividir entre cero, por lo que necesitas al menos
                  una conversión para calcular el CPA.
                </dd>
              </div>
              <div>
                <dt>¿Puede el CPA ser 0,00 €?</dt>
                <dd>
                  Sí. Si la inversión publicitaria es cero y existe al menos una
                  conversión medida, el resultado es 0,00 €.
                </dd>
              </div>
              <div>
                <dt>¿Qué se considera una conversión?</dt>
                <dd>
                  La acción objetivo definida para la campaña, como una compra,
                  un lead, un registro, una reserva o una descarga.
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
