# Metriquora — Dirección visual

Estado: especificación para implementación posterior. La UI actual no cambia en esta fase.

## Principio visual

Metriquora debe sentirse como una herramienta tecnológica/data rápida: titulares firmes, contraste alto, estructura geométrica, espacio amplio y métricas con presencia tipográfica. La interfaz se construye con HTML semántico, CSS, Grid/Flexbox, pseudo-elementos y SVG ligero antes de considerar JavaScript o raster.

La homepage explica la marca. Las calculadoras resuelven una tarea. El simulador conecta el sistema. Estas tres superficies comparten identidad, pero no la misma densidad ni teatralidad.

## Homepage

### Hero

- Hero oscuro de alto impacto sobre `#0D0D0D` o una superficie semántica equivalente.
- H1 conceptual: «Entiende los números detrás de tus campañas.»; debe validarse como copy final antes de sustituir el H1 actual.
- Apoyo breve sobre calcular métricas, conectar resultados y comprender rentabilidad.
- CTA primario «Simular rentabilidad» y secundario «Ver calculadoras».
- Representación de ROAS, ROI y CPA mediante texto, cards y geometría HTML/CSS/SVG; no una captura de dashboard ficticio.
- El verde aparece en CTA, indicador o cifra seleccionada, nunca como fondo total.

### Arquitectura posterior

Máximo conceptual de cuatro bloques principales:

1. hero;
2. simulador destacado;
3. catálogo de calculadoras agrupado;
4. relación entre métricas + explicación breve de Metriquora.

No añadir pricing, testimonios, logos de clientes, blog, newsletter o quince secciones propias de una plantilla SaaS.

## Calculadoras

El orden de intención permanece: H1 → explicación breve → herramienta → resultado → contenido educativo → herramientas relacionadas. En móvil, el cálculo debe seguir apareciendo pronto y no quedar bajo un hero de marca.

- Canvas predominantemente claro y ancho de lectura actual conservado.
- Header global con identidad más fuerte, pero compacto.
- Card de formulario blanca o neutra, labels persistentes y unidades inequívocas.
- Acción primaria verde con texto negro; hover/focus no dependen solo de cambio de tono.
- Resultado principal con tipografía fuerte y números tabulares; puede usar superficie negra/carbón con texto blanco y acento verde.
- Interpretación siempre textual; favorable/desfavorable nunca se comunica solo con color.
- Fórmula, FAQ, breadcrumbs e interlinking siguen en HTML server-rendered.

No convertir cada calculadora en landing ni añadir ilustraciones antes de los inputs.

## Simulador

Puede tener mayor riqueza visual porque relaciona varias capas, sin dejar de ser una herramienta:

- mantener los seis inputs causales y el submit explícito;
- diferenciar input, valor derivado, estimación y `notApplicable`;
- usar composición modular para beneficio, rentabilidad, embudo y economía;
- permitir una superficie de resultado oscura y cards secundarias claras;
- visualizar relaciones con líneas, nodos o barras CSS/SVG solo si añaden comprensión;
- no introducir gráficos, charts o animación hasta definir una pregunta que no resuelva la tabla actual.

## Color y superficies

La homepage puede alternar oscuro y claro. Calculadoras y contenido educativo permanecen claros; el negro se concentra en hero, header puntual o resultado. El simulador puede mezclar ambas superficies de forma más expresiva.

Reglas no negociables:

- texto negro/carbón sobre verde ácido, nunca blanco sobre verde;
- verde sobre negro/carbón sí puede usarse por su contraste medido;
- verde sobre blanco/gris claro no se usa para texto esencial;
- bordes, iconos y focus se validan con el criterio de contraste no textual de 3:1 cuando corresponda;
- estados semánticos conservan texto/icono además de color.

## Tipografía

Dirección recomendada: una única familia **DM Sans**, preferiblemente variable y upright, para wordmark de interfaz, display, cuerpo y métricas. No se añade una segunda familia monoespaciada.

Estrategia de implementación propuesta:

1. verificar licencia y obtener el WOFF2 variable desde una fuente oficial;
2. medir el subset latino y aceptar el asset solo si entra en presupuesto;
3. preferir `next/font/local` para build reproducible sin descarga externa;
4. alternativa: `next/font/google`, que descarga en build y se autoalberga sin solicitudes del navegador;
5. usar `display: swap`, fallback ajustado y una variable CSS;
6. comprobar CLS y cambios de ancho en navegación, H1, inputs y resultados.

Next.js 16 autoalberga `next/font` y ajusta fallback para reducir layout shift. La decisión final se toma al medir el archivo real, no en esta fase documental.

Escala orientativa:

- hero display: grande y compacto, con `clamp`, máximo de línea controlado;
- H1 de calculadora: claramente menor que el hero de homepage;
- body e inputs: mínimo práctico de 16 px;
- metric display: mayor jerarquía, `font-variant-numeric: tabular-nums`;
- labels/helpers: nunca tan pequeños que comprometan lectura o zoom.

ROAS, ROI, CPA y CPC se convierten en elementos visuales mediante tamaño, peso, alineación y ritmo, no efectos decorativos.

## Cards y geometría data

