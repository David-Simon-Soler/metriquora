# Metriquora — Baseline SEO de lanzamiento

Fecha del baseline documental: 2026-08-17.

## Identidad y alcance

| Campo | Baseline confirmado |
| --- | --- |
| Dominio | `https://metriquora.com` |
| Mercado e idioma inicial | España; español (`/es`) |
| URLs SEO | 8 |
| Homepage | 1 (`/es`) |
| Calculadoras simples | 6: ROAS, CPA, CPC, CPM, CTR y tasa de conversión |
| Simuladores | 1: rentabilidad de campañas |
| Páginas legales | 3 públicas con `noindex, follow`, fuera del sitemap |
| Search Console | Propiedad de dominio verificada mediante DNS TXT |
| Sitemap | Enviado en Search Console; contiene 8 URLs |
| Analytics / AdSense | No implementados |

El TXT de verificación debe permanecer en DNS. Su token no se guarda en este documento ni en ningún archivo del repositorio.

## Baseline técnico

- HTTPS operativo;
- dominio apex canónico;
- `www` redirige al apex;
- `/` redirige a `/es`;
- política sin barra final;
- las ocho URLs responden `200`, son rastreables y se autocanonizan;
- `sitemap.xml` público y `robots.txt` correcto;
- metadata única, Open Graph y Twitter/X;
- `Organization` y `WebSite`; `WebApplication` y `BreadcrumbList` en herramientas;
- breadcrumbs visibles e internal linking sin huérfanas;
- herramienta antes del contenido explicativo;
- responsive revisado de 320 a 1440 px;
- sin `localhost`, trackers, CMP ni scripts de terceros.

La evidencia detallada está en `SEO_PRODUCTION_AUDIT.md`.

## Baseline de Search Console

Hechos confirmados:

- propiedad de dominio operativa;
- verificación DNS TXT completada;
- sitemap enviado;
- ocho URLs inspeccionadas;
- solicitudes de indexación realizadas cuando correspondía.

Una inspección o solicitud no acredita indexación. Hasta disponer de evidencia por URL, se usa esta taxonomía:

| Estado | Significado operativo | Baseline |
| --- | --- | --- |
| `discovered` | Google conoce la URL, pero no se confirma rastreo o indexación | Sin datos suficientes todavía. |
| `crawled` | Google ha rastreado la URL, sin afirmar que esté indexada | Sin datos suficientes todavía. |
| `indexed` | Search Console confirma que la URL está en el índice | Sin datos suficientes todavía. |
| `not indexed` | Search Console confirma una exclusión o causa concreta | Sin datos suficientes todavía. |
| `unknown/pending` | No existe evidencia suficiente para uno de los estados anteriores | 8 URLs al cerrar este baseline. |

## Métricas disponibles ahora

Solo están disponibles hechos operativos y técnicos: propiedad verificada, sitemap enviado, URLs inspeccionadas, indexabilidad técnica y ausencia de P0/P1 en la auditoría de producción.

| Métrica | Estado de lanzamiento |
| --- | --- |
| Impresiones | Sin datos suficientes todavía. |
| Clics | Sin datos suficientes todavía. |
| CTR | Sin datos suficientes todavía. |
| Posición media | Sin datos suficientes todavía. |
| Queries | Sin datos suficientes todavía. |
| Rendimiento por página | Sin datos suficientes todavía. |
| Dispositivo y país | Sin datos suficientes todavía. |
| Core Web Vitals de campo | Sin datos suficientes todavía. |

No se introducen estimaciones, ceros ficticios ni objetivos numéricos. «Sin datos» no significa rendimiento cero, y «sin muestra CWV» no significa que la página pase o falle.

## Puerta de salida del baseline

No optimizar titles, descriptions, contenido o catálogo durante el periodo inicial por intuición. El primer análisis de crecimiento se realiza con el marco de `SEO_GROWTH_FRAMEWORK.md` cuando haya historia suficiente, usando checkpoints aproximados de 7, 14 y 28 días desde la operación real de envío/solicitud.
