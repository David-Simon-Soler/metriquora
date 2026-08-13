# Metriquora — Bases del sistema visual

## Alcance

Este documento define principios y reglas iniciales. No especifica componentes finales, pantallas ni una identidad de marca cerrada. Los valores concretos deberán comprobarse con prototipos y tests de accesibilidad.

**Dirección aprobada posterior a Phase 10:** el nombre definitivo será Metriquora. `BRAND.md` y `VISUAL_DIRECTION.md` especifican la identidad. Phase 10.6A implementa su foundation visual sin cambiar todavía la marca visible, el contenido, las rutas ni las superficies completas de homepage y herramientas. Los tokens Phase 2 se conservan más abajo como registro del sistema anterior.

## Foundation implementada — Phase 10.6A

### Tokens semánticos vigentes

La fuente de verdad está en `globals.css`. La paleta se expresa mediante roles y mantiene los alias `background`, `surface-muted`, `primary`, `primary-hover`, `primary-foreground` y `accent` únicamente como puente para las superficies que se migrarán en subfases posteriores.

| Token | Valor | Rol |
| --- | --- | --- |
| `page-background` | `#F2F2F2` | Canvas global claro |
| `surface` | `#FFFFFF` | Formularios, cards y contenido |
| `surface-subtle` | `#F2F2F2` | Separación y estados secundarios |
| `surface-inverse` | `#0D0D0D` | Shell y futuras superficies de resultado |
| `foreground` | `#0D0D0D` | Texto principal |
| `foreground-muted` | `#545454` | Texto secundario; 7,57:1 sobre blanco |
| `foreground-inverse` | `#FFFFFF` | Texto sobre negro/carbón |
| `foreground-inverse-muted` | `#C8C8C8` | Texto secundario sobre negro |
| `border` | `#D4D4D0` | Separación discreta |
| `border-strong` | `#757570` | Límites de controles y cards |
| `brand` | `#C6FF00` | Acción y acento, siempre con foreground oscuro |
| `brand-foreground` | `#0D0D0D` | Texto e iconos sobre brand |
| `focus` | `#526800` | Outline accesible sobre claro; 6,29:1 sobre blanco |
| `success` | `#176B45` | Estado favorable con explicación textual |
| `warning` | `#795200` | Precaución con explicación textual |
| `danger` | `#A83232` | Error con mensaje asociado |

El verde ácido no se usa para texto esencial sobre blanco. Los estados de métrica conservan número, etiqueta e interpretación y usan el color como refuerzo en el borde, no como único significado.

### Tipografía

DM Sans se evaluó con `next/font/google`, subset latino, variable upright y `display: swap`. El build restringido no pudo obtener `fonts.googleapis.com`; un segundo intento autorizado tampoco generó un artefacto reproducible porque Turbopack no pudo crear su proceso interno. La integración se retiró: se mantiene una sola pila `Arial, Helvetica, ui-sans-serif, system-ui, sans-serif`, sin solicitudes externas ni bytes de fuente nuevos.

La condición para retomar DM Sans es disponer del WOFF2 variable latino desde una fuente oficial, con licencia/procedencia verificadas, o de un entorno de build reproducible que permita a `next/font/google` autoalojarlo. Debe seguir dentro del presupuesto de 100 KB. Métricas, resultados e inputs numéricos conservan `font-variant-numeric: tabular-nums`; no se introduce monospace.

### Shell, primitivas y geometría

- Header y footer usan `surface-inverse` y permanecen compactos. El header muestra el logo horizontal aprobado con dimensiones explícitas; el footer conserva el wordmark textual para no repetir un logo demasiado pequeño.
- `Button` usa brand acid con texto ink, borde y sombra de alto contraste, control mínimo de 48 px y disabled inequívoco.
- `Field` conserva HTML y asociaciones accesibles; añade focus compuesto mediante outline de contraste y halo de marca, error separado y affixes subordinados.
- `Metric` prioriza label, número tabular, unidad e interpretación mediante peso y ritmo. Un borde semántico de 4 px refuerza el tono sin recolorear el dato ni depender solo del color.
- Las clases `data-geometry`, `data-grid`, `data-line`, `data-node`, `data-shape` y `data-connection` forman un vocabulario CSS decorativo y reutilizable. No contienen significado, logo, ilustración ni JavaScript; sus consumidores deberán ocultar decoración a tecnologías de asistencia.
- Las transiciones duran 180 ms y se limitan a hover/focus. `prefers-reduced-motion: reduce` neutraliza transiciones y scroll suave no esenciales.

## Homepage implementada — Phase 10.6B

