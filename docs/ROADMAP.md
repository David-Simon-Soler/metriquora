# Metriquora — Roadmap

## Reglas del roadmap

- Las fases expresan resultados, no fechas.
- Una fase no comienza automáticamente al finalizar la anterior.
- Los criterios de finalización son puertas de calidad, no listas aspiracionales.
- Seguridad, accesibilidad, rendimiento y tests forman parte de cada entrega.
- El alcance puede ajustarse con evidencia, registrando decisiones relevantes.

## Phase 0 — Product Definition

**Objetivo:** acordar el problema, alcance, principios, arquitectura y riesgos antes de escribir producción.

**Entregables:**

- `PRODUCT.md`, `ARCHITECTURE.md`, `SEO.md`, `DESIGN_SYSTEM.md` y `ROADMAP.md`;
- lista de decisiones pendientes;
- definición del MVP y propuesta de primera calculadora;
- criterios iniciales de calidad.

**Dependencias:** contexto de negocio y revisión de responsables del proyecto.

**Criterios de finalización:**

- documentos revisados sin contradicciones materiales;
- idioma/mercado inicial, alcance de MVP y primera calculadora aprobados;
- decisiones que deben posponerse identificadas;
- autorización explícita para iniciar Phase 1.

## Phase 1 — Project Foundation

**Objetivo:** crear una base mínima, reproducible y desplegable sin construir todavía el catálogo.

**Entregables:**

- proyecto Next.js + TypeScript strict + Tailwind inicializado con versiones registradas;
- linting, formato, type-check y tests configurados;
- estructura mínima de carpetas y convenciones;
- pipeline de CI para calidad básica;
- preview/deployment de Vercel y variables documentadas, si se autoriza conexión externa;
- shell semántico mínimo, metadata base y páginas de error esenciales;
- ADR sobre framework de tests, política numérica, locale/rutas y host canónico;
- README con ejecución y comandos.

**Dependencias:** Phase 0 aprobada; repositorio Git y destino de despliegue definidos; dominio no es imprescindible para preview.

**Criterios de finalización:**

- instalación reproducible;
- build, lint, type-check y test pasan localmente y en CI;
- preview carga sin errores de consola;
- TypeScript strict no se relaja;
- no se han incorporado base de datos, auth, analytics ni paquetes sin uso;
- decisiones de URL que afectan rutas públicas están aprobadas.

## Phase 2 — Design System

**Objetivo:** convertir las bases visuales en tokens y patrones accesibles suficientes para una calculadora.

**Entregables:**

- tokens de color, tipografía, espacio, radio, borde, foco y movimiento;
- layout responsive base;
- primitivas necesarias para formulario, feedback y resultado;
- estados documentados y ejemplos internos;
- estrategia de tema implementada según la decisión aprobada.

**Dependencias:** Foundation; identidad básica y decisión light/dark.

**Criterios de finalización:**

- patrones probados en móvil y escritorio;
- contraste, foco, teclado, zoom y reflow revisados;
- no hay componentes especulativos sin uso previsto en la primera calculadora;
- tokens evitan colores y espaciados arbitrarios repetidos.

## Phase 3 — First Calculator

**Objetivo:** publicar el patrón completo de valor con ROAS Calculator, sujeto a confirmación.

**Entregables:**

- definición de fórmula, unidades, límites y ejemplos;
- función pura, validación y tests unitarios;
- formulario y resultado accesibles;
- página con fórmula, ejemplo, interpretación y limitaciones;
- metadata, canonical, Open Graph y enlaces internos pertinentes;
- pruebas de integración/E2E y presupuesto de rendimiento.

**Dependencias:** Foundation y Design System; fórmula y copy revisados; URL aprobada.

**Criterios de finalización:**

- casos canónicos y límites pasan;
- no aparecen resultados inválidos ni unidades ambiguas;
- recorrido completo funciona con teclado y en móvil;
- página prerenderizada, indexable y con metadata válida;
- objetivos de rendimiento de laboratorio acordados se cumplen;
- revisión humana confirma claridad y corrección.

