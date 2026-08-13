# Metriquora — Estrategia SEO

## Principio rector

El crecimiento orgánico debe ser consecuencia de resolver una intención real. Cada URL indexable necesita una herramienta funcional o contenido original con utilidad propia. La calculadora se presenta pronto; la explicación la apoya y no la oculta.

## Arquitectura de información

Arquitectura pública implementada:

```text
/                                      # redirect a /es
/es
/es/roas-calculator
/es/cpa-calculator
/es/cpc-calculator
/es/cpm-calculator
/es/ctr-calculator
/es/conversion-rate-calculator
/es/campaign-profitability-simulator
```

No se publican rutas de herramientas hasta que estén completas. `/es` funciona como índice útil del catálogo; no existen categorías o landings vacías. Las futuras páginas editoriales o legales solo se crearán cuando tengan contenido y datos reales.

### Decisiones de URL

- **Idioma inicial:** español para España.
- **Prefijo de locale:** `/es/...` desde la primera ruta pública; no se publican otros locales todavía.
- **Primera herramienta publicada:** `/es/roas-calculator`.

Las URLs usarán minúsculas, guiones, nombres estables y sin parámetros para contenido canónico. Cambiar un slug publicado requiere redirect permanente y actualización de enlaces, sitemap y canonical.

## Estrategia de keywords por intención

La investigación de keywords se realizará antes de priorizar el catálogo. No se asumirán volúmenes ni dificultad sin datos actuales.

| Intención | Ejemplo de patrón | Página adecuada | Respuesta necesaria |
| --- | --- | --- | --- |
| Calcular | “calculadora roas” | Calculadora | Inputs, resultado inmediato, fórmula |
| Aprender | “qué es roas” | Misma calculadora o guía si aporta profundidad | Definición, ejemplo, interpretación |
| Fórmula | “fórmula cpa” | Calculadora | Fórmula visible, unidades y límites |
| Resolver objetivo | “roas mínimo rentable” | Break-even ROAS | Cálculo orientado a decisión |
| Comparar | “roas vs roi” | Guía comparativa original | Diferencias, casos y enlaces a ambas herramientas |
| Simular | “rentabilidad campaña publicidad” | Simulador | Modelo de variables y escenarios |

Una sola página puede satisfacer intenciones muy próximas cuando el usuario busca la misma entidad. Separarlas en varias páginas casi idénticas crea canibalización y thin content. Solo se separan cuando la tarea, inputs o resultado son realmente distintos.

### Proceso de priorización

1. recopilar lenguaje real de usuarios, Search Console cuando exista y fuentes de keywords;
2. agrupar por intención, no solo por coincidencia de términos;
3. revisar manualmente la SERP y el formato esperado;
4. valorar utilidad, encaje de producto, dificultad y capacidad de ofrecer algo mejor;
5. asignar una URL primaria por cluster;
6. medir impresiones, clics, interacción con herramienta y enlaces internos;
7. consolidar páginas que compitan o no aporten valor singular.

## Plantilla de una página de calculadora

El orden orientativo es:

1. `h1`, promesa breve y calculadora utilizable;
2. explicación del resultado y supuestos;
3. fórmula con variables y unidades;
4. ejemplo resuelto;
5. cómo interpretar y cuándo no usar la métrica;
6. preguntas frecuentes realmente útiles;
7. herramientas relacionadas;
8. metodología, revisión o referencias cuando proceda.

No se establece un mínimo artificial de palabras. La profundidad se adapta a la complejidad y a las preguntas del usuario.

## Internal linking

Los enlaces internos seguirán relaciones conceptuales y recorridos de decisión:

- desde `/es` hacia las siete herramientas;
- desde una calculadora hacia métricas necesarias, alternativas y siguiente paso;
- ROAS ↔ simulador;
- CPA ↔ tasa de conversión y simulador;
- CPC ↔ CPA, CPM y simulador;
- CPM ↔ CTR y CPC;
- CTR ↔ CPM y CPC;
- tasa de conversión ↔ CPA, ROAS y simulador;
- simulador ↔ ROAS, CPA, CPC y tasa de conversión;
- guías hacia la herramienta que permite actuar, y herramientas hacia la explicación profunda relevante.

Anchors descriptivos, breadcrumbs visibles y navegación consistente ayudarán a personas y buscadores. No se crearán bloques masivos de enlaces repetidos ni enlaces forzados sin relación.

## Metadata

Cada página indexable tendrá:

- `title` único, descriptivo y acorde a la intención;
- meta description útil y honesta, sin repetir keywords mecánicamente;
- canonical absoluto cuando exista un host definitivo;
- Open Graph con título y descripción; la imagen social aprobada se publica como asset, pero su URL absoluta solo se emite cuando exista una `SITE_URL` válida;
- metadatos de redes adicionales solo si se mantienen correctamente;
- idioma, viewport y datos básicos gestionados desde el layout;
- iconos y nombre de sitio consistentes.

La metadata será generada en servidor a partir de datos controlados. Los títulos evitarán promesas como «exacto» cuando el resultado dependa de supuestos.

## Datos estructurados

