# Metriquora — Especificación de marca

Estado: identidad aprobada e integrada localmente, incluida la vista previa social. Este documento no autoriza todavía configuración de dominio ni deployment.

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

## Sistema de logo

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

### Entregables y ubicaciones

| Asset | Formato/criterio | Ubicación |
| --- | --- | --- |
| Logo horizontal | SVG, wordmark convertido a geometría, variantes para oscuro y monocroma | `public/brand/metriquora-logo-horizontal*.svg` |
| Isotipo | SVG cuadrado, variantes acid y monocroma | `public/brand/metriquora-mark*.svg` |
| Favicon | ICO con frames 16, 32 y 48 px derivados del estudio óptico | `src/app/favicon.ico` |
| Apple Touch Icon | PNG 180 × 180, fondo ink, isotipo acid y safe area | `src/app/apple-icon.png` |
| Identidad social | PNG 1200 × 630, texto legible y alto contraste | `public/brand/metriquora-og.png` |

Los cuatro SVG maestros, el favicon y el Apple Touch Icon se integraron en Phase 10.6E-2. Phase 10.6E-3 añade una única identidad social compartida por Open Graph y Twitter/X, sin crear variantes redundantes.

### Integración técnica

- El header usa `metriquora-logo-horizontal.svg` sobre su superficie oscura a 32 px de alto en desktop y 28 px en mobile, sin aumentar su altura establecida.
- El enlace conserva el nombre accesible único `Metriquora`; el `<img>` lleva `alt=""` para evitar un anuncio duplicado.
- Se usa `<img>` con `width` y `height` explícitos porque el SVG pesa 1.608 B, no necesita transformación raster ni `srcset`, y servirlo directamente evita una canalización de optimización sin beneficio. El componente permanece de servidor y no añade JavaScript.
- El footer conserva el wordmark textual y el tagline: repetir el horizontal a una altura menor reduciría su legibilidad y añadiría ruido sin una función nueva.
- Los previews, comparaciones y ZIP maestros no se sirven desde `public/`.

### Favicon y app icon

El favicon no reduce directamente el master de 128 px. Usa el estudio óptico conservado fuera de `public/` en `docs/brand/metriquora-favicon-16-study.svg`: trazo de 1,75 px, coordenadas alineadas a la cuadrícula y más aire en la Q. La geometría maestra no cambia. Sus frames de 16, 32 y 48 px combinan el símbolo acid con fondo `#0D0D0D` para conservar contraste en chrome de navegador claro y oscuro.

El Apple Touch Icon rasteriza el isotipo maestro a 132 × 132 dentro de un canvas opaco de 180 × 180, centrado sobre `#0D0D0D`. No se generan 192 ni 512 px porque el producto no declara manifest ni alcance PWA.

La generación es reproducible con `rsvg-convert` para rasterizar los SVG y ImageMagick para componer el fondo, agrupar los tres frames ICO y producir el PNG indexado:

```bash
rsvg-convert --width SIZE --height SIZE --background-color '#0D0D0D' --output favicon-SIZE.png docs/brand/metriquora-favicon-16-study.svg
magick favicon-16.png favicon-32.png favicon-48.png src/app/favicon.ico
rsvg-convert --width 132 --height 132 --output apple-mark.png public/brand/metriquora-mark.svg
magick -size 180x180 'xc:#0D0D0D' apple-mark.png -gravity center -composite -strip -colors 8 PNG8:src/app/apple-icon.png
```

`SIZE` se ejecuta con 16, 32 y 48. Pesos integrados: favicon 15.086 B; Apple Touch Icon 1.000 B; logo horizontal 1.608 B; horizontal mono 1.609 B; isotipo acid 445 B; isotipo mono 462 B. No se añadieron dependencias npm.

### Vista previa social

`public/brand/metriquora-og.png` mide 1200 × 630 y pesa 22.993 B. Usa únicamente ink `#0D0D0D`, acid `#C6FF00`, blanco y transparencias de blanco. La composición mantiene dentro del área segura el logo horizontal maestro, «Entiende los números detrás de tus campañas» y «Calculadoras de marketing y simulador de rentabilidad.». La trama, los nodos y las conexiones representan relaciones entre variables sin publicar resultados financieros ficticios.

La fuente reproducible vive en `docs/brand/metriquora-og-source.svg`. El texto usa la pila local aprobada y el logo no se redibuja: se rasteriza desde `public/brand/metriquora-logo-horizontal.svg` antes de componerlo. `librsvg` no incrusta de forma fiable el SVG externo en este entorno, por lo que el paso explícito de ImageMagick conserva el master como fuente de verdad:

```bash
rsvg-convert --width 1200 --height 630 --output /tmp/metriquora-og-base.png docs/brand/metriquora-og-source.svg
rsvg-convert --width 350 --height 82 --output /tmp/metriquora-og-logo.png public/brand/metriquora-logo-horizontal.svg
magick /tmp/metriquora-og-base.png /tmp/metriquora-og-logo.png -geometry +96+66 -composite -strip -colors 128 PNG8:public/brand/metriquora-og.png
```

El PNG final se validó visualmente a 1200 × 630 y reescalado a 600 × 315, 400 × 210 y 300 × 158. Conserva la jerarquía y no depende de tipografía remota, IA generativa ni dependencias npm.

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
