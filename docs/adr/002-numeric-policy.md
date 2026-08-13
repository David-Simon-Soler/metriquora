# ADR 002: Política numérica

- Estado: aceptado
- Fecha: 2026-08-13

## Contexto

Las calculadoras necesitan convenciones comunes sin acoplar el dominio a una moneda o al formato de la interfaz.

## Decisión

- Los porcentajes se representan como fracciones en dominio: `0.15` equivale a `15 %`.
- La futura UI podrá aceptar `15` y normalizarlo a `0.15` antes de invocar el dominio.
- El dominio recibe valores monetarios sin asumir EUR. EUR será el valor inicial de presentación.
- No se redondean resultados intermedios. El redondeo pertenece a la presentación.
- No se añade una librería decimal mientras no exista un caso demostrado que la necesite.
- El futuro parser español contemplará tanto `10,5` como `10.5`; no se implementa en Foundation.

## Consecuencias

Las funciones de dominio serán deterministas y neutrales a locale y moneda. Cada calculadora deberá documentar unidades, límites y precisión de salida. Si aparecen operaciones monetarias que no toleren coma flotante binaria, esta decisión se revisará con casos de prueba concretos.
