# Metriquora — Arquitectura técnica propuesta

## Estado de este documento

La arquitectura base está implementada con seis calculadoras públicas y un simulador cost-driven. Cada herramienta conserva página de servidor, isla interactiva, parseo, dominio y formato. Phase 6 confirma que Metriquora comparte infraestructura y estado mecánico, no fórmulas ni formularios configurados. Phase 7 fijó el dominio puro del simulador y Phase 8 publica su primera UI sin cambiar el modelo causal.

El rebranding aprobado a Metriquora es una migración de presentación, contenido y metadata, no de dominio matemático. La siguiente fase visual debe conservar Server Components, islas cliente, rutas, contratos y límites de capa. Assets de marca vivirán en convenciones de metadata de `src/app` o en `public/brand`; no se introducirán loaders, CMS ni librerías visuales para alojarlos.

## Objetivos arquitectónicos

- entregar HTML útil e indexable con el mínimo JavaScript de cliente;
- mantener las fórmulas independientes del framework y de la interfaz;
- garantizar resultados deterministas, comprobables y trazables;
- permitir añadir calculadoras sin duplicar lógica o estructura;
- priorizar accesibilidad, Core Web Vitals y seguridad;
- evitar infraestructura hasta que una necesidad de producto la justifique;
- facilitar internacionalización futura sin obligar a implementarla en el MVP.

## Stack propuesto

- **Next.js con App Router** y TypeScript en modo `strict`.
- **React Server Components** como opción por defecto; Client Components solo en las islas interactivas de cálculo.
- **Tailwind CSS** para estilos y tokens, con variables CSS para temas.
- **shadcn/ui** como fuente selectiva de patrones accesibles, no como dependencia conceptual de todo el dominio.
- **Vercel** como proveedor real de despliegue, hosting y CDN.
- **Vitest** para tests unitarios y **Playwright** para pruebas de navegador, según el ADR 003.

No se propone base de datos, API propia, autenticación ni gestor de estado global para la primera versión.

## Vista de alto nivel

```text
Rutas y contenido (Server Components)
              |
              v
Presentación de calculadora (Client Component mínimo)
              |
              v
Adaptador de formulario / parseo de entrada
              |
              v
Dominio puro: validación -> cálculo -> resultado tipado
              |
              v
Formateo localizado para presentación
```

El dominio no importa React, Next.js, APIs del navegador, componentes ni funciones de analytics.

Los dominios pueden compartir la unión discriminada que representa éxito o errores, pero no comparten automáticamente inputs, códigos, validadores ni fórmula. Parsing tiene su propio resultado tipado; dentro de cada fórmula, `kind` distingue errores de `validation` y `domain` sin excepciones ni clases. Las diferencias semánticas prevalecen sobre una forma sintáctica parecida; por ejemplo, inversión cero es inválida en ROAS y válida en CPA cuando hay conversiones.

## Estructura implementada y orientativa

```text
src/
  app/
    error.tsx
    layout.tsx
    not-found.tsx
    page.tsx
    es/
      aviso-legal/
      cookies/
      privacidad/
      cpa-calculator/
        page.tsx
      cpc-calculator/
      cpm-calculator/
      ctr-calculator/
      conversion-rate-calculator/
      campaign-profitability-simulator/
      roas-calculator/
        page.tsx
    robots.ts
    sitemap.ts
  config/
    site-url.ts          # origen público opcional, server-side y validado
  components/
    ui/                  # primitivas visuales seleccionadas
    layout/              # cabecera, pie, navegación, contenedores
    calculator/          # shell, campos, resultado, fórmula, ejemplos
  domain/
    shared/
      calculation-result.ts # envoltorio tipado mínimo de éxito/error
    cpa/                # dominio puro de la calculadora CPA pública
      calculate.ts
      validation.ts
      types.ts
    cpc/                # dominios equivalentes, explícitos por métrica
    cpm/
    ctr/
    conversion-rate/
    roas/
      calculate.ts       # función pura
      validation.ts      # precondiciones de dominio
      types.ts           # entrada, valor y errores tipados
    campaign-simulator/  # modelo predictivo cost-driven, sin UI
      calculate.ts
      validation.ts
      types.ts
  content/
    calculators/         # texto editorial estructurado por herramienta/idioma
  lib/
    parsing/             # texto de formulario a número normalizado
    format/              # salida localizada para presentación
    seo/
    analytics/           # solo cuando se apruebe e implemente
  styles/
tests/
  unit/
  integration/
  e2e/
docs/
  adr/                   # decisiones arquitectónicas
public/
```

