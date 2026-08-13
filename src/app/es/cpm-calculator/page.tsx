import type { Metadata } from "next";
import Link from "next/link";

import { CpmCalculator } from "@/components/calculator/cpm-calculator";
import { socialImages } from "@/config/social-image";

export const metadata: Metadata = { title: "Calculadora CPM: coste por mil impresiones", description: "Calcula gratis el CPM de una campaña a partir de la inversión publicitaria y las impresiones.", openGraph: { description: "Calcula el coste medio de cada mil impresiones publicitarias.", images: socialImages, locale: "es_ES", siteName: "Metriquora", title: "Calculadora CPM", type: "website" } };
const structuredData = { "@context": "https://schema.org", "@type": "WebApplication", applicationCategory: "BusinessApplication", description: "Calculadora gratuita de coste por mil impresiones.", isAccessibleForFree: true, name: "Calculadora CPM de Metriquora", offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" }, operatingSystem: "Cualquier navegador web moderno" };

export default function CpmPage() {
  return <main className="calculator-page calculator-page--metric-focus"><article>
    <header className="calculator-page__header site-container"><nav className="breadcrumb" aria-label="Migas de pan"><ol><li><Link href="/es">Inicio</Link></li><li aria-current="page">Calculadora CPM</li></ol></nav><p className="eyebrow">Herramienta gratuita</p><h1>Calculadora CPM</h1><p className="calculator-page__summary">Obtén el coste medio de cada 1.000 impresiones de una campaña publicitaria.</p></header>
    <section className="calculator-section site-container" aria-label="Calculadora CPM"><CpmCalculator /></section>
    <div className="calculator-content site-container">
      <section aria-labelledby="what-cpm"><p className="eyebrow">Concepto</p><h2 id="what-cpm">¿Qué es el CPM?</h2><p>CPM significa <em>Cost per Mille</em>: coste por mil impresiones. Expresa el precio de mostrar anuncios mil veces, no el coste de obtener mil personas únicas.</p></section>
      <section aria-labelledby="formula-cpm"><p className="eyebrow">Fórmula</p><h2 id="formula-cpm">Cómo se calcula el CPM</h2><div className="formula" role="math" aria-label="CPM es igual a inversión publicitaria dividida entre impresiones y multiplicada por mil"><span>CPM</span><span aria-hidden="true">=</span><span>(Inversión ÷ impresiones) × 1.000</span></div><p>El factor 1.000 convierte el coste de una impresión en el coste de mil impresiones.</p></section>
      <section aria-labelledby="example-cpm"><p className="eyebrow">Ejemplo</p><h2 id="example-cpm">Un CPM de 5,00 €</h2><p>Con 500 € y 100.000 impresiones, (500 ÷ 100.000) × 1.000 = 5. Cada 1.000 impresiones cuestan 5,00 €.</p></section>
      <section aria-labelledby="interpret-cpm"><p className="eyebrow">Interpretación</p><h2 id="interpret-cpm">Del alcance a la respuesta</h2><p>El CPM describe coste de exposición, pero no indica cuántas impresiones provocaron clics. Para medir esa respuesta usa la <Link href="/es/ctr-calculator">calculadora CTR</Link>; para el coste de esos clics, la <Link href="/es/cpc-calculator">calculadora CPC</Link>.</p></section>
      <section aria-labelledby="faq-cpm"><p className="eyebrow">Preguntas frecuentes</p><h2 id="faq-cpm">Dudas habituales</h2><dl className="faq-list"><div><dt>¿Una impresión equivale a una persona?</dt><dd>No. Una persona puede recibir varias impresiones.</dd></div><div><dt>¿El CPM puede ser cero?</dt><dd>Sí, cuando existen impresiones medidas sin inversión publicitaria.</dd></div></dl></section>
    </div>
  </article><script dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} type="application/ld+json" /></main>;
}
