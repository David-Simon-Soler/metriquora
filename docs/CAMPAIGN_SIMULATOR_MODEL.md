# MarketingCalc — Modelo del Campaign Profitability Simulator

## 1. Objetivo del simulador

El Campaign Profitability Simulator estima la economía de una campaña antes de ejecutarla o al explorar un escenario. Conecta adquisición, conversión, ingresos, margen y costes mediante una única cadena causal. No reconcilia datos históricos ni garantiza resultados futuros.

El modelo responde una pregunta concreta: dado un gasto y un coste por clic esperados, ¿qué clics, conversiones, ingresos y beneficio cabe esperar bajo unos supuestos explícitos de conversión, ticket y margen?

## 2. Modelo causal

El modelo MVP es **cost-driven**. Sus seis inputs son la única fuente de verdad:

```text
adSpend + cpc
       └──> clicks
              + conversionRate
              └──> expectedConversions
                         + averageOrderValue
                         └──> revenue
                                  + grossMargin
                                  └──> grossProfit

adSpend + additionalCosts ──> totalCosts
grossProfit - totalCosts ────> profit

revenue + adSpend ───────────> ROAS
adSpend + expectedConversions ─> CPA
profit + totalCosts ─────────> ROI
adSpend + additionalCosts + grossMargin ─> break-even ROAS
```

Una variable derivada nunca es un input dentro de este modo. No existe solver universal, reconciliación automática ni precedencia oculta entre fórmulas incompatibles.

## 3. Inputs primarios del MVP

| Input | Significado | Unidad interna | Condición |
| --- | --- | --- | --- |
| `adSpend` | inversión publicitaria del escenario | importe monetario neutral a moneda | finito y `>= 0` |
| `cpc` | coste esperado por clic | importe monetario por clic | finito y `> 0` |
| `conversionRate` | proporción esperada de clics que convierten | fracción; `0.05` es 5 % | finita y entre `0` y `1` |
| `averageOrderValue` | ingreso medio atribuible por conversión | importe monetario por conversión | finito y `>= 0` |
| `grossMargin` | proporción de ingresos que queda tras el coste directo del bien o servicio | fracción; `0.40` es 40 % | finita y entre `0` y `1` |
| `additionalCosts` | costes directamente asociados al escenario, distintos de la inversión publicitaria | importe monetario | finito y `>= 0` |

Todos los importes deben usar la misma moneda. El dominio no asume EUR; la futura presentación española sí podrá mostrar EUR.

`grossMargin` no es beneficio final: representa la fracción de ingresos disponible después del coste directo del bien o servicio. Por ejemplo, 10.000 € de ingresos con margen del 40 % producen 4.000 € de beneficio bruto antes de restar inversión y costes adicionales.

`additionalCosts` puede incluir creatividades, agencia, herramientas y otros costes variables o directos del escenario. No pretende representar toda la contabilidad de una empresa. La futura UI deberá declarar el alcance para evitar omitir costes relevantes o contar dos veces partidas ya absorbidas por el margen bruto.

## 4. Variables derivadas

En orden causal:

1. `clicks`: clics esperados adquiridos con la inversión y el CPC.
2. `expectedConversions`: conversiones esperadas a partir de los clics.
3. `revenue`: ingresos atribuibles esperados.
4. `grossProfit`: parte de los ingresos que queda al aplicar el margen bruto.
5. `totalCosts`: inversión publicitaria más costes adicionales.
6. `profit`: beneficio estimado después del margen bruto y de los costes del escenario.

No son campos editables en el modo MVP.

## 5. Outputs

El resultado expone las seis variables derivadas y cuatro ratios:

- `roas`: ingresos atribuibles por unidad de inversión publicitaria;
- `cpa`: inversión publicitaria por conversión esperada;
- `roi`: beneficio por unidad de coste total del escenario;
- `breakEvenRoas`: ROAS mínimo para que el beneficio sea cero con el gasto, margen y costes actuales.

ROAS, CPA, ROI y break-even ROAS son métricas discriminadas: están `defined` con un valor finito o `notApplicable` con una razón tipada. La indisponibilidad de una métrica no invalida el resto del escenario.

## 6. Unidades

| Variable | Unidad |
| --- | --- |
| `clicks` | clics esperados, continuos |
| `expectedConversions` | conversiones esperadas, continuas |
| `revenue`, `grossProfit`, `totalCosts`, `profit` | importe monetario |
| `roas`, `breakEvenRoas` | ratio adimensional, presentado como múltiplo `x` |
| `cpa` | importe monetario por conversión esperada |
| `roi` | fracción adimensional, presentada normalmente como porcentaje |

## 7. Invariantes

Los invariantes de entrada son:

- `adSpend >= 0`;
- `cpc > 0`;
- `0 <= conversionRate <= 1`;
- `averageOrderValue >= 0`;
- `0 <= grossMargin <= 1`;
- `additionalCosts >= 0`;
- todos los inputs son números finitos;
- todos los importes pertenecen a la misma moneda y al mismo alcance temporal/escenario.

Los invariantes derivados son:

- `clicks`, `expectedConversions`, `revenue`, `grossProfit` y `totalCosts` son no negativos;
- `profit` puede ser negativo, cero o positivo;
- no se redondea ningún valor durante el cálculo;
- ningún resultado exitoso contiene `NaN` o infinito;
- un resultado positivo que colapse a cero por underflow se rechaza como fuera del rango numérico fiable de JavaScript.

## 8. Fórmulas

Con `A = adSpend`, `CPC = cpc`, `CR = conversionRate`, `V = averageOrderValue`, `M = grossMargin` y `K = additionalCosts`:

```text
clicks              = A / CPC
expectedConversions = clicks × CR
revenue             = expectedConversions × V
grossProfit         = revenue × M
totalCosts          = A + K
profit              = grossProfit - totalCosts
roas                = revenue / A
cpa                 = A / expectedConversions
roi                  = profit / totalCosts
breakEvenRoas       = totalCosts / (A × M)
```

La definición exacta de ROI es:

```text
ROI = (grossProfit - totalCosts) / totalCosts
```

No se utiliza `(revenue - adSpend) / adSpend`: ignora el margen, los costes adicionales y cambia el denominador económico.

## 9. Métricas indefinidas

| Métrica | Condición | Representación | Motivo |
| --- | --- | --- | --- |
| ROAS | `adSpend = 0` | `notApplicable: AD_SPEND_ZERO` | no existe inversión sobre la que dividir |
| CPA | `expectedConversions = 0` | `notApplicable: EXPECTED_CONVERSIONS_ZERO` | no existe conversión esperada a la que asignar coste |
| ROI | `totalCosts = 0` | `notApplicable: TOTAL_COSTS_ZERO` | no existe inversión total sobre la que medir retorno |
| break-even ROAS | `adSpend = 0` | `notApplicable: AD_SPEND_ZERO` | ROAS no está definido sin gasto publicitario |
| break-even ROAS | `grossMargin = 0` con gasto | `notApplicable: GROSS_MARGIN_ZERO` | ningún ROAS finito genera beneficio bruto para cubrir costes |

No se sustituyen por `0`, `Infinity`, `NaN` ni un número centinela. Por contraste, ROAS igual a cero sí es válido cuando `adSpend > 0` y `revenue = 0`; ROI igual a `-1` sí es válido cuando hay costes y beneficio bruto cero.

## 10. Escenario canónico

Inputs:

```text
adSpend          = 1.000 €
cpc              = 0,50 € / clic
conversionRate   = 0,05 (5 %)
averageOrderValue = 50 € / conversión
grossMargin      = 0,40 (40 %)
additionalCosts  = 200 €
```

Cálculo manual, sin redondeos intermedios:

```text
clicks              = 1.000 / 0,50 = 2.000
expectedConversions = 2.000 × 0,05 = 100
revenue             = 100 × 50 = 5.000 €
grossProfit         = 5.000 × 0,40 = 2.000 €
totalCosts          = 1.000 + 200 = 1.200 €
profit              = 2.000 - 1.200 = 800 €
ROAS                = 5.000 / 1.000 = 5x
CPA                 = 1.000 / 100 = 10 €
ROI                 = 800 / 1.200 = 0,666666… = 66,6666… %
break-even ROAS     = 1.200 / (1.000 × 0,40) = 3x
```

El dominio usa este escenario como test de referencia.

## 11. Escenarios límite

Todos parten del escenario canónico y solo cambian las columnas indicadas.

| Escenario | Cambio | Revenue | Gross profit | Total costs | Profit | ROAS | CPA | ROI | Break-even ROAS |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A — rentable | ninguno | 5.000 € | 2.000 € | 1.200 € | 800 € | 5x | 10 € | 66,666… % | 3x |
| B — break-even | AOV = 30 € | 3.000 € | 1.200 € | 1.200 € | 0 € | 3x | 10 € | 0 % | 3x |
| C — no rentable | AOV = 20 € | 2.000 € | 800 € | 1.200 € | -400 € | 2x | 10 € | -33,333… % | 3x |
| D — CR 0 | `conversionRate = 0` | 0 € | 0 € | 1.200 € | -1.200 € | 0x | no aplicable | -100 % | 3x |
| E — sin inversión | `adSpend = 0` | 0 € | 0 € | 200 € | -200 € | no aplicable | no aplicable | -100 % | no aplicable |
| F — margen 0 | `grossMargin = 0` | 5.000 € | 0 € | 1.200 € | -1.200 € | 5x | 10 € | -100 % | no aplicable |
| G — margen 100 % | `grossMargin = 1` | 5.000 € | 5.000 € | 1.200 € | 3.800 € | 5x | 10 € | 316,666… % | 1,2x |

