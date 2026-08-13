import type { Metadata } from "next";
import Link from "next/link";

import { CpcCalculator } from "@/components/calculator/cpc-calculator";
import { socialImages } from "@/config/social-image";

export const metadata: Metadata = {
  title: "Calculadora CPC: coste por clic",
  description: "Calcula gratis el coste por clic de una campaña con la inversión publicitaria y los clics obtenidos.",
  openGraph: { description: "Calcula cuánto cuesta de media cada clic de tu campaña.", images: socialImages, locale: "es_ES", siteName: "Metriquora", title: "Calculadora CPC", type: "website" },
};

const structuredData = { "@context": "https://schema.org", "@type": "WebApplication", applicationCategory: "BusinessApplication", description: "Calculadora gratuita de coste por clic.", isAccessibleForFree: true, name: "Calculadora CPC de Metriquora", offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" }, operatingSystem: "Cualquier navegador web moderno" };

export default function CpcPage() {
  return <main className="calculator-page calculator-page--metric-focus"><article>
    <header className="calculator-page__header site-container"><nav className="breadcrumb" aria-label="Migas de pan"><ol><li><Link href="/es">Inicio</Link></li><li aria-current="page">Calculadora CPC</li></ol></nav><p className="eyebrow">Herramienta gratuita</p><h1>Calculadora CPC</h1><p className="calculator-page__summary">Calcula cuánto cuesta de media cada clic conseguido con tu inversión publicitaria.</p></header>
    <section className="calculator-section site-container" aria-label="Calculadora CPC"><CpcCalculator /></section>
    <div className="calculator-content site-container">
      <section aria-labelledby="what-cpc"><p className="eyebrow">Concepto</p><h2 id="what-cpc">¿Qué es el CPC?</h2><p>CPC significa <em>Cost per Click</em> o coste por clic. Relaciona el gasto publicitario con las visitas o interacciones de clic que ha generado una campaña.</p></section>
      <section aria-labelledby="formula-cpc"><p className="eyebrow">Fórmula</p><h2 id="formula-cpc">Cómo se calcula el CPC</h2><div className="formula" role="math" aria-label="CPC es igual a inversión publicitaria dividida entre clics"><span>CPC</span><span aria-hidden="true">=</span><span>Inversión publicitaria ÷ clics</span></div><p>Los clics son eventos enteros y deben ser mayores que cero. El importe se redondea solo al presentarlo.</p></section>
      <section aria-labelledby="example-cpc"><p className="eyebrow">Ejemplo</p><h2 id="example-cpc">Un CPC de 0,50 €</h2><p>Con 500 € de inversión y 1.000 clics, 500 ÷ 1.000 = 0,5. Cada clic cuesta 0,50 € de media.</p></section>
      <section aria-labelledby="interpret-cpc"><p className="eyebrow">Interpretación</p><h2 id="interpret-cpc">CPC no es CPA</h2><p>El CPC termina en el clic; el CPA mide una acción posterior. Para analizar ese coste utiliza la <Link href="/es/cpa-calculator">calculadora CPA</Link>. Si partes de impresiones, compara también el <Link href="/es/cpm-calculator">coste por mil impresiones</Link>. Un CPC bajo tampoco garantiza tráfico relevante ni conversiones. Para conectarlo con conversión, ticket y margen, prueba el <Link href="/es/campaign-profitability-simulator">simulador de rentabilidad</Link>.</p></section>
      <section aria-labelledby="faq-cpc"><p className="eyebrow">Preguntas frecuentes</p><h2 id="faq-cpc">Dudas habituales</h2><dl className="faq-list"><div><dt>¿Puede el CPC ser 0,00 €?</dt><dd>Sí, si se registran clics sin inversión publicitaria.</dd></div><div><dt>¿Se cuentan clics o personas?</dt><dd>Se cuentan eventos de clic; una misma persona podría generar más de uno según la medición de la plataforma.</dd></div></dl></section>
    </div>
  </article><script dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} type="application/ld+json" /></main>;
}
