# ADR 005: Límites compartidos entre calculadoras

- Estado: aceptado
- Fecha: 2026-08-13

## Contexto

ROAS aporta el primer flujo completo, pero una sola calculadora no justifica generalizar fórmulas o formularios. Se ha usado CPA (`inversión publicitaria / conversiones`) como contraste interno, sin ruta ni UI pública.

## Auditoría de ROAS

| Clasificación | Responsabilidades |
| --- | --- |
| Específicas de ROAS | fórmula, nombres `revenue`/`ratio`, reglas de cero, códigos de error, mensajes, interpretación, múltiplo con dos decimales y porcentaje secundario |
| Compartidas con evidencia | parser numérico `es-ES`, formato de número/porcentaje/EUR, envoltorio tipado éxito/error y primitivas `Field`, `Button` y `Metric` |
| Todavía inciertas | ciclo de submit y foco, resumen de errores, estructura visual completa, fixtures, registro de calculadoras y contratos comunes de campos/unidades |

## Decisión

- Compartir solo `CalculationResult<TValue, TError>` como forma mínima de retorno. Cada dominio conserva sus inputs, valores, errores, validación y cálculo.
- Separar errores de parsing por la API del parser y distinguir `validation` de `domain` mediante un discriminante `kind` en los errores de cada fórmula. No se usan excepciones para flujo normal.
- Mantener el parser `es-ES` neutral a moneda y fórmula.
- Consolidar los formateadores generales de presentación `es-ES`; el formato `4,00x` continúa en ROAS porque expresa una decisión de esa métrica.
- Mantener los mensajes de formulario y el control de foco dentro del cliente ROAS hasta comparar una segunda UI real.
- Mantener `Field`, `Button` y `Metric` como primitivas de interfaz, no como generadores de calculadoras.
- No compartir fixtures: las tablas de casos actuales ya son breves y expresan mejor las reglas de cada dominio.

## Abstracciones rechazadas

No se introducen motores, factories, definiciones de fórmula, formularios configurados por schema, validadores universales ni jerarquías de excepciones. La similitud estructural entre dos divisiones no implica que compartan semántica: ROAS rechaza inversión cero, mientras CPA la admite si existen conversiones.

## Consecuencias

MarketingCalc comparte infraestructura, no fórmulas. CPA demuestra que el resultado tipado, el parsing y parte del formato se reutilizan sin obligar a unificar reglas distintas. Esta decisión se revisará después de implementar una segunda interfaz pública y observar duplicación real en submit, errores y layout.