Se evitan capas vacías y abstracciones anticipadas. Las siete páginas de herramienta son Server Components; únicamente su formulario cruza por separado el límite de cliente. Cada ruta incluye la isla interactiva de su herramienta. `useCalculatorState` comparte solo las transiciones mecánicas de error y resultado; parsing, foco, mensajes, campos y dominio permanecen explícitos. El simulador reutiliza este hook, pero conserva formulario y presentación propios por su mayor número de inputs y grupos de resultados.

Las tres páginas legales son Server Components estáticos y comparten solo una composición editorial. No añaden backend, persistencia ni JavaScript cliente. Se publican con `noindex, follow` y permanecen fuera del sitemap hasta recibir revisión jurídica profesional.

## Frontera de infraestructura de producción

`https://metriquora.com` se sirve actualmente desde Vercel y `www` redirige al dominio apex. Vercel termina HTTPS, distribuye los artefactos prerenderizados y añade headers de plataforma como HSTS. Esto no convierte la aplicación en un backend: no existen Route Handlers, Server Actions, base de datos, cuentas ni persistencia propia.

El dominio matemático y los valores de formulario no cruzan la frontera cliente. Las solicitudes HTTP ordinarias sí llegan a Vercel y pueden producir datos técnicos de red y observabilidad. Plan, Log Drains, retención efectiva, contrato, subencargados y transferencias pertenecen a la configuración externa de la cuenta y no se infieren desde el repositorio.

## Separación entre UI y dominio

### Dominio

Cada cálculo se expresa como una función pura con un contrato tipado:

- entrada normalizada en unidades de dominio;
- validación de dominio explícita;
- resultado tipado, sin cadenas formateadas;
- errores esperados representados de forma controlada;
- sin efectos secundarios ni dependencia del locale;
- política de redondeo aplicada solo donde el significado del cálculo lo requiera.

Los valores monetarios y porcentajes no se convierten implícitamente. La UI puede mostrar `5 %`, pero el dominio debe documentar si recibe `5` o `0.05`; se recomienda una representación interna única y constructores/normalizadores en el límite.

El simulador conserva `CalculationResult` para distinguir un escenario válido de errores de entrada o rango numérico. Dentro de un escenario válido, las métricas con denominador cero usan una segunda unión discriminada: `defined` con valor finito o `notApplicable` con motivo tipado. Así, por ejemplo, CPA no aplicable no elimina el beneficio y el resto de outputs válidos.

Las calculadoras históricas modelan eventos observados como enteros. El simulador predictivo modela clics y conversiones esperados como valores continuos; compartir nombres no autoriza a compartir sus invariantes.

La UI recibe porcentajes humanos y los normaliza en el límite con `parseEsPercentage`: `5` se convierte en `0.05` antes de invocar el dominio. Este adaptador reutiliza el parser `es-ES`; no añade reglas matemáticas ni redondeo.

### Presentación

La UI es responsable de:

- recopilar y describir entradas;
- tratar el texto del input como texto hasta poder parsearlo con seguridad;
- mostrar errores junto al campo y un resumen cuando proceda;
- invocar el dominio con datos normalizados;
- formatear moneda, porcentaje y decimales según locale;
- anunciar cambios de resultado de forma accesible sin generar ruido;
- emitir eventos de analytics no sensibles cuando esa capa exista.

La UI nunca reimplementa fórmulas.

## Estrategia de componentes

Se empieza con composición, no con un generador universal de calculadoras. Después de implementar la primera herramienta y detectar repetición real, se extraen:

- contenedor y encabezado de herramienta;
- patrón de campo numérico con unidad, ayuda y error;
- panel de resultado principal y métricas secundarias;
- bloque de fórmula y supuestos;
- ejemplo resuelto;
- enlaces relacionados;
- estados vacío, válido y error.