## Phase 4 — Shared Calculation Foundations

**Objetivo:** extraer únicamente infraestructura compartida demostrada por la primera herramienta y contrastarla con un segundo dominio sin publicar otra calculadora.

**Entregables:**

- contrato común mínimo para resultados tipados, sin unificar inputs ni errores propios;
- normalización, formateo y política numérica consolidados;
- dominio CPA interno como prueba de contraste;
- componentes existentes auditados sin generar formularios dinámicos;
- límites de abstracción documentados.

**Dependencias:** First Calculator terminada y revisión de sus fricciones; idealmente prototipo de una segunda fórmula para probar la abstracción.

**Criterios de finalización:**

- primera calculadora mantiene comportamiento y tests;
- un segundo dominio usa la infraestructura compartida sin excepciones artificiales;
- no existe un motor dinámico más complejo que las fórmulas;
- dominio continúa sin imports de React/Next.

## Phase 5 — CPA Calculator

**Objetivo:** publicar CPA como segunda herramienta y contrastar la arquitectura con una segunda UI real.

**Entregables:**

- dominio CPA público, formulario y contenido original;
- definición editorial de conversión y diferencia frente a CAC;
- enlace contextual con ROAS y portada con dos herramientas;
- revisión documentada de duplicación entre dos UIs.

**Dependencias:** fundamentos compartidos de Phase 4; definición editorial y revisión.

**Criterios de finalización:**

- CPA tiene fórmula, límites, ejemplo y tests;
- CPA se distingue correctamente de CAC;
- ROAS y CPA conservan accesibilidad y rendimiento;
- la auditoría no introduce un formulario o motor genérico prematuro.

## Phase 6 — Campaign Metrics Expansion

**Objetivo:** ampliar el catálogo a seis herramientas públicas con CPC, CPM, CTR y tasa de conversión.

**Entregables:**

- cuatro dominios explícitos con unidades e invariantes documentadas;
- cuatro páginas completas, metadata, contenido y `WebApplication`;
- portada organizada por rentabilidad, coste/tráfico y conversión;
- auditoría de duplicación con seis interfaces reales;
- tests unitarios y E2E por herramienta.

**Criterios de finalización:**

- porcentajes permanecen fraccionales en dominio y no superan el 100 %;
- todos los conteos de eventos son enteros y los denominadores son positivos;
- las seis rutas públicas mantienen accesibilidad, rendimiento y contenido singular;
- no existe motor, registry, factory ni formulario gobernado por schema.

## Phase 7 — Campaign Profitability Simulator Model Definition

**Objetivo:** fijar el modelo causal y matemático antes de construir la interfaz pública.

**Estado:** completada.

**Entregables:**

- modelo causal y fuentes de verdad de inputs documentados;
- dominio puro cost-driven y métricas no aplicables tipadas;
- casos canónicos, límites, overflow y underflow cubiertos por tests;
- variables redundantes, modos futuros y break-even documentados;
- ADR 006 y `CAMPAIGN_SIMULATOR_MODEL.md`.

**Modelo aprobado:** el MVP será cost-driven con inversión, CPC, tasa de conversión, ticket medio, margen bruto y costes adicionales como fuentes de verdad. Impresiones, CPM y CTR solo podrán entrar mediante un modo funnel-driven futuro separado. Véanse ADR 006 y `CAMPAIGN_SIMULATOR_MODEL.md`.

**Dependencias:** catálogo estable y decisión de precisión y unidades.

**Criterios de finalización:**

- no existen dos fuentes de verdad silenciosas para una misma variable;
- resultados se reconcilian con casos manuales revisados;
- escenarios extremos y divisiones por cero tienen tratamiento definido;
- el contrato distingue métricas definidas y no aplicables sin `NaN` o infinito.

## Phase 8 — Campaign Profitability Simulator v1

