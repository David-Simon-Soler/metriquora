# MarketingCalc

MarketingCalc será una plataforma gratuita de herramientas rápidas y transparentes para tomar decisiones de marketing digital. El repositorio se encuentra en **Phase 2 — Design System**; todavía no implementa calculadoras.

## Requisitos

- Node.js 24
- npm 11

## Desarrollo local

```bash
npm ci
npm run dev
```

La raíz redirige a la landing provisional en [http://localhost:3000/es](http://localhost:3000/es).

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
- La futura lógica de dominio vivirá fuera de React y Next.js.
- Sistema visual propio y pequeño con primitivas `Button`, `Field` y `Metric`.
- Tema claro; shadcn/ui no se inicializa mientras HTML nativo sea suficiente.
- Sin base de datos, API, autenticación, analytics ni publicidad en esta fase.

Las decisiones de producto y arquitectura están en [`docs/`](docs/), y las decisiones técnicas cerradas en [`docs/adr/`](docs/adr/).

## Estado SEO

Existe metadata básica provisional. No se configuran `metadataBase`, canonical, sitemap ni datos estructurados hasta disponer de un dominio y contenido que los justifique.
