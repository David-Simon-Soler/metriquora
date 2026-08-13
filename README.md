# MarketingCalc

MarketingCalc es una plataforma gratuita de herramientas rápidas y transparentes para tomar decisiones de marketing digital. **Phase 6** amplía el catálogo público a ROAS, CPA, CPC, CPM, CTR y tasa de conversión.

## Requisitos

- Node.js 24
- npm 11

## Desarrollo local

```bash
npm ci
npm run dev
```

La raíz redirige a la portada en [http://localhost:3000/es](http://localhost:3000/es), que organiza las seis calculadoras públicas por categoría.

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
- Cada fórmula vive en su propio dominio puro fuera de React y Next.js.
- CPA entiende una conversión como una acción objetivo discreta y acepta únicamente cantidades enteras mayores que cero.
- El parseo de entrada y el formato de salida para `es-ES` son capas independientes del dominio.
- Las calculadoras comparten infraestructura mínima, no fórmulas, validaciones ni formularios generados.
- Sistema visual propio y pequeño con primitivas `Button`, `Field` y `Metric`.
- Tema claro; shadcn/ui no se inicializa mientras HTML nativo sea suficiente.
- Sin base de datos, API, autenticación, analytics ni publicidad en esta fase. Los importes se procesan localmente.

Las decisiones de producto y arquitectura están en [`docs/`](docs/), y las decisiones técnicas cerradas en [`docs/adr/`](docs/adr/).

## Estado SEO

Las seis calculadoras y el simulador incluyen metadata específica y marcado `WebApplication`. `robots.txt` permite rastrear las rutas públicas. No se configuran `metadataBase`, canonical ni sitemap hasta disponer de un dominio definitivo.