**Objetivo:** publicar el producto diferencial que conecta adquisición, conversión, margen y beneficio.

**Entregables:**

- ruta pública `/es/campaign-profitability-simulator`;
- seis inputs cost-driven y submit explícito;
- beneficio principal y métricas agrupadas de rentabilidad, embudo y economía;
- estados `notApplicable` explicados;
- contenido de modelo, ejemplo, limitaciones y enlaces relacionados;
- metadata, `WebApplication`, tests unitarios de adaptación y E2E.

**Criterios de finalización:**

- la UI reproduce el escenario canónico sin duplicar fórmulas;
- no existen inputs redundantes ni resultados matemáticamente ficticios;
- las siete herramientas públicas conservan accesibilidad y rendimiento;
- no se añaden dependencias ni capacidades avanzadas fuera de alcance.

Comparación de escenarios, sensibilidad y recomendaciones pueden convertirse en subfases posteriores; no son requisito del primer simulador.

## Phase 9 — SEO & Content

**Objetivo:** reforzar descubrimiento, comprensión y autoridad sin convertir el sitio en contenido masivo.

**Estado:** completada dentro de los límites previos al dominio.

**Entregables:**

- auditoría de intención, metadata, headings, contenido, schema e interlinking para `/es` y las siete herramientas;
- homepage compacta con propuesta explícita, simulador destacado, catálogo agrupado y definición del producto;
- grafo interno contextual completo y breadcrumbs visibles revisados;
- `robots.txt` permisivo y metadata/Open Graph específicos;
- sitemap, canonical, `metadataBase`, URLs Open Graph y `BreadcrumbList` diferidos explícitamente hasta conocer el host;
- checklist editorial, auditoría documentada, requisitos legales y checklist de Search Console.

**Dependencias pendientes de lanzamiento:** dominio/host definitivo, datos legales reales, capacidad editorial responsable y acceso a Search Console cuando exista el despliegue.

**Criterios de finalización:**

- cada página indexable tiene utilidad singular y contenido revisado;
- no hay páginas placeholder, duplicadas o generadas por variaciones;
- Search Console tiene un checklist listo para ejecutarse tras desplegar;
- schema refleja contenido visible y está disponible en el HTML prerenderizado;
- el proceso de actualización está documentado y la asignación de responsable queda como gate de lanzamiento.

El sitemap válido, los canonicals absolutos y la configuración efectiva de Search Console no pueden cerrarse antes de conocer el dominio. No bloquean la finalización del trabajo local de Phase 9 y quedan como gates explícitos de lanzamiento.

## Phase 10 — Production & Launch Readiness

**Objetivo:** preparar un lanzamiento profesional sin desplegar ni inventar dominio, metadata absoluta o integraciones.

**Estado:** completada dentro del alcance pre-launch.

**Entregables:**

- fuente de verdad `SITE_URL` solo de servidor, normalizada y probada;
- soporte condicional de `metadataBase` sin canonical ficticio;
- mapa canonical, sitemap, robots, host y redirects preparados para activación;
- headers básicos y estrategia incremental de CSP;
- 404 con metadata, boundary de error y redirect raíz permanente;
- auditoría de repositorio, CI, Node, dependencias, privacidad y seguridad;
- README profesional, case study de portfolio y checklist de producción;
- plan de medición sin instrumentación ni datos sensibles.

**Criterios de finalización:**

- desarrollo y build funcionan sin dominio;
- una `SITE_URL` inválida falla antes de publicar metadata;
- no hay secretos, artefactos locales ni terceros añadidos;
- calidad automática completa y decisiones pendientes documentadas;
- no se ha desplegado ni activado analytics, publicidad o cookies.

## Phase 10.5 — Metriquora Brand Direction

**Objetivo:** formalizar el nombre definitivo y una dirección visual implementable antes de modificar producción.

**Estado:** completada como especificación documental.

**Entregables:**