`/es` utiliza cuatro bloques: hero oscuro, simulador destacado, catálogo de seis calculadoras y relación entre métricas. La composición es HTML/CSS server-rendered, sin imágenes, SVG, fuentes o JavaScript cliente nuevos. El hero representa un escenario conceptual mediante ROAS, ROI y CPA dentro de un bloque `aria-hidden`; la propuesta y la relación entre datos existen también como texto accesible.

El shell muestra el logo horizontal aprobado y navegación real hacia calculadoras y simulador. El SVG se sirve directamente mediante `<img>` sin convertir el header en Client Component. En 320 px la navegación puede ocupar una segunda línea; desde 375 px permanece compacta en una línea.

La metadata global, el `siteName` y los datos estructurados de las herramientas usan Metriquora desde Phase 10.6D. La identidad social queda integrada en Phase 10.6E-3; dominio, canonical y sitemap siguen aplazados hasta Phase 11.

## Identidad integrada — Phase 10.6E-2

Los cuatro masters viven en `public/brand/`; ningún preview, estudio o archivo de comparación se publica. `src/app/favicon.ico` y `src/app/apple-icon.png` usan las convenciones file-based de Next.js, por lo que el layout no declara manualmente iconos. El favicon contiene 16, 32 y 48 px y deriva de una variante óptica no pública; el Apple Touch Icon mide 180 px y deriva del isotipo maestro.

El logo del header mide 32 px en desktop y 28 px hasta 480 px. Mantiene su ratio intrínseco, carga sin salto de layout y su enlace tiene un único nombre accesible. La integración añade sólo reglas CSS de tamaño, sin JavaScript, dependencias, manifest, imagen Open Graph o metadata absoluta.

Medición Webpack frente al baseline de Phase 10.6D: el chunk específico del simulador permanece en 17.636 B raw / 4.971 B gzip; el CSS global pasa de 36.563 B raw / 7.011 B gzip a 36.522 B raw / 7.008 B gzip. El impacto cliente es 0 B de JavaScript y −3 B gzip de CSS.

## Identidad social integrada — Phase 10.6E-3

La preview 1200 × 630 reutiliza el logo horizontal maestro y el vocabulario de geometría de datos: fondo ink, contraste blanco, acento acid limitado y relaciones mediante líneas y nodos. La jerarquía funciona también a 600, 400 y 300 px de ancho, con márgenes de 96 px en el lienzo original y sin elementos esenciales cerca del recorte.

El raster público pesa 22.993 B, muy por debajo del objetivo de 150 KB. No altera CSS ni componentes y añade 0 B de JavaScript y 0 B de CSS al cliente. La metadata utiliza una sola imagen para Open Graph y Twitter/X; `summary_large_image` define el formato de tarjeta.

## Principios visuales

1. **La herramienta es el foco.** El formulario y el resultado aparecen pronto y dominan la jerarquía.
2. **Claridad antes que decoración.** Cada color, borde o icono comunica estructura, estado o acción.
3. **Densidad útil.** En móvil se evita tanto el amontonamiento como el espacio que obliga a desplazarse sin motivo.
4. **Confianza y transparencia.** Fórmula, unidades y supuestos son fáciles de localizar.
5. **Consistencia funcional.** La misma clase de dato, acción o estado se presenta igual en todas las calculadoras.
6. **Accesibilidad por defecto.** Color, movimiento, tamaño y navegación se diseñan para diversidad de usuarios y dispositivos.
7. **Rendimiento visible.** Sin animaciones pesadas, fondos costosos ni dependencias visuales innecesarias.

## Jerarquía

La jerarquía de una herramienta debe distinguir:

- identidad y navegación global discretas;
- título y propósito de la calculadora;
- inputs requeridos y sus unidades;
- acción principal o actualización del cálculo;
- resultado primario destacado;
- métricas derivadas secundarias;
- errores, advertencias y supuestos;
- fórmula, ejemplo y contenido educativo;
- herramientas relacionadas y navegación secundaria.

Solo un elemento debe competir como resultado principal. Tamaño, peso, espacio y contraste deben establecer jerarquía antes que el uso de múltiples colores.

## Spacing y layout

- Usar una escala coherente basada inicialmente en múltiplos de 4 px, expresada como tokens semánticos.
- Separación interna pequeña para label, ayuda e input; mayor entre grupos y secciones.
- Contenido editorial con ancho de lectura controlado; herramienta con ancho suficiente para campos y resultados.
- Ritmo vertical estable entre headings, párrafos, listas y ejemplos.
- Áreas táctiles de al menos 44 × 44 CSS px cuando sea aplicable.
- No depender de valores arbitrarios repetidos; las excepciones deben ser intencionales.