Las primitivas de shadcn/ui se incorporarán solo si reducen trabajo y mantienen accesibilidad y tamaño de bundle. Se preserva HTML semántico (`main`, `article`, `section`, `form`, `label`, headings ordenados) y navegación por teclado.

## Estrategia de cálculo

### Fuente de verdad

Cada herramienta tendrá una definición que documente:

- nombre y propósito;
- variables y unidades;
- fórmula matemática;
- precondiciones y dominios válidos;
- comportamiento con cero, negativos, valores extremos y división por cero;
- precisión interna y redondeo de presentación;
- ejemplos canónicos con resultado esperado;
- referencias fiables cuando la definición pueda ser ambigua.

La definición humana y la implementación deberán revisarse juntas. No se aceptarán fórmulas obtenidas únicamente de snippets o contenido generado.

### Números y dinero

JavaScript usa coma flotante binaria; puede producir artefactos en operaciones decimales. Para ratios simples, conservar precisión completa internamente y redondear al presentar suele ser suficiente. Para agregaciones monetarias, facturación o persistencia, se evaluará usar enteros en unidad mínima o una librería decimal.

La política numérica común está aceptada en el ADR 002: porcentajes fraccionales en dominio, sin redondeo intermedio y sin librería decimal hasta demostrar un caso que la necesite.

### Validación

Habrá tres niveles:

1. restricciones HTML útiles para feedback inmediato;
2. parseo y normalización en el límite de UI;
3. validación de dominio, que siempre protege la función de cálculo.

No se confiará únicamente en atributos del navegador. `NaN`, infinito, campos vacíos, separadores regionales, cero, negativos y magnitudes fuera de límites razonables tendrán comportamiento definido.

### Registro de calculadoras

Un registro declarativo de herramientas puede alimentar navegación, sitemap y enlaces relacionados cuando existan varias calculadoras. No debe contener la lógica matemática ni convertirse en un CMS improvisado. Solo se introduce cuando reduzca duplicación demostrada.

## Estrategia de testing

### Tests unitarios — obligatorios para dominio

- un caso canónico por fórmula;
- límites: cero, denominador cero, negativos y valores grandes;
- decimales y política de redondeo;
- invariantes matemáticas cuando existan;
- errores tipados y mensajes independientes de la UI;
- casos obtenidos de ejemplos documentados.

Las tablas de casos son preferibles a tests repetitivos. Para fórmulas apropiadas se considerarán pruebas basadas en propiedades, sin hacerlas requisito inicial.

### Tests de integración

- parseo de inputs y conexión formulario-dominio;
- errores visibles y asociados al campo;
- resultado y unidades correctos;
- interacción por teclado;
- comportamiento con locale si se admite más de uno.

### Tests end-to-end y calidad

- recorrido principal en móvil y escritorio;
- página accesible sin JavaScript para contenido, fórmula y metadata; el cálculo interactivo requiere JS;
- auditoría de accesibilidad automatizada complementada por revisión manual;
- metadata, canonical, robots y sitemap;
- presupuesto de rendimiento y ausencia de errores de consola.

Los snapshots grandes no sustituirán afirmaciones sobre resultados matemáticos o accesibilidad.

## Estrategia de renderizado en Next.js

- **Estático por defecto:** inicio, páginas de calculadora, explicaciones y páginas legales/editoriales se prerenderizan cuando el contenido no cambia por solicitud.
- **Server Components por defecto:** layout, contenido, navegación, metadata y enlaces relacionados.
- **Client Components pequeños:** formulario y resultado interactivo de cada calculadora.
- **Sin API para cálculos deterministas:** se ejecutan localmente, lo que reduce latencia, coste y exposición de datos.
- **Renderizado dinámico:** solo si una función futura depende de usuario, sesión o datos actualizados por solicitud.

El resultado inicial puede presentar un estado neutro. No es necesario parametrizar cálculos en la URL durante el MVP. Los escenarios compartibles se diseñarán después, considerando indexación, privacidad y longitud de URL.