- Radios contenidos y consistentes; evitar el aspecto de «todo es una píldora».
- Bordes o contraste de superficie antes que sombras difusas.
- Cards solo para unidades conceptuales; no anidar paneles sin necesidad.
- Líneas, puntos, brackets y grids pueden sugerir relación entre métricas mediante CSS/SVG.
- Ninguna geometría puede interferir con lectura, foco o touch targets.

## Movimiento

- Transiciones de 150–200 ms para hover, focus y feedback breve.
- Solo propiedades baratas como color, border-color, background-color, opacity o transform pequeño.
- Sin movimiento permanente, parallax, scroll hijacking, WebGL, partículas, marquees o librerías de animación.
- `prefers-reduced-motion` elimina movimiento no esencial y scroll suave.

## Responsive

- Diseñar primero a 320–375 px.
- Herramientas en una columna hasta que formulario y resultado tengan ancho real suficiente.
- Hero visual refluye sin ocultar CTA o crear scroll horizontal.
- Cards de métricas no dependen de hover y conservan orden de lectura del DOM.
- A 200 % de zoom no se pierde contenido, foco, unidad o acción.
- Touch targets mínimos de 44 × 44 px; controles actuales de 48 px se preservan.

## Performance budget propuesto

Baseline Phase 10: homepage ~176,6 KB gzip estimados de JS total; calculadoras ~179,4–179,5 KB; simulador ~181,4 KB; CSS global ~4,9 KB gzip. Son cifras de artefacto local, no Lighthouse ni transferencia CDN.

| Recurso/métrica | Presupuesto de implementación | Criterio |
| --- | ---: | --- |
| JS adicional de branding global | objetivo 0 KB; máximo +2 KB gzip | El rediseño debe resolverse en CSS/HTML/SVG |
| Chunk específico calculadora | ≤ 6 KB gzip | Baseline aproximada 2,9 KB; deja margen sin librerías |
| Chunk específico simulador | ≤ 10 KB gzip | Baseline aproximada 4,9 KB |
| CSS global total | ≤ 8 KB gzip | Baseline aproximada 4,9 KB |
| Fuente total inicial | ≤ 100 KB transferidos | Una familia variable/subset; medir WOFF2 real |
| Raster homepage | objetivo 0; máximo 150 KB total | Preferir SVG/CSS; ningún asset individual >100 KB |
| CLS | ≤ 0,1 p75 | Objetivo de campo CWV; reservar dimensiones |
| LCP | ≤ 2,5 s p75 | Objetivo de campo, no medido todavía |
| INP | ≤ 200 ms p75 | Objetivo de campo, no medido todavía |

Cada incremento se comparará contra el build de Phase 10. No se añadirán icon packs, chart libraries, animation frameworks, vídeos ni familias tipográficas múltiples.

## SEO protegido

- Conservar exactamente una intención, un H1 y metadata específica por URL.
- Mantener calculadora, contenido educativo, JSON-LD, enlaces y breadcrumbs server-rendered.
- No esconder copy esencial en tabs, accordions o carruseles dependientes de JS.
- Preservar las rutas públicas y el grafo interno.
- Revisar que el cambio de nombre actualice metadata/structured data sin alterar fórmulas o slugs.

## Accesibilidad

WCAG 2.2 AA sigue siendo el objetivo, sin afirmar conformidad hasta auditoría formal:

- validar cada token foreground/background y estados en uso real;
- focus visible ≥3:1 contra superficies adyacentes y no oculto por decoración;
- orden de teclado idéntico al orden visual/DOM;
- errores asociados, resumidos y enfocados como hoy;
- movimiento reducido y ausencia de contenido que dependa de animación;
- zoom 200 %, reflow 320 px y texto ampliado sin pérdida;
- target mínimo 44 px y separación suficiente;
- landmarks, headings, labels, `aria-live` y semántica existente preservados;
- revisión manual con teclado y lector de pantalla tras implementar.

## AdSense readiness

No se crean anuncios, mocks ni huecos arbitrarios. Un diseño futuro deberá:

- mantener la herramienta principal above the fold;
- separar anuncios mediante espacio, etiqueta y superficie inequívocos;
- no situarlos entre label e input, junto al CTA o dentro del resultado;
- reservar dimensiones solo cuando se conozca un formato real para evitar CLS;
- priorizar móvil y no bloquear navegación o contenido;
- volver a medir LCP, INP y CLS;
- activar consentimiento, privacidad y políticas antes de cargar scripts.

## Referencias visuales

### Zubuz

Se toman titulares fuertes, contraste, cards jerarquizadas y espacio generoso. No se toman su navegación extensa, trial/login, bloques de logos, ratings, testimonios, blog, imágenes o estructura de template. Referencia consultada: [Zubuz](https://zubuz.netlify.app/).

### Sitech

Se toma la idea de layouts tecnológicos, color vibrante controlado, composición modular y sistema responsive. No se toman gradientes, carruseles, ticker, icon packs, AOS, CountUp, typewriter, librerías o estructura SaaS multipágina. Su propia documentación enumera esas dependencias, que contradicen el presupuesto de Metriquora: [Sitech overview](https://docs.merkulov.design/sitech-saas-company-template-overview/).

Ningún layout, asset, ilustración, componente, código o identidad de estas referencias se reutilizará.
