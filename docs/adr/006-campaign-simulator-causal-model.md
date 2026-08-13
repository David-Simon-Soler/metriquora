# ADR 006: Modelo causal del Campaign Profitability Simulator

- Estado: aceptado
- Fecha: 2026-08-13

## Contexto

Gasto, CPC, impresiones, CTR, clics, conversiones, CPA, ingresos y ROAS pueden describir las mismas variables por caminos distintos. Admitirlos a la vez produciría escenarios contradictorios y una precedencia implícita.

## Decisión

El MVP usará un único modelo cost-driven con seis inputs primarios: inversión publicitaria, CPC, tasa de conversión, ticket medio, margen bruto y costes adicionales. Derivará clics, conversiones esperadas, ingresos, beneficio bruto, costes totales y beneficio; ROAS, CPA, ROI y break-even ROAS serán outputs.

Los conteos derivados son valores esperados continuos y no se redondean durante el cálculo. ROI se define como `profit / totalCosts`, donde `profit = revenue × grossMargin - (adSpend + additionalCosts)`. Una métrica con denominador cero se representa mediante un estado discriminado `notApplicable`, nunca como cero, infinito o `NaN`.

El contrato completo, las fórmulas y los casos límite se documentan en [`CAMPAIGN_SIMULATOR_MODEL.md`](../CAMPAIGN_SIMULATOR_MODEL.md).

## Alternativas descartadas

- todos los campos editables con precedencia o reconciliación automática;
- solver algebraico universal;
- combinar en el MVP los modelos cost-driven y funnel-driven;
- redondear conversiones esperadas a eventos enteros.

## Consecuencias

- Cada variable tiene una sola fuente causal en el modo MVP.
- Impresiones, CPM y CTR quedan para un modo funnel-driven separado.
- Los resultados económicos incorporan margen y costes adicionales.
- La UI futura deberá explicar estimación, unidades y métricas no aplicables.
- Cambiar los inputs causales o la definición de ROI exige revisar este ADR y el documento del modelo.
