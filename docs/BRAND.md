# Metriquora — Especificación de marca

Estado: dirección aprobada para la siguiente fase de implementación. Este documento no autoriza todavía reemplazos en producción, assets finales ni configuración de dominio.

## Nombre y propósito

**Nombre definitivo:** Metriquora.

Metriquora es una suite gratuita de herramientas para calcular, analizar y comprender métricas y rentabilidad de marketing digital. Convierte fórmulas aisladas en una lectura conectada de adquisición, conversión, ingresos, margen y costes.

El nombre debe escribirse así:

- `Metriquora` en prosa, navegación, metadata y nombres de producto;
- `METRIQUORA` únicamente cuando actúe como wordmark o recurso gráfico;
- `metriquora.com` para el dominio, cuando Phase 11 lo active;
- no separar como «Metri Quora» ni abreviar públicamente como «MQ» salvo en el isotipo aprobado.

## Idea rectora

> Entiende los números detrás de tus campañas.

Es una dirección conceptual y tagline provisional, no una frase obligatoria en cada pantalla. La propuesta de apoyo es: calcular métricas, conectar resultados y comprender rentabilidad.

## Personalidad

- **Precisa:** muestra fórmulas, unidades y supuestos sin ambigüedad.
- **Analítica:** conecta variables y consecuencias, no solo entrega una cifra.
- **Rápida:** llega al cálculo sin fricción ni narrativa innecesaria.
- **Clara:** traduce conceptos técnicos sin infantilizarlos.
- **Tecnológica:** se expresa mediante sistema, datos y estructura, no clichés futuristas.
- **Confiable:** diferencia observación, estimación y métrica no aplicable.
- **Orientada a resultados:** ayuda a interpretar decisiones sin prometer rendimiento.

La marca no debe sentirse como blog SEO genérico, dashboard enterprise pesado, plantilla SaaS indiferenciada, web cripto, landing de animaciones o producto corporativo distante.

## Voz y tono

La voz es directa, sobria y didáctica. Habla en español natural, usa verbos de acción y explica el porqué de una cifra.

### Hacer

- «Calcula el coste medio de cada conversión».
- «Este resultado es una estimación basada en tus supuestos».
- «El ROAS no incorpora por sí solo margen ni costes adicionales».
- nombrar unidades, denominadores y límites;
- usar «puede», «estima» y «depende» cuando el contexto no permite certeza.

### Evitar

- «Revoluciona», «domina», «dispara» o superlativos sin evidencia;
- presentar una métrica alta o baja como buena sin contexto;
- jerga SaaS, financiera o publicitaria que no ayude a calcular;
- claims de exactitud, usuarios, ahorro, ratings o resultados no medidos;
- convertir el tagline provisional en repetición mecánica.

## Principios de marca

1. La utilidad demuestra la marca antes que la decoración.
2. Las métricas son protagonistas visuales y semánticas.
3. El contraste y la estructura comunican tecnología sin ruido.
4. El verde señala acción o información importante; no cubre la interfaz.
5. Una estimación siempre se reconoce como estimación.
6. La identidad nunca rompe accesibilidad, rendimiento o indexabilidad.

## Sistema de logo futuro

### Wordmark

`METRIQUORA` en mayúsculas como composición gráfica. Debe seguir siendo legible en una tinta, a tamaños pequeños y sobre superficies claras u oscuras. No se recreará con texto CSS como sustituto definitivo de un asset aprobado.

### Isotipo

Monograma geométrico basado en `M + Q`, simple y reconocible por silueta. Debe funcionar:

- en monocromo;
- verde ácido sobre negro;
- negro sobre claro;
- a tamaño de favicon;
- sin gradientes, sombras o detalle fino.

No incluir barras ascendentes, velas bursátiles, monedas, flechas de crecimiento, órbitas, cerebros de IA ni otros clichés SaaS/data.

### Entregables y ubicaciones previstas

| Asset futuro | Formato/criterio | Ubicación propuesta |
| --- | --- | --- |
| Logo horizontal | SVG optimizado, wordmark + isotipo, variantes clara/oscura/monocroma | `public/brand/metriquora-logo-*.svg` |
| Isotipo | SVG optimizado, viewBox cuadrado y sin texto | `public/brand/metriquora-mark-*.svg` |
| Favicon | ICO y/o SVG probado en 16, 32 y 48 px | `src/app/favicon.ico` o `src/app/icon.svg` |
| App icon | PNG cuadrado con safe area, tamaños definidos al producirlo | `src/app/apple-icon.png` y assets de manifest solo si existe PWA |
| Identidad social | 1200 × 630, texto legible y alto contraste | `src/app/opengraph-image.png` |

No se ha creado ninguno de estos assets. Antes de incorporarlos se deben aprobar geometría, licencia/titularidad, tamaños, peso, contraste, variantes y comportamiento en fondos reales.

## Paleta base

| Rol de marca | Valor | Uso permitido |
| --- | --- | --- |
| Verde ácido | `#C6FF00` | Acento, acción, foco compuesto, indicador o dato puntual |
| Negro profundo | `#0D0D0D` | Hero oscuro, resultado principal, texto de máximo contraste |
| Gris carbón | `#1A1A1A` | Superficie oscura secundaria |
| Gris claro | `#F2F2F2` | Canvas claro y separación de secciones |
| Blanco | `#FFFFFF` | Superficie de herramientas y texto inverso |

Distribución orientativa: 80 % superficies/neutros, 15 % negro/carbón y 5 % verde. No es una fórmula de píxeles, sino un control para impedir que el acento se convierta en fondo dominante.

### Contraste medido

Ratios calculados con la fórmula WCAG de luminancia relativa:

| Combinación | Ratio | Decisión |
| --- | ---: | --- |
| Verde ácido / negro profundo | 16,39:1 | Apta para texto y controles |
| Verde ácido / gris carbón | 14,67:1 | Apta para texto y controles |
| Negro profundo / blanco | 19,44:1 | Apta |
| Gris carbón / blanco | 17,40:1 | Apta |
| Negro profundo / gris claro | 17,36:1 | Apta |
| Verde ácido / blanco | 1,19:1 | No apta para texto ni iconos informativos |
| Verde ácido / gris claro | 1,06:1 | No apta |
| Blanco / verde ácido | 1,19:1 | No apta; CTAs verdes llevarán texto negro |
| Negro profundo / gris carbón | 1,12:1 | No apta como combinación de texto; superficies necesitan otro límite visual |

El verde no representa por sí solo éxito. Error, advertencia, éxito y foco conservarán tokens semánticos distintos y mensajes textuales.

## Tokens futuros

La implementación mapeará la paleta a roles, no a componentes: `brand-accent`, `canvas`, `surface`, `surface-inverse`, `text`, `text-muted`, `text-inverse`, `action`, `action-text`, `border`, `focus`, `success`, `warning` y `danger`. Los nombres exactos se reconciliarán con los tokens existentes antes de cambiar CSS.

No se usarán hexadecimales directamente en componentes. Los tonos auxiliares todavía no están aprobados: se elegirán con prototipos y contraste medido, no interpolando colores de forma automática.

## Restricciones

- Sin dark mode global en la primera implementación.
- Sin gradientes como requisito de identidad.
- Sin logo generado automáticamente ni SVG provisional presentado como definitivo.
- Sin fotografía de stock, dashboards ficticios, métricas de usuarios o social proof inventado.
- Sin copiar layouts, assets, código o ilustraciones de referencias.
- Sin configurar todavía `metriquora.com`, DNS, `SITE_URL`, canonical, sitemap o deployment.
