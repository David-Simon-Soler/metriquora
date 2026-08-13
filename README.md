# Metriquora

Metriquora es una suite gratuita de calculadoras y simulación para analizar métricas y rentabilidad de campañas digitales. Las herramientas priorizan el cálculo, muestran sus fórmulas y ayudan a interpretar el resultado sin registro.

## Qué es

El proyecto conecta métricas que suelen analizarse por separado. Las calculadoras resuelven comprobaciones rápidas y el simulador combina adquisición, conversión, ingresos, margen y costes para estimar la economía de una campaña.

## Herramientas

- ROAS: retorno sobre la inversión publicitaria.
- CPA: coste por conversión.
- CPC: coste por clic.
- CPM: coste por mil impresiones.
- CTR: tasa de clics.
- Conversion Rate: conversiones sobre clics.
- Campaign Profitability Simulator: beneficio, ROI, ROAS, CPA y punto de equilibrio de un escenario.

## Simulador

El simulador usa un modelo causal cost-driven. Inversión, CPC, tasa de conversión, ticket medio, margen bruto y costes adicionales son inputs; clics, conversiones esperadas, ingresos, beneficio, ROAS, CPA, ROI y break-even ROAS se derivan sin fuentes de verdad redundantes. Las métricas cuyo denominador conceptual es cero se presentan como no aplicables, nunca como valores ficticios.

## Arquitectura

- Next.js 16 con App Router, TypeScript strict y Server Components por defecto.
- Islas cliente pequeñas para formularios y resultados; no existe API para cálculos deterministas.
- Dominio matemático puro, separado de React, parsing, formato y contenido.
- Parsing localizado `es-ES`, porcentajes fraccionales y redondeo solo en presentación.
- Componentes accesibles propios y Tailwind CSS 4 sin una librería visual adicional.
- `SITE_URL` opcional y solo de servidor; si falta, el código usa el origen canónico actual `https://metriquora.com`.
- Sin base de datos, autenticación, analytics, publicidad ni trackers.

## Calidad

- Unit tests con Vitest para fórmulas, validación, parsing, formato y configuración.
- Recorridos E2E con Playwright en Chromium.
- CI en GitHub Actions con `npm ci`, typecheck, lint, unit tests, build y E2E.
- HTML semántico, navegación por teclado, foco y errores asociados a campos.
- Layout responsive y contenido crítico prerenderizado.
- No se afirma conformidad WCAG completa ni puntuaciones Lighthouse sin auditoría formal.

## Requisitos

- Node.js 24, según `.nvmrc` y CI.
- npm 11.

## Desarrollo

```bash
npm ci
npm run dev
```

La aplicación local queda disponible en `http://localhost:3000/es`.

Comandos de calidad:

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```

Playwright necesita Chromium instalado una vez:

```bash
npx playwright install chromium
```

`SITE_URL` es opcional y permite sustituir de forma validada el origen canónico configurado. Debe ser un origen HTTPS sin ruta ni barra final en producción:

```bash
SITE_URL=https://dominio-real.com
```

No se debe usar un prefijo `NEXT_PUBLIC_`: la URL solo participa en renderizado y metadata de servidor.

## Estructura

```text
src/app/          rutas, metadata, errores y robots
src/components/   calculadoras, layout y primitivas de interfaz
src/config/       configuración tipada de producción
src/domain/       fórmulas, contratos y validación puros
src/lib/          parsing y formato localizado
tests/unit/       pruebas de dominio e infraestructura
tests/e2e/        recorridos públicos en navegador
docs/             producto, arquitectura, SEO, modelo y lanzamiento
```

## Decisiones técnicas

- [Producto](docs/PRODUCT.md)
- [Arquitectura](docs/ARCHITECTURE.md)
- [Modelo causal del simulador](docs/CAMPAIGN_SIMULATOR_MODEL.md)
- [ADRs](docs/adr/)
- [Preparación de producción](docs/PRODUCTION_READINESS.md)
- [Auditoría SEO](docs/SEO_AUDIT.md)

## Privacidad

Los cálculos se ejecutan localmente en el navegador. Los inputs, escenarios y resultados no se envían ni almacenan. El proyecto no instala analytics, cookies de marketing, consentimiento ni publicidad mientras no exista una necesidad y una revisión legal concretas.

Las peticiones web se sirven mediante Vercel y pueden producir datos técnicos en su infraestructura. El plan, la retención efectiva, los subencargados aplicables y la configuración contractual de la cuenta deben confirmarse mediante revisión jurídica y contractual. Aviso legal, Privacidad y Cookies son accesibles desde el footer y permanecen `noindex` hasta completar esa revisión.

## Estado

Release legal integrada. El sitio usa Vercel, `https://metriquora.com` como host canónico, HTTPS y redirect de `www` al apex. No existe activación de Search Console, Analytics, publicidad o consentimiento.
