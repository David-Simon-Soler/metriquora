# MarketingCalc

MarketingCalc es una plataforma gratuita de herramientas rápidas y transparentes para tomar decisiones de marketing digital. **Phase 4** consolida las bases compartidas después de la primera herramienta funcional: la calculadora ROAS.

## Requisitos

- Node.js 24
- npm 11

## Desarrollo local

```bash
npm ci
npm run dev
```

La raíz redirige a la portada en [http://localhost:3000/es](http://localhost:3000/es). La calculadora está en [http://localhost:3000/es/roas-calculator](http://localhost:3000/es/roas-calculator).

## Comandos de calidad

```bash
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
```

Los tests E2E requieren instalar Chromium una vez:

```bash
npx playwright install chromium
```

## Arquitectura

- App Router y Server Components por defecto.
- Prefijo de idioma desde la primera ruta pública: `/es`.
- El cálculo ROAS (`ingresos atribuibles / inversión publicitaria`) vive en un dominio puro fuera de React y Next.js.
- CPA existe solo como prototipo de dominio y tests para contrastar la arquitectura; no tiene ruta ni interfaz pública.
- El parseo de entrada y el formato de salida para `es-ES` son capas independientes del dominio.
- Las calculadoras comparten infraestructura mínima, no fórmulas, validaciones ni formularios generados.
- Sistema visual propio y pequeño con primitivas `Button`, `Field` y `Metric`.
- Tema claro; shadcn/ui no se inicializa mientras HTML nativo sea suficiente.
- Sin base de datos, API, autenticación, analytics ni publicidad en esta fase. Los importes se procesan localmente.

Las decisiones de producto y arquitectura están en [`docs/`](docs/), y las decisiones técnicas cerradas en [`docs/adr/`](docs/adr/).

## Estado SEO

La página ROAS incluye metadata específica y marcado `WebApplication`. No se configuran `metadataBase`, canonical ni sitemap hasta disponer de un dominio definitivo.
