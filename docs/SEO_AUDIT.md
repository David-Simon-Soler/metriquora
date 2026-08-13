# Metriquora — Auditoría SEO de Phase 9

Fecha de revisión: 2026-08-13.

## Resumen

Las ocho URLs públicas en español tienen una intención propia, un único `h1`, contenido útil renderizado en servidor y enlaces HTML rastreables. Las siete herramientas sitúan la interfaz antes del contenido de apoyo e incluyen definición, fórmula o modelo, ejemplo, interpretación o limitaciones, preguntas frecuentes visibles y relaciones contextuales. No existen rutas placeholder, variaciones masivas, `noindex`, canonicals ficticios, `FAQPage`, ratings ni marcado `Product`.

El dominio `metriquora.com` está adquirido, pero todavía no está activado ni validado como origen de producción. `metadataBase` dispone de soporte condicional mediante `SITE_URL`, pero permanece inactiva; se difieren canonical absolutos, sitemap, URLs Open Graph y `BreadcrumbList`. Esta ausencia es deliberada y debe resolverse como un único bloque en Phase 11 al validar protocolo y host canónicos.

## Auditoría por URL

| URL | Intención principal | Title final | H1 | Meta description | Indexabilidad | Datos estructurados | Enlaces internos principales | Gaps / decisión | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/es` | Descubrir y elegir una herramienta de marketing | `Calculadoras de marketing gratuitas \| Metriquora` | `Entiende los números detrás de tus campañas.` | Calcula, analiza y entiende el rendimiento de tus campañas con siete herramientas gratuitas, fórmulas transparentes y resultados claros. | Indexable; HTML estático; enlazada desde navegación y destino del redirect `/` | Ninguno; no se inventan `WebSite` u `Organization` sin identidad definitiva | Enlaces HTML a las siete herramientas, agrupadas por rentabilidad, coste/tráfico y conversión | Añadidos propuesta explícita, herramienta destacada y definición breve del producto | Lista |
| `/es/roas-calculator` | Calcular y entender ROAS | `Calculadora ROAS: retorno de la inversión publicitaria \| Metriquora` | `Calculadora ROAS` | Calcula gratis el ROAS de una campaña con la inversión publicitaria y los ingresos atribuibles. Fórmula transparente y resultado fácil de interpretar. | Indexable; estática; sin `noindex` | `WebApplication`, oferta gratuita real | Inicio, CPA, simulador | Contenido completo; no necesita expansión artificial | Lista |
| `/es/cpa-calculator` | Calcular coste por conversión | `Calculadora CPA: coste por conversión \| Metriquora` | `Calculadora CPA` | Calcula gratis el CPA de una campaña con la inversión publicitaria y el número de conversiones. Fórmula clara y resultado en euros. | Indexable; estática; sin `noindex` | `WebApplication`, oferta gratuita real | Inicio, tasa de conversión, ROAS, simulador | Contenido completo y diferencia CPA/CAC explícita | Lista |
| `/es/cpc-calculator` | Calcular coste por clic | `Calculadora CPC: coste por clic \| Metriquora` | `Calculadora CPC` | Calcula gratis el coste por clic de una campaña con la inversión publicitaria y los clics obtenidos. | Indexable; estática; sin `noindex` | `WebApplication`, oferta gratuita real | Inicio, CPA, CPM, simulador | Se añadió el enlace contextual a CPM para completar el recorrido de coste | Lista |
| `/es/cpm-calculator` | Calcular coste por mil impresiones | `Calculadora CPM: coste por mil impresiones \| Metriquora` | `Calculadora CPM` | Calcula gratis el CPM de una campaña a partir de la inversión publicitaria y las impresiones. | Indexable; estática; sin `noindex` | `WebApplication`, oferta gratuita real | Inicio, CTR, CPC | Contenido conciso pero suficiente para la fórmula simple | Lista |
| `/es/ctr-calculator` | Calcular tasa de clics | `Calculadora CTR: tasa de clics \| Metriquora` | `Calculadora CTR` | Calcula gratis el CTR con los clics y las impresiones de una campaña. Resultado porcentual e interpretación clara. | Indexable; estática; sin `noindex` | `WebApplication`, oferta gratuita real | Inicio, CPM, CPC | Límites de 0–100 % explicados; sin gap material | Lista |
| `/es/conversion-rate-calculator` | Calcular conversión sobre clics | `Calculadora de tasa de conversión \| Metriquora` | `Calculadora de tasa de conversión` | Calcula gratis qué porcentaje de los clics terminó en una conversión con una definición explícita para campañas. | Indexable; estática; sin `noindex` | `WebApplication`, oferta gratuita real | Inicio, CPA, ROAS, simulador | El denominador clics se diferencia expresamente de sesiones o usuarios | Lista |
| `/es/campaign-profitability-simulator` | Simular rentabilidad de campaña | `Simulador de rentabilidad de campañas \| Metriquora` | `Simulador de rentabilidad de campañas` | Estima clics, conversiones, ingresos, beneficio, ROAS, CPA y ROI a partir de inversión, CPC, conversión, ticket, margen y costes. | Indexable; estática; sin `noindex` | `WebApplication`, oferta gratuita real | Inicio, ROAS, CPA, CPC, tasa de conversión | Modelo, supuestos, ejemplo, límites y métricas no aplicables documentados | Lista |

## Revisión editorial común

- Un solo `h1` por URL y jerarquía posterior basada en `h2`; la homepage usa `h3` y `h4` solo dentro de grupos y tarjetas subordinados.
- Títulos y descripciones son únicos, naturales y acordes con la intención; no se repite una plantilla de keywords.
- La calculadora o simulador aparece antes de la explicación extensa.
- Definiciones, unidades y ejemplos concuerdan con el dominio probado. Los cálculos históricos usan conteos enteros; el simulador usa valores esperados continuos, como exige ADR 006.
- Las FAQs son visibles y específicas, pero no reciben `FAQPage` porque no se necesita para describir la utilidad y no se promete un rich result.
- No se establece un mínimo de palabras. CPM, CTR, CPC y conversión son más breves porque su alcance matemático es menor.

## Grafo interno final

- ROAS ↔ simulador.
- CPA ↔ tasa de conversión y simulador.
- CPC ↔ CPA, CPM y simulador.
- CPM ↔ CTR y CPC.
- CTR ↔ CPM y CPC.
- Tasa de conversión ↔ CPA, ROAS y simulador.
- Simulador ↔ ROAS, CPA, CPC y tasa de conversión.

Todos son enlaces `<a>` generados por `next/link`; no dependen de eventos JavaScript. Cada herramienta conserva además la miga visible hacia `/es`.

## Decisiones diferidas hasta conocer el dominio

Cuando exista un host real se deben definir, en este orden:

1. protocolo HTTPS y host canónico (`www` o apex);
2. política de barra final y redirects permanentes desde variantes;
3. configurar `SITE_URL`, activando `metadataBase` con el origen definitivo;
4. canonical absoluto para `/es` y las siete rutas de herramientas;
5. `openGraph.url` y un activo de imagen real, si se produce;
6. `sitemap.ts` con esas ocho URLs canónicas y su URL absoluta en `robots.txt`;
7. `BreadcrumbList` con URLs absolutas que coincidan exactamente con las migas visibles;
8. propiedad de Search Console correspondiente al dominio.

No se añade `hreflang` mientras solo exista español. La raíz `/` sigue redirigiendo a `/es`, por lo que no representa una segunda página indexable.

## Riesgos y seguimiento

- El riesgo principal no es el volumen de contenido, sino publicar futuras calculadoras demasiado próximas sin una tarea distinta.
- La interactividad añade JavaScript cliente, pero el título, contenido, enlaces, fórmula y estado inicial se prerenderizan. Deben vigilarse LCP e INP con datos reales tras desplegar.
- La fuente es local y no hay imágenes ni scripts de terceros en la ruta crítica. El resultado dinámico debe conservar espacio estable para evitar CLS.
- Antes de crear una nueva URL se revisarán intención, fórmula, diferenciación y enlaces; después se medirá consulta, landing, interacción y solapamiento en Search Console.
