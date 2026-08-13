import type { Metadata } from "next";
import Link from "next/link";

import { CtrCalculator } from "@/components/calculator/ctr-calculator";
import { socialImages } from "@/config/social-image";

export const metadata: Metadata = { title: "Calculadora CTR: tasa de clics", description: "Calcula gratis el CTR con los clics y las impresiones de una campaña. Resultado porcentual e interpretación clara.", openGraph: { description: "Calcula qué porcentaje de impresiones generó un clic.", images: socialImages, locale: "es_ES", siteName: "Metriquora", title: "Calculadora CTR", type: "website" } };
const structuredData = { "@context": "https://schema.org", "@type": "WebApplication", applicationCategory: "BusinessApplication", description: "Calculadora gratuita de tasa de clics.", isAccessibleForFree: true, name: "Calculadora CTR de Metriquora", offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" }, operatingSystem: "Cualquier navegador web moderno" };

export default function CtrPage() {
  return <main className="calculator-page calculator-page--metric-focus"><article>
    <header className="calculator-page__header site-container"><nav className="breadcrumb" aria-label="Migas de pan"><ol><li><Link href="/es">Inicio</Link></li><li aria-current="page">Calculadora CTR</li></ol></nav><p className="eyebrow">Herramienta gratuita</p><h1>Calculadora CTR</h1><p className="calculator-page__summary">Calcula qué proporción de las impresiones de un anuncio terminó en un clic.</p></header>
    <section className="calculator-section site-container" aria-label="Calculadora CTR"><CtrCalculator /></section>
    <div className="calculator-content site-container">
      <section aria-labelledby="what-ctr"><p className="eyebrow">Concepto</p><h2 id="what-ctr">¿Qué es el CTR?</h2><p>CTR significa <em>Click-Through Rate</em> o tasa de clics. Mide la proporción de impresiones que generaron un clic, sin valorar todavía lo que ocurrió después.</p></section>
      <section aria-labelledby="formula-ctr"><p className="eyebrow">Fórmula</p><h2 id="formula-ctr">Cómo se calcula el CTR</h2><div className="formula" role="math" aria-label="CTR es igual a clics divididos entre impresiones"><span>CTR</span><span aria-hidden="true">=</span><span>Clics ÷ impresiones</span></div><p>El dominio devuelve una fracción: 0,025 se presenta como 2,50 %. Los clics no pueden superar las impresiones.</p></section>
      <section aria-labelledby="example-ctr"><p className="eyebrow">Ejemplo</p><h2 id="example-ctr">Un CTR de 2,50 %</h2><p>Con 2.500 clics y 100.000 impresiones, 2.500 ÷ 100.000 = 0,025. El 2,50 % de las impresiones generaron un clic.</p></section>
      <section aria-labelledby="interpret-ctr"><p className="eyebrow">Interpretación</p><h2 id="interpret-ctr">Respuesta, no coste</h2><p>El CTR ayuda a observar la respuesta al anuncio, pero no indica el precio de la exposición ni del clic. Consulta la <Link href="/es/cpm-calculator">calculadora CPM</Link> y la <Link href="/es/cpc-calculator">calculadora CPC</Link> para esas preguntas.</p></section>
      <section aria-labelledby="faq-ctr"><p className="eyebrow">Preguntas frecuentes</p><h2 id="faq-ctr">Dudas habituales</h2><dl className="faq-list"><div><dt>¿Puede el CTR ser 100 %?</dt><dd>Sí, en el límite donde cada impresión registrada genera un clic.</dd></div><div><dt>¿Puede superar el 100 %?</dt><dd>No con esta definición: Metriquora rechaza más clics que impresiones.</dd></div></dl></section>
    </div>
  </article><script dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} type="application/ld+json" /></main>;
}
