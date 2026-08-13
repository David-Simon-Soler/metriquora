# MarketingCalc — Plan de medición posterior al lanzamiento

## Principio

La medición debe responder preguntas de producto y adquisición con el mínimo dato posible. No se instrumenta nada en esta fase. Antes de activar un proveedor se decidirán finalidad, base jurídica, consentimiento, retención, regiones de proceso y documentación de privacidad.

## Preguntas y fuentes

| Pregunta | Fuente principal | Motivo |
| --- | --- | --- |
| ¿Qué páginas reciben tráfico orgánico? | Search Console | Atribuye impresiones y clics de Google por landing |
| ¿Qué búsquedas descubren cada herramienta? | Search Console | Proporciona consultas, país, dispositivo y posición orientativa |
| ¿Qué herramientas reciben visitas desde cualquier canal? | Analytics | Mide vistas y navegación dentro del sitio |
| ¿Qué calculadoras empiezan y se completan? | Analytics | Requiere interacción de producto, no disponible en Search Console |
| ¿Qué herramientas llevan al simulador? | Analytics | Requiere evento de enlace relacionado con origen y destino |
| ¿Cuántas simulaciones se completan? | Analytics | Requiere observar el submit válido sin registrar valores |

Search Console no sustituye analytics de producto; analytics no debe usarse para inferir consultas orgánicas que Search Console ya ofrece.

## Eventos candidatos

| Evento | Cuándo se emitiría | Propiedades permitidas |
| --- | --- | --- |
| `calculator_started` | Primera interacción con una calculadora | `tool_id`, `page_path` |
| `calculator_completed` | Cálculo individual válido | `tool_id`, `page_path` |
| `calculator_error` | Submit con validación fallida | `tool_id`, categoría de error no sensible |
| `simulator_completed` | Escenario válido calculado | `tool_id`, `page_path` |
| `related_tool_clicked` | Navegación por un enlace contextual | `source_tool_id`, `target_tool_id` |

Los nombres y propiedades se cerrarán antes de implementar para evitar eventos duplicados. No se enviarán inversión, CPC, ingresos, ticket, margen, costes, conteos, resultados, textos escritos, valores derivados ni URLs que codifiquen escenarios.

## Privacidad y gobierno

- No cargar el proveedor hasta resolver consentimiento cuando sea exigible.
- Evitar identificadores persistentes si las preguntas pueden responderse sin ellos.
- Definir propietario, diccionario de eventos, retención y acceso.
- Excluir bots, previews y tráfico interno cuando sea viable.
- No registrar errores con payloads o formularios completos.
- Documentar cualquier transferencia internacional y contrato aplicable.

## QA previo a activación

1. verificar que cada acción emite como máximo un evento;
2. inspeccionar payloads en navegador y red;
3. confirmar ausencia de valores introducidos o calculados;
4. comprobar bloqueo previo al consentimiento cuando corresponda;
5. validar retirada de consentimiento;
6. comparar conteos con recorridos manuales controlados;
7. revisar impacto en bundle, solicitudes y Core Web Vitals.

## Lectura inicial

No se fijan objetivos numéricos sin baseline. Las primeras semanas deben comprobar calidad de datos y detectar qué herramientas se descubren, se usan y conducen a análisis más completos; no optimizar únicamente sesiones o eventos brutos.
