# Metriquora — Auditoría SEO de producción

Fecha de auditoría: 2026-08-17. Origen auditado: `https://metriquora.com`.

## Conclusión ejecutiva

Las ocho URLs SEO están técnicamente preparadas para que Google las rastree e indexe. Todas responden `200`, se autocanonizan sobre HTTPS y el dominio apex, carecen de `noindex`, ofrecen metadata social completa, un único `h1` y contenido HTML prerenderizado. Las siete herramientas muestran la interfaz antes del contenido largo. No se detectan páginas huérfanas, enlaces internos rotos, referencias a `localhost`, scripts de terceros ni duplicados accesibles con estado `200`.

No se cambia copy ni código porque no existe un hallazgo P0 o P1 que lo justifique. Después de esta auditoría se verificó la propiedad de dominio en Search Console mediante DNS TXT, se envió el sitemap, se inspeccionaron las ocho URLs y se solicitó indexación cuando correspondía. El TXT debe permanecer en DNS y su valor no se almacena en el repositorio.

## Alcance y método

- respuestas y redirects consultados directamente contra producción;
- HTML público inspeccionado para metadata, headings, enlaces y JSON-LD;
- revisión visual y de reflow en navegador a 320, 375, 768, 1024 y 1440 px;
- consola revisada en Home, ROAS, simulador y una muestra de las demás herramientas;
- transferencias JS/CSS medidas mediante descargas comprimidas de los assets referenciados;
- PageSpeed Insights intentado el 2026-08-17, pero la API pública respondió `429`; no se inventan LCP, CLS ni datos de campo.

La auditoría confirma indexabilidad técnica. No confirma que Google ya haya indexado las URLs: ese estado debe comprobarse después de verificar la propiedad con URL Inspection y Page indexing.

## Consistencia con la documentación existente

`SEO.md`, `PRODUCTION_READINESS.md` y `ROADMAP.md` coinciden con producción: apex canónico, ocho URLs, legales fuera del sitemap y ausencia de medición. `SEO_AUDIT.md` conserva como registro histórico de Phase 9 que el dominio todavía no estaba activo y que canonical/sitemap quedaban diferidos; esa afirmación ya no describe el estado actual, pero no es una decisión rival. Quedó resuelta en Phase 11 y no se reescribe el documento histórico.

## Prioridades

| Prioridad | Hallazgos | Decisión |
| --- | ---: | --- |
| P0 — bloquea indexación | 0 | Ninguna acción de código. |
| P1 — impacto SEO importante | 0 | Ninguna acción de código. |
| P2 — mejora | 1 brecha de evidencia | Obtener estados de indexación, rendimiento y CWV de campo cuando exista muestra suficiente. No bloquea el rastreo actual. |
| P3 — cosmético | 0 | No se modifica copy correcto por longitud o volumen artificial. |

## Auditoría de las ocho URLs

En la columna «Indexable», `sí` significa `200`, sin meta ni cabecera `noindex`, rastreo permitido y canonical propio. `Org./Site` resume `Organization` + `WebSite`; `App/BC` resume `WebApplication` + `BreadcrumbList`.