Solo se añadirá marcado que describa contenido visible y cumpla las políticas vigentes del buscador. Candidatos:

- `WebSite` y `Organization` en el sitio, cuando existan identidad y datos definitivos;
- `BreadcrumbList` en rutas jerárquicas;
- `WebApplication` o `SoftwareApplication` para una herramienta si sus propiedades encajan;
- `FAQPage` únicamente si existe una FAQ visible y si sigue siendo apropiado según las políticas actuales.

JSON-LD se generará desde datos fiables y se validará. El marcado no garantiza resultados enriquecidos. Se evitarán ratings, precios, autores o FAQs inventados.

### Decisión para las herramientas públicas

Las seis rutas de calculadora y el simulador publican cada una `WebApplication` porque ofrecen una aplicación web gratuita y funcional. Cada JSON-LD se escribe junto a su página y describe únicamente la herramienta visible: nombre, categoría, compatibilidad, gratuidad y una oferta de 0 EUR. No se usa una factory universal: siete objetos explícitos permiten mantener descripciones específicas sin introducir una abstracción prematura. No se añade `FAQPage`, ratings, reviews ni `Product`. Tampoco se añade `BreadcrumbList` hasta disponer de URL absoluta y dominio definitivo; cuando se añada deberá reflejar exactamente las migas visibles.

## Sitemap

El sitemap incluirá solo URLs canónicas, indexables y con estado correcto. Se generará desde el catálogo aprobado y las páginas editoriales publicadas. No incluirá:

- páginas incompletas o `noindex`;
- parámetros, escenarios o resultados personalizados;
- redirects, errores o duplicados;
- traducciones sin publicar.

`lastmod` representará cambios sustanciales reales, no la fecha de cada build. Si el sitio crece, se dividirá por tipo o idioma solo cuando sea necesario.

**Decisión vigente:** no se crea todavía `sitemap.ts`. Aunque `metriquora.com` está adquirido, Phase 11 debe activar y validar protocolo, host canónico y despliegue antes de publicar URLs absolutas. Se añadirá entonces con `/es` y las siete herramientas, nunca con un host ficticio.

## Robots

`robots.txt` permite rastrear todo el sitio mediante `User-agent: *` y `Allow: /`. No enlaza todavía un sitemap porque el host adquirido aún no está activado ni validado como origen canónico. No se usa para proteger información sensible ni como sustituto de autenticación. Entornos preview o staging deben impedir indexación mediante controles de plataforma y, como defensa adicional, cabeceras/meta apropiadas; no depender solo de `robots.txt`.

Las rutas internas futuras (cuenta, API, búsqueda con parámetros) tendrán una política específica. Bloquear rastreo no equivale a `noindex`.

## Estrategia canonical

- cada página pública se autocanoniza con host y protocolo definitivos;
- una única política de host (`www` o apex), HTTPS y barra final se impone mediante redirects;
- parámetros de UI no crean nuevas páginas indexables;
- resultados y escenarios compartibles futuros apuntan a la herramienta base o usan `noindex`, salvo que tengan valor público revisado;
- si se publica otro idioma, cada versión usará canonical propio y se evaluará `hreflang` recíproco, incluido `x-default` cuando proceda;
- contenido similar se consolida; canonical no será una excusa para publicar duplicados.

**Pendiente:** activar `metriquora.com` y decidir/validar el host canónico. La política acordada es sin barra final, coincidiendo con el comportamiento predeterminado de Next.js. Hasta completar Phase 11 no se publican canonicals absolutos. `SITE_URL` ya valida y normaliza el origen en servidor, y el layout solo activa `metadataBase` cuando está configurada.

La imagen compartida `public/brand/metriquora-og.png` ya está lista en 1200 × 630. Next.js exige una URL absoluta para `openGraph.images`; sin `metadataBase` sustituiría el origen por `http://localhost:3000`. Para no publicar ese host ficticio, `src/config/social-image.ts` omite `og:image` y `twitter:image` mientras `SITE_URL` no exista. Cuando Phase 11 configure el origen real, las ocho rutas emitirán automáticamente la misma URL absoluta, con dimensiones y alt; Twitter/X usa `summary_large_image`. No se duplica un `twitter-image` porque la composición es idéntica.

Las URLs que necesitarán autocanonical al cerrar el host son `/es`, `/es/roas-calculator`, `/es/cpa-calculator`, `/es/cpc-calculator`, `/es/cpm-calculator`, `/es/ctr-calculator`, `/es/conversion-rate-calculator` y `/es/campaign-profitability-simulator`. En ese mismo cambio se configurará `metadataBase`, `openGraph.url`, redirects de host/protocolo/barra y el sitemap; la imagen social condicional quedará activa con ese origen. No se publica `hreflang` mientras solo exista español.

## Core Web Vitals y rendimiento

Objetivos operativos en el percentil 75 de usuarios reales, diferenciando móvil cuando haya datos:

- LCP ≤ 2,5 s;
- INP ≤ 200 ms;
- CLS ≤ 0,1.

Medidas previstas:

