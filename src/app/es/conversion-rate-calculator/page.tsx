import type { Metadata } from "next";
import Link from "next/link";

import { ConversionRateCalculator } from "@/components/calculator/conversion-rate-calculator";
import { socialImages } from "@/config/social-image";

export const metadata: Metadata = { title: "Calculadora de tasa de conversión", description: "Calcula gratis qué porcentaje de los clics terminó en una conversión con una definición explícita para campañas.", openGraph: { description: "Calcula el porcentaje de clics que terminaron en una conversión.", images: socialImages, locale: "es_ES", siteName: "Metriquora", title: "Calculadora de tasa de conversión", type: "website" } };
const structuredData = { "@context": "https://schema.org", "@type": "WebApplication", applicationCategory: "BusinessApplication", description: "Calculadora gratuita de tasa de conversión sobre clics.", isAccessibleForFree: true, name: "Calculadora de tasa de conversión de Metriquora", offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" }, operatingSystem: "Cualquier navegador web moderno" };

export default function ConversionRatePage() {
  return <main className="calculator-page calculator-page--metric-focus"><article>
    <header className="calculator-page__header site-container"><nav className="breadcrumb" aria-label="Migas de pan"><ol><li><Link href="/es">Inicio</Link></li><li aria-current="page">Tasa de conversión</li></ol></nav><p className="eyebrow">Herramienta gratuita</p><h1>Calculadora de tasa de conversión</h1><p className="calculator-page__summary">Calcula qué porcentaje de los clics de una campaña terminó en una conversión.</p></header>
    <section className="calculator-section site-container" aria-label="Calculadora de tasa de conversión"><ConversionRateCalculator /></section>
    <div className="calculator-content site-container">
      <section aria-labelledby="what-rate"><p className="eyebrow">Concepto</p><h2 id="what-rate">¿Qué es la tasa de conversión?</h2><p>La tasa de conversión, o <em>Conversion Rate</em>, expresa qué proporción de una audiencia realizó la acción objetivo. Aquí la audiencia son los clics de una campaña publicitaria.</p></section>
      <section aria-labelledby="formula-rate"><p className="eyebrow">Fórmula</p><h2 id="formula-rate">Cómo se calcula</h2><div className="formula" role="math" aria-label="Tasa de conversión es igual a conversiones divididas entre clics"><span>Tasa de conversión</span><span aria-hidden="true">=</span><span>Conversiones ÷ clics</span></div><p>El dominio devuelve una fracción. Las conversiones no pueden superar los clics, evitando porcentajes imposibles.</p></section>
      <section aria-labelledby="example-rate"><p className="eyebrow">Ejemplo</p><h2 id="example-rate">Una tasa de conversión del 5,00 %</h2><p>Con 50 conversiones y 1.000 clics, 50 ÷ 1.000 = 0,05. El 5,00 % de los clics terminaron en una conversión.</p></section>
      <section aria-labelledby="denominator-rate"><p className="eyebrow">Definición explícita</p><h2 id="denominator-rate">Esta herramienta utiliza clics</h2><p>Otros análisis pueden usar sesiones o usuarios como denominador. Metriquora utiliza clics para mantener una definición coherente con campañas publicitarias. Para convertir ese rendimiento en coste consulta la <Link href="/es/cpa-calculator">calculadora CPA</Link>; para relacionarlo con ingresos, la <Link href="/es/roas-calculator">calculadora ROAS</Link>. Para combinar estas métricas con ticket y margen, prueba el <Link href="/es/campaign-profitability-simulator">simulador de rentabilidad</Link>.</p></section>
      <section aria-labelledby="faq-rate"><p className="eyebrow">Preguntas frecuentes</p><h2 id="faq-rate">Dudas habituales</h2><dl className="faq-list"><div><dt>¿Puede la tasa ser 0 %?</dt><dd>Sí, cuando hay clics pero ninguna conversión.</dd></div><div><dt>¿Una conversión siempre es una compra?</dt><dd>No. Puede ser cualquier acción objetivo definida y medida para la campaña.</dd></div></dl></section>
    </div>
  </article><script dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} type="application/ld+json" /></main>;
}
