# ADR 005: Límites compartidos entre calculadoras

- Estado: aceptado
- Fecha: 2026-08-13

## Contexto

ROAS aportó el primer flujo completo, pero una sola calculadora no justificaba generalizar fórmulas o formularios. CPA (`inversión publicitaria / conversiones`) se usó primero como contraste interno y Phase 5 permite revisar la decisión con dos interfaces públicas reales.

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
- Mantener los mensajes de formulario y el control de foco dentro de cada cliente de calculadora.
- Mantener `Field`, `Button` y `Metric` como primitivas de interfaz, no como generadores de calculadoras.
- No compartir fixtures: las tablas de casos actuales ya son breves y expresan mejor las reglas de cada dominio.

## Abstracciones rechazadas

No se introducen motores, factories, definiciones de fórmula, formularios configurados por schema, validadores universales ni jerarquías de excepciones. La similitud estructural entre dos divisiones no implica que compartan semántica: ROAS rechaza inversión cero, mientras CPA la admite si existen conversiones.

## Consecuencias

MarketingCalc comparte infraestructura, no fórmulas. CPA demuestra que el resultado tipado, el parsing y las primitivas visuales se reutilizan sin obligar a unificar reglas distintas.

## Revisión después de la segunda interfaz pública

ROAS y CPA repiten una estructura visible: dos campos, submit explícito, parseo, mapeo de errores, foco al primer campo inválido y panel de resultado. Sin embargo, sus reglas de cero, nombres, ayudas, errores e interpretación de la métrica no son equivalentes; ROAS añade además una equivalencia porcentual y CPA un formato monetario fijo.

No se extrae un hook, formulario o adaptador común en Phase 5. La duplicación es clara en parte de la mecánica, pero modelarla exigiría configuración y contratos adicionales, por lo que no se cumplen todavía las tres condiciones de extracción: duplicación sustancial, semántica compartida y reducción de complejidad total. Se conserva local para poder comparar una tercera herramienta real antes de reconsiderarla.

## Revisión con seis interfaces públicas

Phase 6 confirma en al menos tres herramientas que limpiar el error de un campo, invalidar el resultado al editar y alternar entre errores y resultado son transiciones de estado con la misma semántica. Se extraen en `useCalculatorState<TField, TValue>`, un hook pequeño que no conoce campos, fórmulas, parsing, mensajes ni orden de foco.

Se rechaza extraer el submit completo, el mapeo de errores o el foco: aunque su forma se repite, dependen del orden y de invariantes propias de cada dominio. También se rechazan páginas, metadata, formularios y fórmulas configurables. El formatter EUR fijo pasa a infraestructura compartida porque CPA, CPC y CPM presentan exactamente la misma unidad y precisión.
