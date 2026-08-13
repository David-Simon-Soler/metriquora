# MarketingCalc — Bases del sistema visual

## Alcance

Este documento define principios y reglas iniciales. No especifica componentes finales, pantallas ni una identidad de marca cerrada. Los valores concretos deberán comprobarse con prototipos y tests de accesibilidad.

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

## Tokens iniciales a definir en Phase 2

- colores semánticos por tema;
- escala de espacio;
- tipografía y alturas de línea;
- radios y bordes;
- sombras limitadas;
- anchos máximos y breakpoints;
- capas/z-index con una escala pequeña;
- duración y easing de movimiento;
- tamaños mínimos de interacción;
- formatos de datos para resultados.

Los tokens deben describir intención (`color-error`, `space-section`) más que un valor visual (`red-500`, `24px`) en la capa de consumo.