La escala final se validará en pantallas pequeñas antes de ampliarla a escritorio.

## Tipografía

- Una familia sans serif legible y de carga eficiente para interfaz y contenido.
- Fuente monoespaciada solo si mejora la lectura de fórmulas o valores, no como decoración general.
- Escala tipográfica contenida con estilos semánticos para display, headings, body, labels, ayudas y datos.
- Texto base cómodo en móvil, recomendado en torno a 16 px; evitar inputs con texto menor que 16 px.
- Altura de línea generosa en contenido y más compacta en resultados cortos.
- Números tabulares para columnas o resultados que cambian, si la fuente los soporta.
- No comunicar jerarquía únicamente con mayúsculas o peso ligero de bajo contraste.

La elección exacta de familia se pospone hasta conocer identidad y presupuesto de rendimiento.

## Color

Aunque no se solicita una paleta final, se definen roles semánticos:

- fondo, superficie y superficie elevada;
- texto principal, secundario y atenuado;
- borde y foco;
- acción primaria y texto sobre acción;
- éxito/resultado favorable;
- advertencia;
- error;
- información neutral;
- color de gráfico por serie.

«Favorable» no siempre significa número positivo: un CPA menor puede ser mejor. El dominio decide el significado y la UI lo explica; el color nunca será el único canal.

## Cards

- Agrupan una unidad conceptual, no cada fragmento de contenido.
- Usan borde, superficie o sombra con moderación; no todos a la vez.
- Mantienen padding y radios consistentes mediante tokens.
- La card de la herramienta y la del resultado pueden tener mayor prominencia que contenido secundario.
- Cards completas solo serán clicables si la semántica y el foco son inequívocos.
- Evitar anidar cards de forma profunda.

## Formularios

- Un `label` visible y persistente por control.
- Indicar unidad junto al control sin incorporarla al valor editable.
- Ayuda breve antes del error; ejemplos de formato cuando eviten dudas.
- Campos requeridos identificados de forma coherente; en calculadoras pequeñas puede declararse «todos los campos son obligatorios».
- Orden lógico, una columna en móvil y agrupación solo cuando reduzca carga cognitiva.
- No borrar entradas ni resultados útiles tras un error.
- Validar en un momento que ayude: no mostrar error agresivo mientras el usuario aún está escribiendo.
- Acción primaria clara si el cálculo no es instantáneo; si lo es, explicar cuándo se actualiza.

## Inputs numéricos

- Aceptar la realidad del locale: coma/punto decimal y separadores se diseñarán y probarán expresamente.
- Mostrar moneda, porcentaje, periodo o unidad de manera inequívoca.
- No usar placeholders como sustituto de labels.
- Evitar controles `+/-`, sliders o selectores complejos salvo que mejoren la tarea.
- No impedir pegar valores; normalizar con mensajes claros.
- Estados: vacío, activo, completado, inválido y deshabilitado, todos distinguibles.
- El foco debe ser visible con teclado y no depender solo del color.
- En móvil, sugerir teclado apropiado sin perjudicar tecnologías de asistencia.

## Resultados

- Un resultado principal con etiqueta, valor, unidad y precisión razonable.
- No mostrar `NaN`, `Infinity`, `-0` ni decimales espurios.
- Distinguir datos introducidos, derivados y estimados.
- Incluir una frase breve de interpretación y supuestos relevantes.
- Mostrar fórmula o desglose cuando ayude a verificar el cálculo.
- Los cambios deben anunciarse a lectores de pantalla de forma controlada; evitar anuncios por cada tecla si resultan intrusivos.
- Permitir copiar o compartir solo en una fase posterior si existe una necesidad validada.

El color favorable/desfavorable requiere umbrales fundamentados. En ausencia de contexto, el resultado será neutral.

## Gráficos

No son parte de las primeras calculadoras salvo que aporten comprensión real. Para el simulador:

- elegir el gráfico según la pregunta, no por atractivo visual;
- ofrecer título, unidades, leyenda y texto/tablas equivalentes;
- no depender de hover; debe funcionar con táctil y teclado;
- limitar series y colores;
- usar paletas distinguibles con deficiencias de visión del color;
- mantener etiquetas legibles y evitar ejes truncados engañosos;
- cargar la librería solo donde sea necesaria;
- respetar reducción de movimiento.

## Responsive

Enfoque mobile-first:

- flujo principal en una columna;
- formulario antes del resultado o resultado persistente solo si no tapa contenido ni teclado;
- sin scroll horizontal para la tarea principal;
- tablas con alternativa o transformación útil en pantallas estrechas;
- navegación compacta pero accesible;
- contenido secundario después de la herramienta;
- en escritorio, formulario y resultado pueden convivir en dos columnas si la lectura y el orden de foco se conservan.