| URL | Intención | Status | Indexable | Canonical | Title | H1 | Schema | Contenido | Enlaces | Mobile | Problemas | Prioridad |
| --- | --- | ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/es` | Herramientas de marketing | 200 | Sí | `https://metriquora.com/es` | `Calculadoras de marketing gratuitas \| Metriquora` | `Entiende los números detrás de tus campañas.` | Org./Site | Propuesta, simulador destacado, catálogo y relación de métricas | A las 7 herramientas; legales en footer | Pasa 320–1440 | Ninguno | — |
| `/es/roas-calculator` | Calcular ROAS | 200 | Sí | `https://metriquora.com/es/roas-calculator` | `Calculadora ROAS: retorno de la inversión publicitaria \| Metriquora` | `Calculadora ROAS` | Org./Site + App/BC | Herramienta, definición, fórmula, ejemplo, diferencia con ROI y FAQ | CPA y simulador | Pasa 320–1440 | Ninguno | — |
| `/es/cpa-calculator` | Calcular CPA | 200 | Sí | `https://metriquora.com/es/cpa-calculator` | `Calculadora CPA: coste por conversión \| Metriquora` | `Calculadora CPA` | Org./Site + App/BC | Herramienta, definición, fórmula, ejemplo, interpretación y FAQ | Conversión, ROAS y simulador | Pasa muestra 320 | Ninguno | — |
| `/es/cpc-calculator` | Calcular CPC | 200 | Sí | `https://metriquora.com/es/cpc-calculator` | `Calculadora CPC: coste por clic \| Metriquora` | `Calculadora CPC` | Org./Site + App/BC | Herramienta, definición, fórmula, ejemplo, diferencia con CPA y FAQ | CPA, CPM y simulador | Pasa muestra 375 | Ninguno | — |
| `/es/cpm-calculator` | Calcular CPM | 200 | Sí | `https://metriquora.com/es/cpm-calculator` | `Calculadora CPM: coste por mil impresiones \| Metriquora` | `Calculadora CPM` | Org./Site + App/BC | Herramienta, definición, fórmula, ejemplo, relación con respuesta y FAQ | CTR y CPC | Pasa muestra 768 | Ninguno | — |
| `/es/ctr-calculator` | Calcular CTR | 200 | Sí | `https://metriquora.com/es/ctr-calculator` | `Calculadora CTR: tasa de clics \| Metriquora` | `Calculadora CTR` | Org./Site + App/BC | Herramienta, definición, fórmula, ejemplo, límites y FAQ | CPM y CPC | Pasa muestra 1024 | Ninguno | — |
| `/es/conversion-rate-calculator` | Calcular tasa de conversión | 200 | Sí | `https://metriquora.com/es/conversion-rate-calculator` | `Calculadora de tasa de conversión \| Metriquora` | `Calculadora de tasa de conversión` | Org./Site + App/BC | Herramienta, definición del denominador, fórmula, ejemplo y FAQ | CPA, ROAS y simulador | Pasa muestra 1440 | Ninguno | — |
| `/es/campaign-profitability-simulator` | Simular rentabilidad de campañas | 200 | Sí | `https://metriquora.com/es/campaign-profitability-simulator` | `Simulador de rentabilidad de campañas \| Metriquora` | `Simulador de rentabilidad de campañas` | Org./Site + App/BC | Simulador, modelo, métricas, ejemplo, límites, relacionadas y FAQ | ROAS, CPA, CPC y conversión | Pasa 320–1440 | Ninguno | — |

## Sitemap y robots

`https://metriquora.com/sitemap.xml` responde `200` y contiene exactamente, una vez cada una, las ocho URLs de la tabla. No incluye `/`, legales, 404, `robots.txt`, redirects ni parámetros.

`https://metriquora.com/robots.txt` responde `200` y publica:

```text
User-Agent: *
Allow: /

Sitemap: https://metriquora.com/sitemap.xml
```

La política es coherente con el `noindex, follow` deliberado de las páginas legales: se permite rastrearlas para que el robot pueda leer su directiva, pero no se incorporan al sitemap.

## On-page e intención

- Los ocho títulos, descripciones y `h1` son únicos y describen su intención sin repetición mecánica.
- Las descripciones tienen entre 93 y 150 caracteres; no se rellenan para alcanzar una longitud artificial.
- Cada herramienta tiene un único `h1`, `h2` descriptivos y breadcrumb visible. La Home usa `h2` y `h3` subordinados correctamente.
- Las seis calculadoras incluyen fórmula y ejemplo explícitos. El simulador explica su cadena causal y muestra la fórmula de ROI dentro del ejemplo completo.
- Las siete herramientas incluyen FAQ visible, pero correctamente no declaran `FAQPage`.
- Los contenidos visibles van de unas 242 a 582 palabras según la complejidad. No se observa thin content funcional, duplicación de plantillas sin valor ni keyword stuffing.
- En las siete rutas de herramienta, el formulario/simulador aparece en DOM y visualmente antes del bloque explicativo largo.

## Enlazado interno

La Home enlaza mediante HTML a las siete herramientas. Todas las herramientas tienen breadcrumb hacia `/es`, navegación común, enlaces legales y al menos dos relaciones contextuales. El grafo observado reproduce la decisión de `SEO.md`:

- ROAS → CPA y simulador;
- CPA → conversión, ROAS y simulador;
- CPC → CPA, CPM y simulador;
- CPM → CTR y CPC;
- CTR → CPM y CPC;
- conversión → CPA, ROAS y simulador;
- simulador → ROAS, CPA, CPC y conversión.

