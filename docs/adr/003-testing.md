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
- E2E queda fuera de CI durante Foundation para evitar descargar navegadores en cada ejecución antes de que exista un flujo de producto. Se ejecuta localmente mediante `npm run test:e2e` y se incorporará a CI cuando la calculadora ROAS aporte un recorrido crítico.

## Consecuencias

La infraestructura mínima queda comprobada sin ralentizar innecesariamente CI. Phase 3 deberá ampliar los casos unitarios de dominio y promover el smoke E2E a una validación de producto.