Los breakpoints responden al contenido, no a modelos concretos de dispositivo. Se probarán anchuras pequeñas, zoom alto, orientación horizontal y texto ampliado.

## Accesibilidad

Objetivo mínimo: WCAG 2.2 nivel AA en las rutas principales.

- HTML semántico y orden de headings coherente;
- navegación completa por teclado y foco visible;
- contraste AA para texto y controles, incluidos estados;
- nombres, descripciones y errores programáticamente asociados;
- no depender solo de color, posición, forma o animación;
- zoom al 200 % y reflow sin pérdida funcional;
- touch targets adecuados;
- `prefers-reduced-motion` respetado;
- mensajes dinámicos medidos para no saturar lectores de pantalla;
- tests automatizados más pruebas manuales con teclado y tecnologías de asistencia.

## Estrategia light/dark

- Construir desde el inicio con tokens semánticos que permitan dos temas, evitando colores directos en componentes.
- El lanzamiento puede ofrecer solo tema claro si el tema oscuro no está completamente probado.
- Si ambos existen: opción sistema/claro/oscuro, preferencia persistida localmente y sin flash perceptible.
- Validar contraste, estados, gráficos, sombras, focus y contenido de terceros en ambos temas.
- Dark mode no es invertir colores: superficies y colores semánticos requieren valores propios.

**Decisión para el MVP:** implementar únicamente tema claro, con tokens semánticos que permitan evaluar un tema oscuro en una fase futura. No se incluye selector de tema.

**Dirección Metriquora:** se mantiene sin dark mode global. La homepage puede combinar hero oscuro y secciones claras; las calculadoras seguirán predominantemente claras y el resultado podrá usar una superficie oscura. El contraste no se resolverá invirtiendo automáticamente los tokens.

## Especificación de tokens — Phase 2

Los valores se centralizan en `globals.css` como propiedades semánticas y se exponen a Tailwind CSS 4 mediante `@theme inline` cuando deben estar disponibles como utilities. Los componentes no contienen colores hexadecimales.

### Color

| Token | Valor inicial | Uso |
| --- | --- | --- |
| `background` | `#f7f8fa` | Fondo general de la aplicación |
| `surface` | `#ffffff` | Herramientas, header y footer |
| `surface-muted` | `#f0f3f6` | Resultados y controles secundarios |
| `foreground` | `#172033` | Texto principal |
| `foreground-muted` | `#536174` | Ayuda y texto secundario |
| `border` | `#d9e0e8` | Divisiones discretas |
| `border-strong` | `#aeb9c8` | Controles y límites relevantes |
| `primary` | `#27469c` | Acción principal e identidad funcional |
| `primary-hover` | `#1f397f` | Hover de acciones primarias |
| `accent` | `#e4ebff` | Selección o énfasis de baja intensidad |
| `success` | `#1f6b4a` | Resultado favorable con contexto |
| `warning` | `#7b5500` | Precaución con explicación textual |
| `danger` | `#a13d3d` | Error o resultado crítico |
| `focus` | `#3157d5` | Indicador de foco |

`primary-foreground` es blanco para texto sobre la acción principal. La paleta evita colores muy saturados y los estados nunca dependen solo del color. Los contrastes de texto y controles deberán revalidarse si cambia cualquier valor.

### Tipografía

Se utiliza una sola pila local: Arial, Helvetica y `ui-sans-serif`/`system-ui` como fallback. No se descarga una fuente web en esta fase, evitando una solicitud y una dependencia visual antes de cerrar la identidad.

| Rol | Escala | Regla principal |
| --- | --- | --- |
| Display/title | `clamp(2.5rem, 7vw, 5rem)` | Peso 700, line-height `0.98` |
| H1 | `clamp(2.25rem, 5vw, 3.75rem)` | Reservado para páginas de herramienta |
| H2 | `clamp(1.75rem, 3vw, 2.5rem)` | Line-height `1.12` |
| H3 | `1.25rem` | Line-height `1.3` |
| Body | `1rem` | Line-height `1.65` |
| Small | `0.875rem` | Navegación y texto secundario |
| Label | `0.8125rem` | Peso 700 |
| Metric | `clamp(3.5rem, 9vw, 6rem)` | Números tabulares, valor y unidad separados |
| Helper | `0.8125rem` | Line-height `1.5` |

Las métricas usan `font-variant-numeric: tabular-nums` para reducir saltos visuales. No se incorpora una segunda familia monoespaciada hasta que una fórmula o tabla demuestre necesitarla.

