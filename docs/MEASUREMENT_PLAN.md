# Metriquora — Plan de medición posterior al lanzamiento

## Principio

La medición debe responder preguntas de producto y adquisición con el mínimo dato posible. No se instrumenta nada en esta fase. Antes de activar un proveedor se decidirán finalidad, base jurídica, consentimiento, retención, regiones de proceso y documentación de privacidad.

El dominio está operativo en Vercel y la aplicación sigue sin Analytics, AdSense, CMP, píxeles, almacenamiento de preferencias ni solicitudes a proveedores de medición. Search Console sí está verificado mediante DNS TXT y se usa exclusivamente como fuente de descubrimiento, indexación y rendimiento orgánico; no introduce scripts en la aplicación. El deployment no cambia por sí solo las puertas de decisión siguientes.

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

## Arquitectura de consentimiento preparada, no implementada

La futura integración conservará una frontera desacoplada del dominio matemático:

```text
preferencia verificable
        │
        ├── necessary: siempre activa, sin tracker
        ├── analytics: denegada por defecto → adaptador de medición
        └── advertising: denegada por defecto → adaptador publicitario
```

Contrato de activación:

1. ningún SDK, script, píxel, iframe o solicitud de analytics/publicidad se incluye antes de una elección válida cuando sea exigible;
2. aceptar y rechazar tendrán igual visibilidad y la configuración será granular por finalidad;
3. los adaptadores de proveedor se cargarán dinámicamente solo tras permiso y no podrán importar el dominio de cálculo;
4. no se conservarán ni reproducirán eventos ocurridos antes del consentimiento;
5. retirar la elección impedirá eventos posteriores y eliminará el almacenamiento controlado por Metriquora que corresponda;
6. una entrada permanente permitirá revisar la elección con la misma facilidad con la que se otorgó;
7. el estado necesario para recordar preferencias se documentará como tecnología técnica, con nombre, duración y alcance reales;
8. SSR, HTML y herramientas seguirán funcionando cuando todas las finalidades opcionales estén denegadas.

No se crea todavía interfaz, contexto React, cookie, localStorage, cola de eventos ni adaptador vacío: sin proveedor y requisitos aprobados serían código especulativo y podrían transmitir una garantía falsa.

## QA previo a activación

1. verificar que cada acción emite como máximo un evento;
2. inspeccionar payloads en navegador y red;
3. confirmar ausencia de valores introducidos o calculados;
4. comprobar bloqueo previo al consentimiento cuando corresponda;
5. validar retirada de consentimiento;
6. comparar conteos con recorridos manuales controlados;
7. revisar impacto en bundle, solicitudes y Core Web Vitals.
8. comprobar que el rechazo inicial produce cero solicitudes a proveedores opcionales.

## Lectura inicial

No se fijan objetivos numéricos sin baseline. Las primeras semanas deben comprobar calidad de datos y detectar qué herramientas se descubren, se usan y conducen a análisis más completos; no optimizar únicamente sesiones o eventos brutos.
