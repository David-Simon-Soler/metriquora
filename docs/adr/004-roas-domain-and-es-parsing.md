# ADR 004: Dominio ROAS y parseo numérico español

- Estado: aceptado
- Fecha: 2026-08-13

## Contexto

El primer cálculo debe ser determinista y aceptar formatos habituales en España sin convertir entradas ambiguas de forma silenciosa.

## Decisión

- El dominio recibe números ya normalizados y calcula `ingresos atribuibles / inversión publicitaria`.
- La inversión debe ser finita y mayor que cero; los ingresos deben ser finitos y no negativos.
- No hay redondeo intermedio. La presentación muestra dos decimales y la equivalencia porcentual.
- La UI conserva el texto, el parser lo normaliza, la validación protege el dominio y los formateadores localizan la salida. Ninguna capa reimplementa responsabilidades de otra.
- Se aceptan `1000`, `1000.5`, `1000,5`, `1.000,50` y `1 000,50`.
- Un punto con grupos de tres cifras se interpreta como agrupador: `1.000` es mil. Una coma siempre es decimal: `1,000` es uno.
- Si aparecen ambos separadores, solo se acepta el orden español (`1.000,50`). El formato estadounidense mixto (`1,000.50`) se rechaza.
- Los espacios solo se aceptan como agrupadores consistentes de miles.

## Consecuencias

La política es explícita, estable y comprobable sin React. Las entradas negativas llegan al dominio para obtener errores semánticos. Si se añaden locales, cada uno necesitará una política de parseo independiente en el límite de presentación.