Si tanto `adSpend` como `additionalCosts` son cero, `profit = 0` pero ROI no es aplicable. Si `additionalCosts = 0` y el margen es 40 %, el break-even ROAS clásico es `2,5x`.

## 12. Break-even

El equilibrio exige `profit = 0`:

```text
revenue × grossMargin = adSpend + additionalCosts
```

Como `ROAS = revenue / adSpend`, para `adSpend > 0` y `grossMargin > 0`:

```text
breakEvenROAS
  = (adSpend + additionalCosts) / (adSpend × grossMargin)
  = (1 + additionalCosts / adSpend) / grossMargin
```

Cuando `additionalCosts = 0`, se reduce a `1 / grossMargin`. Con costes adicionales, el umbral depende del importe de gasto: no puede calcularse solo a partir del margen.

## 13. Variables redundantes

| Variable | Clasificación para MVP | Razón |
| --- | --- | --- |
| `adSpend` | input primario elegido | inicia la rama de adquisición y la de costes |
| `cpc` | input primario elegido | junto con inversión determina clics |
| `conversionRate` | input primario elegido | determina conversiones esperadas desde clics |
| `averageOrderValue` | input primario elegido | determina ingresos desde conversiones |
| `grossMargin` | input primario elegido | separa ingresos de beneficio bruto |
| `additionalCosts` | input primario elegido | completa el coste económico del escenario |
| `impressions` | solo en un modo funnel-driven futuro | sería otra fuente para el volumen de tráfico |
| `CPM` | solo en un modo funnel-driven futuro | con gasto determina impresiones y compite con CPC |
| `CTR` | solo en un modo funnel-driven futuro | con impresiones determina clics y compite con gasto/CPC |
| `clicks` | variable derivada | `adSpend / cpc` |
| `conversions` | variable derivada continua | `clicks × conversionRate` |
| `revenue` | variable derivada y output | conversiones esperadas por AOV |
| `CPA` | output | gasto por conversiones esperadas |
| `ROAS` | output | ingresos por gasto publicitario |

Pedir impresiones, CTR, clics, CPC y gasto simultáneamente introduciría dos o más caminos hacia clics. Pedir conversiones, CPA, ROAS o ingresos añadiría fuentes alternativas para variables que el modelo ya deriva.

## 14. Alternativas descartadas

- **Todos los campos editables:** permite escenarios contradictorios y oculta qué dato prevalece.
- **Solver algebraico universal:** aumenta mucho la complejidad, genera múltiples soluciones y dificulta explicar errores.
- **Reconciliación o promedio automático:** inventa un valor sin fundamento causal.
- **Modelo funnel-driven como MVP:** es válido, pero exige impresiones, CPM y CTR; añade supuestos antes de validar el flujo de rentabilidad más corto.
- **Conversiones enteras:** apropiado para datos históricos observados, pero incorrecto para valores esperados predictivos.
- **Beneficio igual a revenue menos adSpend:** trata los ingresos como si fueran margen disponible e ignora costes adicionales.
- **ROI basado solo en adSpend:** no representa la inversión total definida para este escenario.

## 15. Posibles modos futuros

Arquitectónicamente pueden existir modos separados, cada uno con inputs y cadena propios pero con outputs económicos compatibles:

- **Cost-driven (MVP):** gasto + CPC → clics.
- **Funnel-driven:** gasto + CPM → impresiones; impresiones + CTR → clics.
- **Historical/reconciliation:** podría recibir conteos observados para auditar una campaña, con reglas explícitas de incoherencia. No debe reutilizar silenciosamente el contrato predictivo.

Un selector futuro debe cambiar el conjunto completo de inputs primarios. No debe mezclar ramas ni conservar valores derivados como si fueran inputs.

## 16. Modelo recomendado para MVP

Se recomienda el modelo cost-driven propuesto: `adSpend`, `cpc`, `conversionRate`, `averageOrderValue`, `grossMargin` y `additionalCosts`.

Es el camino causal más corto que conserva las variables económicas esenciales, evita redundancia y usa conceptos ya cubiertos por las calculadoras públicas. Su principal límite es que no explica alcance, impresiones, CPM ni CTR; esos datos pertenecen a un modo funnel-driven posterior, no a campos opcionales del mismo formulario.

Las calculadoras públicas existentes siguen siendo históricas: sus clics, impresiones y conversiones son conteos enteros observados. El simulador es predictivo: clics y conversiones son valores esperados continuos y nunca se redondean durante el cálculo. La futura UI podrá redondear únicamente su presentación y deberá etiquetarlos como estimaciones.
