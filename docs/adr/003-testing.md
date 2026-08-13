# ADR 003: Estrategia de testing

- Estado: aceptado
- Fecha: 2026-08-13

## Contexto

La lógica matemática debe probarse sin React, y los recorridos públicos necesitan verificación en un navegador real.

## Decisión

- Vitest ejecutará tests unitarios de TypeScript en entorno Node.
- Playwright ejecutará recorridos E2E en Chromium.
- Los tests unitarios vivirán en `tests/unit` y los E2E en `tests/e2e`.
- CI ejecutará instalación reproducible, typecheck, lint, unit tests y build.
- Desde Phase 3, CI también instala Chromium y ejecuta Playwright en Ubuntu 22.04. La calculadora ROAS ya aporta un recorrido crítico que justifica ese coste.

## Consecuencias

Los cambios no podrán integrarse si fallan el cálculo, el parseo o el recorrido principal en un navegador real. Fijar Ubuntu 22.04 evita depender del fallback de Playwright usado en sistemas locales aún no soportados oficialmente.
