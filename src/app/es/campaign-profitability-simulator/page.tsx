import type { Metadata } from "next";
import Link from "next/link";

import { CampaignProfitabilitySimulator } from "@/components/calculator/campaign-profitability-simulator";

export const metadata: Metadata = {
  title: "Simulador de rentabilidad de campañas",
  description:
    "Estima clics, conversiones, ingresos, beneficio, ROAS, CPA y ROI a partir de inversión, CPC, conversión, ticket, margen y costes.",
  openGraph: {
    description:
      "Simula la rentabilidad de una campaña conectando adquisición, conversión, margen y costes.",
    locale: "es_ES",
    siteName: "MarketingCalc",
    title: "Simulador de rentabilidad de campañas",
    type: "website",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  applicationCategory: "BusinessApplication",
  description:
    "Simulador gratuito para estimar la rentabilidad de una campaña publicitaria a partir de sus principales supuestos económicos.",
  isAccessibleForFree: true,
  name: "Simulador de rentabilidad de campañas de MarketingCalc",
  offers: {
    "@type": "Offer",
    price: 0,
    priceCurrency: "EUR",
  },
  operatingSystem: "Cualquier navegador web moderno",
};

export default function CampaignProfitabilitySimulatorPage() {
  return (
    <main className="calculator-page simulator-page">
      <article>
        <header className="calculator-page__header site-container">
          <nav className="breadcrumb" aria-label="Migas de pan">
            <ol>
              <li>
                <Link href="/es">Inicio</Link>
              </li>
              <li aria-current="page">Simulador de rentabilidad</li>
            </ol>
          </nav>
          <p className="eyebrow">Simulador gratuito</p>
          <h1>Simulador de rentabilidad de campañas</h1>
          <p className="calculator-page__summary">
            Conecta inversión, adquisición, conversión, margen y costes para
            estimar el beneficio de un escenario publicitario.
          </p>
        </header>

        <section
          className="simulator-section site-container"
          aria-label="Simulador de rentabilidad de campañas"
        >
          <CampaignProfitabilitySimulator />
        </section>

        <div className="calculator-content site-container">
          <section aria-labelledby="what-simulator-calculates">
            <p className="eyebrow">Alcance</p>
            <h2 id="what-simulator-calculates">Qué calcula este simulador</h2>
            <p>
              Estima clics, conversiones, ingresos y beneficio a partir de seis
              supuestos. También deriva ROAS, CPA, ROI y el ROAS necesario para
              alcanzar el punto de equilibrio. Los valores son estimaciones, no
              resultados garantizados ni observaciones históricas.
            </p>
          </section>

          <section aria-labelledby="simulator-model">
            <p className="eyebrow">Modelo causal</p>
            <h2 id="simulator-model">Cómo funciona el modelo</h2>
            <p className="causal-chain">
              <span>Inversión</span>
              <span aria-hidden="true">→</span>
              <span>Clics</span>
              <span aria-hidden="true">→</span>
              <span>Conversiones</span>
              <span aria-hidden="true">→</span>
              <span>Ingresos</span>
              <span aria-hidden="true">→</span>
              <span>Margen</span>
              <span aria-hidden="true">→</span>
              <span>Beneficio</span>
            </p>
            <p>
              El gasto y el CPC determinan los clics; la tasa de conversión
              determina conversiones esperadas; el ticket medio produce ingresos
              y el margen los convierte en beneficio bruto. Finalmente se restan
              inversión y costes adicionales.
            </p>
          </section>

          <section aria-labelledby="simulator-metrics">
            <p className="eyebrow">Interpretación</p>
            <h2 id="simulator-metrics">Qué significa cada métrica</h2>
            <dl className="definition-list">
              <div>
                <dt>Beneficio estimado</dt>
                <dd>Beneficio bruto menos inversión y costes adicionales.</dd>
              </div>
              <div>
                <dt>ROAS</dt>
                <dd>Ingresos estimados por euro de inversión publicitaria.</dd>
              </div>
              <div>
                <dt>CPA</dt>
                <dd>Inversión por conversión esperada, no por venta observada.</dd>
              </div>
              <div>
                <dt>ROI</dt>
                <dd>
                  Beneficio dividido entre costes totales, donde los costes
                  totales son inversión más costes adicionales.
                </dd>
              </div>
              <div>
                <dt>Break-even ROAS</dt>
                <dd>ROAS mínimo para cubrir los costes con el margen indicado.</dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="simulator-example">
            <p className="eyebrow">Ejemplo completo</p>
            <h2 id="simulator-example">Un escenario con 800,00 € de beneficio</h2>
            <p>
              Una inversión de 1.000 € con CPC de 0,50 €, conversión del 5 %,
              ticket medio de 50 €, margen bruto del 40 % y 200 € de costes
              adicionales estima 2.000 clics, 100 conversiones y 5.000 € de
              ingresos. El beneficio bruto es 2.000 € y los costes totales son
              1.200 €, por lo que el beneficio estimado es 800 €.
            </p>
            <div
              className="formula"
              role="math"
              aria-label="ROI es igual a beneficio dividido entre costes totales"
            >
              <span>ROI</span>
              <span aria-hidden="true">=</span>
              <span>Beneficio ÷ costes totales</span>
            </div>
            <p>
              En este ejemplo, 800 ÷ 1.200 = 66,67 %. Los 5.000 € de ingresos no
              son beneficio: con un margen del 40 % producen 2.000 € de beneficio
              bruto antes de restar costes.
            </p>
          </section>

          <section aria-labelledby="simulator-limitations">
            <p className="eyebrow">Supuestos</p>
            <h2 id="simulator-limitations">Limitaciones del simulador</h2>
            <ul className="content-list">
              <li>El CPC y la tasa de conversión deben ser estimaciones razonables.</li>
              <li>El ticket medio puede variar entre clientes, productos y periodos.</li>
              <li>El margen bruto debe introducirse con una definición consistente.</li>
              <li>Los costes adicionales deben evitar partidas duplicadas.</li>
              <li>No sustituye una cuenta de resultados completa.</li>
              <li>
                La atribución publicitaria puede cambiar según la plataforma y la
                metodología utilizadas.
              </li>
            </ul>
          </section>

          <section aria-labelledby="simulator-related-tools">
            <p className="eyebrow">Herramientas relacionadas</p>
            <h2 id="simulator-related-tools">Comprueba cada métrica por separado</h2>
            <p>
              Puedes revisar datos históricos con las calculadoras de{" "}
              <Link href="/es/roas-calculator">ROAS</Link>,{" "}
              <Link href="/es/cpa-calculator">CPA</Link>,{" "}
              <Link href="/es/cpc-calculator">CPC</Link> y{" "}
              <Link href="/es/conversion-rate-calculator">tasa de conversión</Link>.
            </p>
          </section>

          <section aria-labelledby="simulator-faq">
            <p className="eyebrow">Preguntas frecuentes</p>
            <h2 id="simulator-faq">Dudas habituales</h2>
            <dl className="faq-list">
              <div>
                <dt>¿Por qué aparecen conversiones con decimales?</dt>
                <dd>
                  Son un valor esperado para un escenario, no un conteo de eventos
                  ya observados.
                </dd>
              </div>
              <div>
                <dt>¿Por qué una métrica puede ser «No aplicable»?</dt>
                <dd>
                  ROAS, CPA y ROI necesitan un denominador mayor que cero. El
                  simulador lo explica sin inventar un cero ni mostrar infinito.
                </dd>
              </div>
              <div>
                <dt>¿Un resultado positivo garantiza rentabilidad real?</dt>
                <dd>
                  No. Depende de la calidad de los supuestos, del alcance de costes
                  y del criterio de atribución utilizado.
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