- propósito, personalidad, voz, naming y restricciones de Metriquora;
- paleta base con ratios de contraste medidos y tokens semánticos propuestos;
- requisitos de wordmark, monograma M+Q, favicon, app icon e identidad social;
- dirección diferenciada para homepage, calculadoras y simulador;
- estrategia DM Sans/`next/font`, movimiento mínimo y responsive;
- presupuestos de JS, CSS, fuente, imágenes y Core Web Vitals;
- principios de SEO, accesibilidad y AdSense readiness;
- inventario completo del rebranding sin reemplazar todavía la marca visible.

**Criterios de finalización:**

- no cambia UI, rutas, dominio, metadata de producción ni fórmulas;
- referencias visuales se traducen a principios, no a copias;
- combinaciones inaccesibles del verde quedan prohibidas;
- la siguiente fase puede implementar sin decidir identidad sobre la marcha;
- no se añade ninguna dependencia o asset provisional.

## Phase 10.6 — Metriquora Visual Rebrand Implementation

**Objetivo:** aplicar la especificación aprobada a shell, homepage, calculadoras y simulador manteniendo arquitectura y baseline.

**Entregables previstos:**

- tokens Metriquora y tipografía medida;
- shell/homepage responsive con identidad propia;
- superficies de calculadora y simulador actualizadas sin alterar dominio;
- sustitución coordinada de marca visible, metadata relativa, JSON-LD, docs y tests;
- assets definitivos aprobados o fallback textual explícito, nunca un logo provisional;
- auditoría de contraste, reflow, teclado, HTML, SEO y performance contra baseline.

**Dependencias:** aprobación de prototipos y assets de logo; `BRAND.md`, `VISUAL_DIRECTION.md` y `REBRANDING_AUDIT.md`.

**Fuera de alcance:** DNS, Vercel, `SITE_URL` de producción, canonical, sitemap y deployment.

### Phase 10.6A — Visual Foundation

**Estado:** implementada localmente, pendiente de integrar las subfases visuales posteriores.

Formaliza tokens semánticos, shell, Button, Field, Metric, geometría CSS, motion reducido y comportamiento responsive sin cambiar marca visible, contenido SEO, metadata, rutas, fórmulas o assets. DM Sans queda bloqueada hasta disponer de una fuente oficial verificable o un build reproducible que permita autoalojarla; la pila del sistema permanece como fallback único y sin coste de transferencia.

### Phase 10.6B — Metriquora Homepage

**Estado:** implementada localmente.

Rediseña únicamente `/es` con hero, representación conceptual de métricas, simulador destacado, catálogo de calculadoras y relación entre métricas. El shell adopta el wordmark textual `METRIQUORA` y navegación real, sin isotipo provisional. La homepage continúa como Server Component, sin JS, fuentes, raster o dependencias nuevas; metadata, JSON-LD, dominio y páginas de herramientas permanecen pendientes de la migración coordinada.

### Phase 10.6E-2 — Integración de identidad visual

**Estado:** completada localmente.

Integra los cuatro SVG maestros aprobados en `public/brand`, sustituye el wordmark textual del header por el logo horizontal, genera un favicon óptico con frames 16/32/48 px y un Apple Touch Icon de 180 px. La integración usa metadata file-based, mantiene el footer compacto, no añade JavaScript, dependencias, PWA, imagen Open Graph ni señales absolutas de dominio.

### Phase 10.6E-3 — Identidad social

**Estado:** completada localmente.

Añade `public/brand/metriquora-og.png` (1200 × 630; 22.993 B) y su fuente reproducible a partir del logo maestro. La composición se validó a 600, 400 y 300 px de ancho. Open Graph y Twitter/X comparten el raster, con tarjeta `summary_large_image`; sus URLs absolutas se activan de forma condicional solo al configurar una `SITE_URL` válida. El build pre-dominio no inventa localhost y la fase no activa dominio, canonical, sitemap, DNS ni deployment. Impacto cliente: 0 B JS y 0 B CSS.

## Phase 11 — Domain, Deployment & SEO Activation