### Spacing

La escala base usa múltiplos de 4 px: `4`, `8`, `12`, `16`, `20`, `24`, `32`, `40`, `48` y `64` px. `space-section` es fluido entre `64` y `112` px. El espacio dentro de un campo es menor que el espacio entre grupos, y el espacio de sección es siempre mayor que el del componente.

### Radios, bordes y sombras

- `radius-sm`: 6 px, para foco y detalles pequeños.
- `radius-md`: 10 px, para inputs y botones.
- `radius-lg`: 14 px, para el contenedor de herramienta.
- borde normal: 1 px; la jerarquía se obtiene por color, no acumulando bordes gruesos.
- sombra de superficie: `none`. El sistema se apoya en contraste de superficie y borde; no necesita elevación decorativa.

### Focus e interacción

- outline de foco: 3 px con `focus` y offset de 3 px;
- altura mínima de controles: 48 px, por encima del objetivo táctil de 44 px;
- hover solo se aplica en dispositivos que lo soportan;
- inputs conservan un indicador visible mediante el contenedor con `:focus-within`;
- `prefers-reduced-motion` desactiva el scroll suave; no existen animaciones en Phase 2.

### Container y anchuras

- container general: máximo 72 rem;
- lectura editorial: máximo 44 rem;
- herramienta: máximo 64 rem;
- gutters: `clamp(1rem, 4vw, 2rem)`;
- el preview de herramienta cambia a dos columnas desde 56 rem, no desde un breakpoint de dispositivo fijo.

### Breakpoints conceptuales

| Nombre | Anchura | Objetivo |
| --- | --- | --- |
| XS | 30 rem / 480 px | Ajustes de header y botón móvil |
| MD | 48 rem / 768 px | Composición de headings y secciones |
| LG | 64 rem / 1024 px | Layout de escritorio amplio |
| XL | 90 rem / 1440 px | Validación de container máximo |

Se validan además 320 y 375 px aunque no definan un breakpoint propio. La herramienta permanece en una columna hasta que ambas áreas disponen de ancho suficiente.

### Estados de formulario

| Estado | Tratamiento |
| --- | --- |
| Default | Superficie blanca y borde fuerte |
| Focus | Borde `focus` más outline visible |
| Invalid | Borde y mensaje `danger`, `aria-invalid` y descripción asociada |
| Disabled | Superficie muted, menor énfasis y cursor no disponible |
| Read-only | Apariencia legible y foco disponible para la página de prueba |

`Field` asocia label, unidad accesible, ayuda y error mediante `htmlFor` y `aria-describedby`. La unidad visual no forma parte del valor editable.

### Estados de métrica

- `neutral`: valor sin valoración contextual; opción por defecto.
- `success`: favorable solo cuando el dominio aporta un criterio válido.
- `warning`: requiere atención, acompañado por interpretación.
- `danger`: crítico o inválido, acompañado por texto explícito.

En todos los estados permanecen label, valor, unidad e interpretación. Metriquora no asignará colores favorables o desfavorables basándose únicamente en que un número sea alto o bajo.

## Primitivas aprobadas

- `Button`: una acción primaria, sin sistema de variantes prematuro.
- `Field`: composición accesible de label, input, unidad, ayuda y error.
- `Metric`: label, valor, unidad, interpretación y tono semántico opcional.

Container y Section permanecen como clases de layout sobre elementos semánticos; convertirlos en componentes no aportaría comportamiento ni evitaría repetición material en este momento.

## Decisión sobre shadcn/ui

No se inicializa en Phase 2. Las tres primitivas necesarias utilizan HTML nativo y no requieren Radix, gestión de overlays, focus traps ni comportamiento compuesto. Inicializar shadcn añadiría `components.json`, utilidades y dependencias antes de existir un componente que se beneficie de ellas. La decisión se revisará si aparecen diálogos, selects complejos u otras interacciones accesibles difíciles de mantener con HTML nativo.

## Gate de implementación del rebranding

Antes de sustituir los tokens Phase 2:

1. aprobar prototipos de homepage, calculadora y simulador en 320 px y escritorio;
2. mapear la paleta de `BRAND.md` a roles semánticos y validar contraste en cada estado;
3. medir el WOFF2 real de DM Sans y confirmar estrategia `next/font`;
4. comparar JS, CSS, fuente y CLS con el baseline de Phase 10;
5. preservar primitivas, semántica, foco, errores y orden del contenido;
6. ejecutar la auditoría de migración de `REBRANDING_AUDIT.md` sin reemplazo masivo ciego.
