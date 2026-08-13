# MarketingCalc — Portfolio Case Study

## Problema

Marketers, freelancers y pequeños negocios trabajan con ROAS, CPA, CPC, CPM, CTR y tasa de conversión como cifras relacionadas, pero muchas calculadoras las presentan de forma aislada. Calcular una división no explica cómo adquisición, conversión, ticket, margen y costes terminan afectando al beneficio.

## Solución

MarketingCalc combina seis calculadoras transparentes con un simulador causal de rentabilidad. Cada herramienta coloca el cálculo antes que el contenido, muestra fórmula, unidades, ejemplo y límites, y conecta con el siguiente análisis relevante. El simulador usa seis inputs económicos y deriva el resto del escenario sin aceptar variables redundantes.

## Mi trabajo

Diseñé e implementé la definición de producto, arquitectura, modelo matemático, experiencia de cálculo, sistema visual, accesibilidad práctica, testing, SEO técnico y preparación de producción. El proyecto no atribuye el trabajo a un equipo ni presenta métricas de adopción que todavía no existen.

## Decisiones interesantes

- **Dominio separado de React:** las fórmulas y sus invariantes se prueban como TypeScript puro.
- **Porcentajes como fracciones:** `0.05` representa `5 %` en dominio; la conversión de entrada pertenece a presentación.
- **Parsing `es-ES`:** acepta coma decimal y agrupación española sin interpretar silenciosamente formatos ambiguos.
- **Observado frente a esperado:** las calculadoras históricas usan conteos enteros; el simulador conserva clics y conversiones esperados continuos.
- **Métricas `notApplicable`:** una división conceptualmente indefinida no se transforma en cero, infinito o `NaN`.
- **Modelo cost-driven:** inversión, CPC, conversión, ticket, margen y costes son las únicas fuentes de verdad del MVP.
- **Abstracción con evidencia:** se comparte parsing, formato, primitivas y estado mecánico; cada fórmula conserva su semántica.
- **Server Components:** metadata, copy, enlaces y estructura llegan prerenderizados; solo el formulario interactivo cruza al cliente.

## Ingeniería

La suite usa Next.js App Router, TypeScript strict, Vitest y Playwright. CI instala desde lockfile y ejecuta tipos, lint, unit tests, build y E2E. Los casos cubren límites, divisiones por cero, overflow, formatos españoles, navegación, teclado, foco y resultados anunciados. El build mantiene las ocho rutas de contenido como páginas estáticas y evita fuentes remotas, imágenes y scripts de terceros.

## SEO y producto

El enfoque es tool-first/content-supported: la herramienta aparece pronto y el contenido resuelve definición, fórmula, ejemplo, interpretación y errores reales. Cada URL tiene una tarea singular y un grafo interno basado en el recorrido de decisión; no se crean landings masivas ni FAQs para rellenar espacio.

## Privacidad

Todos los valores se procesan en el navegador. No hay API de cálculo, persistencia, analytics, trackers ni cookies de marketing. Un futuro plan de medición excluye expresamente inputs y resultados financieros.

## Próximos pasos

1. elegir dominio y variante canónica;
2. crear y configurar el proyecto de producción;
3. activar canonical, sitemap, robots y Open Graph absolutos;
4. validar producción y conectar Search Console;
5. completar datos legales y seleccionar medición con consentimiento cuando corresponda;
6. contrastar claridad y utilidad con usuarios reales antes de ampliar el catálogo.