## Contenido e internacionalización

El texto explicativo debe estar separado de la función de cálculo. La lógica de dominio es neutral al idioma; etiquetas, mensajes, metadata y formateo pertenecen a presentación/contenido.

El lanzamiento inicial usa español para España y rutas con prefijo (`/es/...`). Se reserva una estructura compatible con futuros locales, sin publicar traducciones adicionales ni traducciones automáticas sin revisión.

## Seguridad y privacidad

- ningún valor introducido se envía al servidor en el MVP;
- dependencias mínimas, actualizadas y auditables;
- sin HTML arbitrario procedente de contenido;
- cabeceras de seguridad y política de contenido se evaluarán en Foundation;
- no incluir secretos en código cliente;
- analytics con minimización de datos y consentimiento conforme al mercado elegido;
- no registrar inputs, resultados monetarios ni URLs con escenarios sin aprobación explícita.

## Observabilidad y analytics futuros

Se definirá una interfaz pequeña para eventos (`calculator_viewed`, `calculation_completed`, `validation_error`, `related_tool_clicked`) y se implementará el proveedor detrás de ella. Los eventos incluirán identificador de herramienta y contexto técnico, no valores financieros introducidos. Esquema, consentimiento, retención y proveedor se decidirán en la fase de Analytics.

La frontera futura tendrá categorías `necessary`, `analytics` y `advertising`, con las dos últimas denegadas por defecto. Los adaptadores se cargarán solo tras una elección válida; no se almacenarán ni reproducirán interacciones previas. `MEASUREMENT_PLAN.md` contiene el contrato completo. No se introduce código hasta conocer proveedor, base, almacenamiento y territorios.

## Decisiones técnicas importantes

| Decisión | Propuesta | Motivo | Estado |
| --- | --- | --- | --- |
| Router | Next.js App Router | Server Components, metadata y rutas modernas | Aceptada |
| Renderizado | Estático + islas cliente | SEO, velocidad y poco JS | Aceptada |
| Cálculo | Funciones puras en cliente | Privacidad, coste cero y baja latencia | Aceptada |
| Dominio | Independiente de React/Next | Tests, mantenimiento y reutilización | Aceptada |
| Datos | Sin base de datos | No hay persistencia en MVP | Aceptada |
| Estado | Local por calculadora | No existe estado global real | Aceptada |
| Números | Sin redondeo intermedio; porcentajes fraccionales | Consistencia sin dependencia prematura | Aceptada, ADR 002 |
| i18n | Español inicial bajo `/es`; preparar otros locales | Evitar una migración futura de URLs | Aceptada, ADR 001 |
| Contenido | Estructurado en repositorio al inicio | Versionable y suficiente para catálogo pequeño | Provisional |

Las decisiones relevantes se registrarán como ADR breves: contexto, opciones, decisión, consecuencias y condiciones de revisión.

## Qué no implementar inicialmente

- autenticación, perfiles, roles o panel de usuario;
- PostgreSQL, Supabase u otra persistencia;
- API o backend para fórmulas que pueden ejecutarse localmente;
- CMS, monorepo, microservicios o colas;
- gestor global de estado;
- librería de gráficos antes del simulador;
- motor genérico de formularios o DSL de fórmulas;
- PWA, aplicación móvil o extensión;
- IA o recomendaciones automáticas;
- AdSense o espacios publicitarios activos;
- analytics que capturen inputs;
- múltiples idiomas hasta decidir mercado y calidad editorial;
- páginas de calculadoras incompletas o generadas para keywords;
- optimizaciones basadas en hipótesis sin medición.

## Riesgos técnicos

- incoherencias de unidades o redondeo entre herramientas;
- abstracción prematura al intentar unificar calculadoras distintas;
- exceso de Client Components y JavaScript por comodidad;
- duplicación entre definición de fórmula, contenido y tests;
- URLs difíciles de migrar si i18n se decide tarde;
- inputs numéricos problemáticos con coma decimal y accesibilidad móvil;
- simulador con variables redundantes o causalidad ambigua;
- dependencia excesiva de componentes externos para interacciones sencillas.
