# Metriquora — Auditoría de rebranding

## Estado posterior a Phase 10.6D

El rebranding coordinado está completado en marca visible, metadata, Open Graph, siete objetos `WebApplication`, README, documentación viva, package y tests. `metriquora.com` está adquirido, pero no se ha activado: `SITE_URL`, `metadataBase` efectiva, canonical, sitemap, DNS y deployment permanecen reservados para Phase 11.

Las referencias al nombre anterior que siguen en este documento pertenecen al snapshot previo y se conservan deliberadamente como trazabilidad. También permanecen dos referencias en ADR 001 y ADR 005 porque describen el contexto histórico en el momento de la decisión. La carpeta local conserva su nombre anterior como detalle de entorno; no forma parte del producto publicado.

Snapshot realizado antes de sustituir la marca visible. Búsqueda case-insensitive de `MarketingCalc`, `marketingcalc` y variantes con espacio: 77 coincidencias en 31 archivos versionados, incluyendo dos coincidencias del lockfile. No se realizó reemplazo en esta fase.

## A. Marca visible que deberá cambiar

| Superficie | Archivos | Acción siguiente |
| --- | --- | --- |
| Header y footer | `src/components/layout/site-header.tsx`, `site-footer.tsx` | Cambiar texto, accessible name y, cuando exista, integrar logo aprobado |
| Homepage | `src/app/es/page.tsx` | Cambiar H1, sección «Qué es», IDs internos y copy de marca dentro del rediseño aprobado |
| Errores | `src/app/error.tsx`, `src/app/not-found.tsx` | Sustituir nombre conservando estados y navegación |
| Copy de herramienta | CPA, CTR y Conversion Rate pages | Sustituir menciones editoriales sin tocar definición matemática |

## B. Metadata y SEO que deberá cambiar

- `src/app/layout.tsx`: title default/template, Open Graph site name/title.
- `/es` y las siete herramientas: `openGraph.siteName`.
- Los siete objetos `WebApplication`: propiedad `name` cuando incluye la marca.
- Metadata de 404.
- `README.md`, `docs/SEO.md` y `docs/SEO_AUDIT.md` deben reflejar la marca final y conservar la auditoría previa como contexto.
- En Phase 11, canonical y URLs usarán `https://metriquora.com` solo después de configurar `SITE_URL`; este dominio no se activa ahora.

La sustitución debe comprobar HTML renderizado: title, descriptions, Open Graph, JSON-LD, H1 y `lang`. No se cambiarán slugs por branding.

## C. Documentación histórica y vigente

Archivos con menciones: `README.md`, `PRODUCT.md`, `ARCHITECTURE.md`, `DESIGN_SYSTEM.md`, `ROADMAP.md`, `SEO.md`, `SEO_AUDIT.md`, `PRODUCTION_READINESS.md`, `PORTFOLIO_CASE_STUDY.md`, `MEASUREMENT_PLAN.md`, `LEGAL_REQUIREMENTS.md`, `CAMPAIGN_SIMULATOR_MODEL.md` y ADR 001/005.

Recomendación:

- actualizar títulos y narrativa vigente a Metriquora durante la implementación;
- añadir una nota de anterioridad donde ayude a entender el case study;
- no reescribir decisiones históricas de ADR como si siempre hubieran usado la nueva marca;
- no modificar fechas, fórmulas o consecuencias técnicas por el cambio de nombre.

## D. Identificadores técnicos

- `about-marketingcalc` en la homepage es un ID interno y puede renombrarse coordinadamente con `aria-labelledby`.
- Los nombres de tipos, funciones y carpetas de dominio describen métricas, no marca; no requieren cambio.
- `SITE_URL` es intencionalmente genérico y no debe renombrarse.
- No existen imports o namespaces de aplicación basados en `MarketingCalc`.

## E. Carpeta, repositorio y package

- Carpeta local actual: `marketingcalc`.
- `package.json` y `package-lock.json`: nombre `marketingcalc`.
- No hay remote Git configurado en el snapshot auditado.

No renombrar automáticamente: un cambio de carpeta puede afectar tooling local y un cambio de repositorio requiere decidir URL/remote. En la siguiente fase se puede cambiar el package privado a `metriquora` junto al lockfile; la carpeta y el futuro repositorio se deciden explícitamente antes de publicar.

## F. Tests

- `tests/e2e/foundation.spec.ts` espera el H1 visible `MarketingCalc`; debe actualizarse con la nueva homepage.
- `tests/unit/config/site-url.test.ts` usa `marketingcalc.es` como fixture en siete casos. Debe sustituirse por un dominio reservado para documentación, como `example.test`, o por `metriquora.com` solo si se pretende verificar la configuración real. Se recomienda `example.test` para mantener la prueba neutral.

## G. Referencias que no deben cambiar automáticamente

- historial y mensajes de commits;
- contenido cronológico de ADRs, salvo una nota explícita de rebranding;
- URLs públicas `/es/...`, que expresan intención y ya están auditadas;
- nombres ROAS, CPA, CPC, CPM, CTR, ROI y Campaign Profitability Simulator;
- fórmulas, dominio, parsing, errores y contratos `notApplicable`;
- `SITE_URL`, nombres de eventos del measurement plan y estructura técnica genérica;
- dominio local, DNS, Vercel, canonical, sitemap y deployment hasta Phase 11;
- referencias Zubuz/Sitech y nombres de terceros.

## Orden recomendado de migración

1. aprobar wordmark/isotipo y prototipo responsive;
2. implementar tokens y tipografía sin cambiar rutas;
3. cambiar shell/homepage y luego superficies de herramientas;
4. sustituir marca visible, metadata, JSON-LD y tests en un cambio coordinado;
5. actualizar documentación vigente y conservar trazabilidad histórica;
6. ejecutar búsqueda residual, build, E2E, HTML/JSON-LD y baseline de rendimiento;
7. solo en Phase 11 configurar dominio y señales absolutas.
