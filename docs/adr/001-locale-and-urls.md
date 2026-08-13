# ADR 001: Locale inicial y URLs

- Estado: aceptado
- Fecha: 2026-08-13

## Contexto

MarketingCalc comienza en español para España y debe poder añadir idiomas sin migrar todas las rutas públicas.

## Decisión

La primera ruta pública es `/es`. La raíz `/` redirige en servidor a `/es`. Las futuras herramientas seguirán el patrón `/es/{slug}`, comenzando en una fase posterior con `/es/roas-calculator`.

Solo existe el locale `es` en esta fase. El documento raíz declara `lang="es"`. No se añade middleware/proxy ni una librería de internacionalización hasta que exista un segundo idioma.

## Consecuencias

- Las URLs nacen preparadas para locales adicionales.
- La raíz no duplica contenido.
- Añadir otro idioma requerirá resolver el atributo `lang` por locale y la estrategia `hreflang`, pero no migrar las URLs españolas.
- No se configuran canonical, sitemap ni `metadataBase` hasta disponer de un host definitivo.