No hay páginas SEO huérfanas. Los anchors de contenido son descriptivos (`calculadora CPA`, `coste por mil impresiones`, `simulador de rentabilidad`, etc.); los anchors abreviados del simulador (`ROAS`, `CPA`, `CPC`) son inequívocos en su contexto. Se comprobaron los destinos únicos y los tres enlaces legales: todos responden `200`. El fragmento `/es#calculators` existe. No hay volumen excesivo ni bloques masivos repetidos.

## Datos estructurados

- Las ocho páginas contienen JSON-LD válido y parseable con `Organization` y `WebSite` sobre el apex.
- Cada herramienta añade `WebApplication` y `BreadcrumbList`; sus URLs coinciden con canonical y breadcrumb visible.
- No existen `FAQPage`, `Product`, ratings, reviews ni `AggregateRating`.
- El marcado describe contenido visible y no promete resultados enriquecidos. `WebApplication` puede ayudar a comprender la entidad, pero no debe darse por hecho que generará un informe o rich result específico en Search Console.

## Mobile y consola

| Página | 320 | 375 | 768 | 1024 | 1440 |
| --- | --- | --- | --- | --- | --- |
| Home | Pasa | Pasa | Pasa | Pasa | Pasa |
| ROAS | Pasa | Pasa | Pasa | Pasa | Pasa |
| Simulador | Pasa | Pasa | Pasa | Pasa | Pasa |
| CPA / CPC / CPM / CTR / conversión | CPA pasa | CPC pasa | CPM pasa | CTR pasa | Conversión pasa |

En todas las muestras: un `h1`, sin overflow horizontal del documento, sin texto recortado, footer legal presente y herramienta antes del contenido largo. La inspección visual de Home, ROAS y simulador a 320 y 1440 px no mostró solapes ni controles fuera de pantalla. No se registraron errores ni warnings de consola.

## Rendimiento

Baseline de transferencia de producción, con caché no asumida y descarga comprimida de los assets únicos referenciados por el HTML inicial:

| Ruta representativa | JS requests | JS transferido | CSS requests | CSS transferido | Terceros |
| --- | ---: | ---: | ---: | ---: | --- |
| `/es` | 8 | 181.603 B | 1 | 8.265 B | 0 |
| ROAS | 9 | 184.643 B | 1 | 8.265 B | 0 |
| Simulador | 9 | 186.727 B | 1 | 8.265 B | 0 |

Las cifras son transferencia puntual de assets, no JavaScript ejecutado ni experiencia p75. No hay fuentes web, analytics, publicidad, CMP o scripts externos.

LCP y CLS de laboratorio quedan **sin valor publicable**: el navegador de auditoría no expuso Performance Timeline y PageSpeed Insights respondió `429`. Tampoco existe evidencia de campo de Chrome UX Report/Search Console confirmada. Por tanto, no se afirma que Core Web Vitals pase o falle en p75. Tras verificar Search Console se debe consultar el informe de Core Web Vitals; mientras no haya muestra suficiente, una ejecución manual y reproducible de Lighthouse/PageSpeed servirá solo como laboratorio.

## Variantes y duplicados

| Solicitud | Resultado |
| --- | --- |
| `http://metriquora.com/es` | `308` → `https://metriquora.com/es` |
| `https://www.metriquora.com/es` | `308` → `https://metriquora.com/es` |
| `https://metriquora.com/` | `308` → `https://metriquora.com/es` |
| `/es/roas-calculator/` | `308` → versión sin barra final |

Los ocho canonicals usan HTTPS, apex y política sin barra final. No se encontró `localhost` en HTML, metadata, Open Graph, Twitter ni JSON-LD.

## Cierre posterior y siguiente acción

Search Console está operativo: propiedad de dominio verificada por DNS TXT, sitemap enviado y ocho URLs inspeccionadas. Las solicitudes de indexación se realizaron cuando correspondía. Estas acciones no demuestran por sí mismas que una URL esté indexada; los estados `discovered`, `crawled`, `indexed`, `not indexed` o `unknown/pending` deben registrarse únicamente desde evidencia posterior de Search Console.

La única brecha vigente es de evidencia, P2: recoger Page indexing, Performance y Core Web Vitals cuando exista muestra suficiente. Hasta entonces, mantener sin cambios canonical, sitemap, robots, copy, schema y enlazado. El baseline y el marco de decisión están en `SEO_GROWTH_BASELINE.md` y `SEO_GROWTH_FRAMEWORK.md`.