**Objetivo:** desplegar de forma controlada con dominio definitivo y activar las señales SEO absolutas preparadas.

### Phase 11.1 — Production Readiness & Legal Foundation

**Estado:** implementada localmente, bloqueada para lanzamiento definitivo por datos del propietario.

Añade Aviso legal, Privacidad y Cookies como Server Components estáticos accesibles desde el footer. Los placeholders se identifican visual y semánticamente, las rutas permanecen `noindex` y fuera del sitemap hasta revisión. La privacidad refleja el procesamiento cliente verificado y separa los inputs de los logs potenciales del hosting. No se añaden cookies, banner, CMP, Analytics, AdSense, backend, assets, dependencias ni JavaScript cliente. La arquitectura futura de consentimiento queda documentada con denegación por defecto. Se añaden protección contra embedding y una CSP parcial compatible con el baseline.

### Phase 11.2 — Legal completion & production verification

**Estado:** completada hasta el límite de los datos confirmados; bloqueada para cierre jurídico e integración por información del titular y de la cuenta de Vercel.

Verifica externamente el apex, redirect `www`, HTTPS, metadata, sitemap, robots, assets, JSON-LD, headers y 404. Documenta Vercel como proveedor real y mantiene pendientes plan, contrato, retención efectiva, subencargados y garantías. La release candidate local conserva los placeholders personales y sigue sin deployment manual. Analytics, AdSense, Search Console y cambios DNS permanecen fuera de alcance.

**Entregables:**

- Vercel y `SITE_URL=https://metriquora.com` verificados mediante su resultado público;
- dominio apex, HTTPS y redirects raíz/`www` comprobados sin cambiar DNS;
- canonical, Open Graph/Twitter, sitemap, robots, iconos y JSON-LD comprobados;
- inventario de headers, cookies, privacidad y diferencias entre producción y worktree;
- datos personales y contractuales pendientes enumerados sin inferencias;
- calidad local completa y release candidate preparada para integración autorizada.

**Dependencias pendientes:** confirmación expresa de datos del titular, plan/contrato/configuración de Vercel, revisión jurídica e integración/deployment autorizados.

**Criterios de finalización:**

- las ocho URLs canónicas figuran en sitemap y responden 200;
- solo una variante de protocolo/host/barra queda accesible sin redirect;
- sitemap contiene exactamente las ocho URLs indexables;
- metadata y schema contienen únicamente el dominio real;
- E2E local y checklist externo pasan, con las divergencias pre-deployment documentadas;
- no se habilita medición sin una decisión separada.

### Phase 11.3 — Legal finalization, controlled release & production audit

**Estado:** preparada para release controlada.

Completa la identidad y los canales del titular con datos confirmados, elimina placeholders visibles, mantiene una formulación prudente bajo marco español y conserva las tres páginas `noindex, follow` hasta revisión jurídica profesional. Valida localmente, integra en un único commit, publica mediante la integración Git existente y audita el resultado real sin modificar DNS, dominio o `SITE_URL`.

**Decisión de indexación:** las páginas legales continúan fuera del sitemap de las ocho URLs SEO principales. Son públicas y accesibles desde el footer, pero no se presentan todavía como textos jurídicamente revisados.

**Siguiente fase recomendada:** Phase 11.4 — Search Console, Indexation & SEO Production Audit. Requiere autorización separada y no incluye Analytics ni AdSense.

### Phase 11.4 — Search Console & SEO Production Audit

**Estado:** completada.

Audita en producción las ocho URLs SEO, sitemap, robots, canonicals, metadata, headings, contenido, enlaces, schema, responsive, consola, recursos y variantes de URL. No detecta P0/P1 ni requiere cambios de aplicación. Documenta el procedimiento exacto para crear la propiedad de dominio `metriquora.com`, añadir únicamente el TXT generado por Google en Hostalia, enviar el sitemap e inspeccionar las ocho URLs. Search Console, DNS, Analytics, AdSense y CMP no se han modificado.