- prerenderizado y Server Components por defecto;
- JavaScript cliente limitado al formulario interactivo;
- fuentes con carga controlada y fallback adecuado;
- imágenes dimensionadas, optimizadas y solo cuando aporten valor;
- sin librería de gráficos hasta necesitarla y con carga diferida;
- reservas de espacio para contenido dinámico y publicidad futura;
- evitar scripts de terceros en la ruta crítica;
- presupuestos de bundle y pruebas en dispositivos/conexiones representativos;
- medición de laboratorio antes del lanzamiento y RUM consentido después.

Los anuncios futuros tendrán huecos reservados, estarán separados visual y semánticamente de los controles y no desplazarán la herramienta.

## Estrategia de contenido

El contenido se crea alrededor de decisiones reales:

- definición y fórmula revisadas;
- ejemplo con unidades coherentes;
- interpretación y errores frecuentes;
- límites de la métrica y supuestos;
- relación con otras métricas;
- metodología y fecha de revisión cuando sea relevante;
- autoría o revisión verificable, sin credenciales fabricadas.

Se prioriza actualizar herramientas existentes y mejorar su utilidad antes de ampliar el catálogo. Las guías independientes deben aportar algo que no cabe de forma natural en la página de herramienta: comparación extensa, proceso completo, caso práctico o investigación original.

## Riesgos de thin content y generación masiva

Se consideran señales de riesgo:

- cambiar solo la keyword, moneda, sector, ciudad o canal sobre la misma calculadora;
- páginas de resultados indexables para cada combinación de inputs;
- definiciones genéricas sin ejemplo o utilidad diferencial;
- FAQs generadas para alargar la página;
- traducciones automáticas sin control de calidad;
- publicar rutas «próximamente» dentro del sitemap;
- cientos de páginas creadas antes de observar uso del catálogo inicial.

Controles preventivos:

- checklist editorial y técnica antes de indexar;
- una intención y utilidad singular por URL;
- revisión humana de fórmula, ejemplo, copy y enlaces;
- catálogo explícito como fuente del sitemap;
- auditorías periódicas de páginas sin tráfico, sin interacción o solapadas;
- consolidar, mejorar o retirar contenido que no cumpla el estándar.

## Checklist editorial por herramienta

Antes de publicar o actualizar una URL:

1. confirmar una intención y una tarea distintas;
2. revisar fórmula, unidades, denominadores, ceros y política de redondeo contra el dominio;
3. comprobar `title`, descripción, un único `h1` y headings lógicos;
4. mantener la herramienta antes que el contenido secundario;
5. incluir definición, ejemplo, interpretación, límites o errores y enlaces relacionados cuando aporten valor;
6. comprobar que el marcado estructurado describe solo contenido visible;
7. probar enlaces HTML, móvil, teclado, HTML prerenderizado y ausencia de errores;
8. registrar revisión y decidir mantener, mejorar, consolidar o retirar según utilidad y datos.

## Homepage y página About

`/es` es una homepage compacta: identifica visualmente Metriquora, explica la propuesta de calcular, conectar y entender campañas, destaca el simulador, agrupa las seis calculadoras y explica la relación entre métricas. No intenta sustituir cada landing ni añade narrativa comercial de SaaS. Desde Phase 10.6D, la marca visible, metadata, Open Graph y los siete `WebApplication` son coherentes con Metriquora; el host, canonical, sitemap y `SITE_URL` permanecen sin activar hasta Phase 11.

No se crea una página About en Phase 9. Será recomendable antes de un lanzamiento público si puede identificar de forma verificable al responsable, la metodología, la política editorial y los canales de contacto. No debe publicarse con autoría, credenciales o identidad de relleno.

## Medición SEO futura

- cobertura e indexación;
- consultas, impresiones, clics y CTR por landing page;
- posición como señal orientativa, no objetivo aislado;
- Core Web Vitals reales;
- interacción y finalización de cálculo desde tráfico orgánico;
- paso hacia herramientas relacionadas;
- distribución por país, idioma y dispositivo con privacidad adecuada.

El éxito no se medirá solo en sesiones: una página que responde una necesidad y produce cálculos válidos es más valiosa que tráfico sin interacción.

## Checklist de Search Console tras el despliegue

1. verificar la propiedad del dominio o prefijo URL canónico;
2. inspeccionar `/es` y cada una de las siete herramientas con URL Inspection;
3. comprobar respuesta 200, renderizado, canonical declarado/seleccionado y ausencia de bloqueos;
4. generar y validar el sitemap con el host real, añadirlo a `robots.txt` y enviarlo;
5. revisar Page indexing y corregir exclusiones, duplicados o redirects inesperados;
6. validar datos estructurados y mejoras detectadas sin asumir que producirán rich results;
7. revisar Core Web Vitals cuando exista suficiente información de campo, separando móvil y escritorio;
8. usar Performance para analizar consultas, páginas, países y dispositivos, buscando canibalización y oportunidades de mejora;
9. registrar cambios editoriales y comparar periodos suficientes antes de extraer conclusiones.

La auditoría de referencia y todas las decisiones pendientes viven en `SEO_AUDIT.md`.