### Phase 11.5 — Search Console Verification & Indexation Baseline

**Estado:** configuración operativa completada; estados individuales de indexación pendientes de evidencia.

La propiedad de dominio `metriquora.com` está verificada mediante DNS TXT, el sitemap fue enviado, las ocho URLs se inspeccionaron y se solicitó indexación cuando correspondía. El TXT permanece en DNS y no se registra su token. Estas acciones no se interpretan como confirmación de indexación.

### Phase 11.6 — Search Console Baseline & Organic Growth Framework

**Estado:** completada documentalmente.

Cierra el baseline técnico y operativo sin inventar métricas. Define estados de indexación, métricas por query/página/periodo, oportunidades A–E, puertas para nuevas calculadoras, hipótesis de clusters, rechazo del programmatic SEO prematuro, cadencia 7/14/28, checklist del día 28 y reglas de cambio para snippets y contenido. Analytics y AdSense permanecen desactivados.

**Siguiente acción recomendada:** Phase 11.7 — 28-Day Search Console Evidence Review, solo cuando exista historia suficiente. Debe registrar datos reales, clasificar oportunidades y proponer hipótesis; no implementar cambios en la misma fase de lectura.

## Phase 12 — Analytics

**Objetivo:** medir uso y adquisición con minimización de datos para guiar producto y crecimiento.

**Entregables:**

- proveedor, finalidad, consentimiento, retención y privacidad aprobados;
- capa desacoplada de instrumentación basada en `MEASUREMENT_PLAN.md`;
- eventos de uso sin inputs ni resultados financieros;
- dashboard y QA contra duplicados o datos sensibles.

**Dependencias:** producción estable, revisión legal y proveedor aprobado.

## Phase 13 — AdSense Readiness

**Objetivo:** evaluar elegibilidad y layout publicitario sin perjudicar la herramienta.

**Entregables:**

- auditoría de políticas vigentes, privacidad y consentimiento;
- ubicaciones potenciales sin confusión con controles ni CLS;
- `ads.txt` cuando corresponda y criterios go/no-go basados en evidencia.

**Dependencias:** sitio público con contenido y tráfico reales; aprobación explícita separada.

## Phase 14 — Iteration & Growth

**Objetivo:** mejorar utilidad, alcance y sostenibilidad con evidencia real.

**Entregables:**

- cadencia de revisión de producto, SEO, rendimiento y contenido;
- backlog priorizado por impacto, confianza y esfuerzo;
- experimentos con hipótesis y criterios de éxito;
- mejoras de herramientas existentes y nuevas calculadoras justificadas;
- evaluación de escenarios SaaS, idiomas, AdSense o integraciones cuando haya señales.

**Dependencias:** datos suficientes y confiables; feedback de usuarios; capacidad de mantenimiento.

**Criterios de finalización:**

- fase continua: cada ciclo termina con aprendizaje documentado;
- decisiones de expansión citan evidencia, no solo volumen potencial;
- calidad técnica y editorial no cae al crecer el catálogo;
- páginas sin valor se mejoran, consolidan o retiran;
- cualquier evolución SaaS tiene problema recurrente, usuario y modelo de valor validados.

## Puertas de decisión principales

Antes de Phase 1:

1. idioma y mercado inicial;
2. ROAS como primera calculadora y alcance de una sola herramienta en MVP;
3. Next.js App Router + TypeScript strict + Tailwind + uso selectivo de shadcn/ui;
4. estrategia de rutas de locale y slugs;
5. creación o ubicación del repositorio Git y política de CI.

Durante Phase 1:

1. versiones concretas tras revisar soporte vigente;
2. framework de tests y E2E;
3. política de precisión, dinero, porcentajes y locale;
4. dominio/host canónico y trailing slash si ya se conocen;
5. tema claro único o selector claro/oscuro en el MVP.

No requieren decisión inicial: base de datos, autenticación, proveedor de analytics, AdSense, librería de gráficos o modelo SaaS.
