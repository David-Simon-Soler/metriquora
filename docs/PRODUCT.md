# MarketingCalc — Definición de producto

## Decisión de marca

El nombre definitivo aprobado es **Metriquora** y el dominio adquirido es `metriquora.com`. El propósito, catálogo, modelo causal y arquitectura de producto no cambian con el rebranding. La producción conserva temporalmente el nombre anterior hasta ejecutar una migración visual y editorial coordinada; dominio, DNS y metadata absoluta permanecen fuera de alcance hasta Phase 11.

La idea rectora de marca es «Entiende los números detrás de tus campañas». `BRAND.md` define nombre, voz y restricciones; `VISUAL_DIRECTION.md` define cómo diferenciar homepage, calculadoras y simulador sin comprometer utilidad.

## Propósito

MarketingCalc es una plataforma web gratuita de calculadoras y herramientas para tomar decisiones de marketing digital y negocio. Su producto principal no es el contenido editorial: son herramientas rápidas, precisas, comprensibles y utilizables sin registro. El contenido explica, contextualiza y ayuda a interpretar cada cálculo.

## Problema

Marketers, freelancers y pequeños negocios toman decisiones frecuentes con métricas dispersas entre hojas de cálculo, fórmulas recordadas de forma incompleta y calculadoras aisladas. Esto genera varios problemas:

- errores de fórmula, unidades o interpretación;
- tiempo perdido reconstruyendo cálculos sencillos;
- resultados sin contexto para tomar una decisión;
- dificultad para conectar adquisición, conversión, margen y rentabilidad;
- herramientas que priorizan contenido o captación de leads antes que la utilidad.

El problema más valioso no es calcular una división, sino comprender cómo las variables de una campaña se relacionan y cuándo la campaña genera beneficio.

## Propuesta de valor

> Calculadoras gratuitas, rápidas y transparentes para convertir métricas de marketing en decisiones de negocio.

La promesa se sostiene en cinco atributos:

1. **Utilidad inmediata:** la herramienta aparece antes que el contenido secundario.
2. **Precisión verificable:** fórmula, unidades, supuestos y redondeo visibles y probados.
3. **Interpretación:** el resultado explica qué significa, sin presentar recomendaciones como certezas.
4. **Conexión entre métricas:** navegación natural desde una métrica hacia cálculos relacionados.
5. **Privacidad por defecto:** uso anónimo y cálculo local cuando no sea necesario enviar datos.

## Usuarios objetivo

### Audiencia primaria

- **Marketers y analistas:** validan métricas, objetivos y escenarios de campaña.
- **Freelancers y agencias pequeñas:** estiman resultados y explican métricas a clientes.
- **E-commerce y pequeños negocios:** conectan gasto publicitario, ticket, margen e ingresos.

### Audiencia secundaria

- **Emprendedores:** comprueban la viabilidad económica de adquisición.
- **Estudiantes:** aprenden fórmulas y relaciones entre métricas.
- **Agencias medianas:** utilizan cálculos rápidos antes de trasladarlos a sus sistemas internos.

No se presupone conocimiento financiero avanzado. La interfaz debe servir tanto para obtener un resultado rápido como para entenderlo.

## Trabajos y casos de uso

- «Quiero saber si una campaña fue rentable con datos que ya tengo».
- «Quiero convertir un objetivo de ingresos en un ROAS mínimo».
- «Quiero calcular cuánto puedo pagar por una adquisición».
- «Quiero comprobar una métrica reportada por una plataforma publicitaria».
- «Quiero estimar resultados antes de lanzar una campaña».
- «Quiero identificar qué variable tiene mayor impacto sobre el beneficio».
- «Quiero explicar a un cliente o estudiante cómo se obtiene una métrica».
- «Quiero comparar escenarios conservador, esperado y optimista» — evolución posterior al MVP.

## Catálogo previsto

| Herramienta | Necesidad principal | Prioridad orientativa |
| --- | --- | --- |
| ROAS Calculator | Relacionar ingresos atribuibles y gasto publicitario | MVP, primera herramienta |
| ROI Calculator | Medir retorno sobre la inversión total | Alta |
| CPA Calculator | Obtener el coste por conversión | Publicada, segunda herramienta |
| CPC Calculator | Obtener coste por clic | Publicada |
| CPM Calculator | Obtener coste por mil impresiones | Publicada |
| CTR Calculator | Medir proporción de clics | Publicada |
| Conversion Rate Calculator | Medir proporción de conversiones sobre clics | Publicada |
| CAC Calculator | Calcular coste de adquisición de cliente | Alta |
| LTV Calculator | Estimar valor de vida del cliente con supuestos explícitos | Media |
| LTV:CAC Calculator | Evaluar relación entre valor y adquisición | Media |
| Break-even ROAS Calculator | Hallar el ROAS mínimo según margen y costes | Alta |
| Campaign Profitability Simulator | Modelar el sistema completo de una campaña | Publicado, v1 cost-driven |

La prioridad definitiva debe combinar demanda de búsqueda, valor para el usuario, complejidad, relación con otras herramientas y aprendizaje obtenido de analítica. El volumen de búsqueda no será el único criterio.

## Definición del MVP

El MVP de producto valida que una calculadora individual puede ser útil, encontrable, confiable y reutilizable como patrón para el catálogo. Incluye:

- una página de inicio ligera que explique la propuesta y dé acceso a las herramientas;
- una primera calculadora de ROAS plenamente funcional;
- fórmula, definición de variables, ejemplo y explicación breve del resultado;
- validación y estados de error accesibles;
- navegación hacia herramientas previstas o relacionadas, sin publicar páginas vacías indexables;
- fundamentos técnicos de metadata, canonical, sitemap, robots y datos estructurados cuando sean válidos;
- tests de la lógica de cálculo y comprobaciones básicas de accesibilidad y rendimiento;
- aviso claro de que la herramienta es informativa y depende de los datos introducidos.

Quedan fuera del MVP inicial: cuentas, base de datos, persistencia, sincronización, pagos, recomendaciones automatizadas, comparador de escenarios y publicidad. El simulador cost-driven se incorpora posteriormente como producto diferencial, sin esas capacidades avanzadas.

### Métricas de validación del MVP

Antes de analytics de producto, la calidad se valida con criterios técnicos y pruebas de uso. Cuando exista medición consentida, observar:

- porcentaje de visitas que interactúan con la calculadora;
- cálculos válidos completados;
- errores o abandonos en el formulario;
- uso de enlaces a herramientas relacionadas;
- rendimiento por dispositivo y landing page;
- retorno cualitativo sobre claridad, confianza y utilidad.

No se fijan objetivos numéricos hasta disponer de una línea base real.

## Campaign Profitability Simulator

Es la evolución diferencial de MarketingCalc. Conecta presupuesto, impresiones, CTR, CPC, conversión, ticket, margen y costes adicionales para derivar clics, conversiones, ingresos, costes, beneficio, CPA, CPC, ROAS, ROI, punto de equilibrio y margen final.

El modelo causal MVP está aceptado en el ADR 006 y se detalla en `CAMPAIGN_SIMULATOR_MODEL.md`. Será cost-driven: inversión publicitaria, CPC, tasa de conversión, ticket medio, margen bruto y costes adicionales son inputs; el resto se deriva. Impresiones, CPM y CTR pertenecen a un posible modo funnel-driven futuro y no se mezclarán como fuentes de verdad del mismo escenario.

El simulador trabaja con clics y conversiones esperados continuos, sin redondeo intermedio. Esto no cambia las calculadoras históricas, donde clics, impresiones y conversiones siguen siendo conteos discretos observados. ROAS, CPA, ROI y break-even ROAS pueden ser no aplicables cuando su denominador conceptual es cero; nunca se sustituyen por valores ficticios.

La primera versión pública vive en `/es/campaign-profitability-simulator`. Mantiene los seis inputs aprobados, cálculo local bajo acción explícita y una presentación agrupada de beneficio, rentabilidad, embudo estimado y economía del escenario.

## Diferenciadores

- Herramienta antes que contenido y sin registro obligatorio.
- Fórmulas transparentes, documentadas y cubiertas por tests.
- Resultados interpretables y unidades inequívocas.
- Conexión progresiva desde cálculos simples hasta simulación de rentabilidad.
- Experiencia móvil, accesible y de carga rápida.
- Enfoque en margen y beneficio, no solo métricas de plataforma.
- Páginas con utilidad singular; no se crearán variaciones masivas para SEO.
- Arquitectura preparada para idiomas sin introducir complejidad prematura.

## Principios y límites del producto

- Una calculadora debe funcionar sin aceptar marketing, crear una cuenta o leer un artículo largo.
- Los valores derivados deben distinguirse de los introducidos.
- Porcentajes, monedas, periodos y criterios de atribución deben ser explícitos.
- Los resultados son estimaciones, no asesoramiento financiero ni garantía de rendimiento.
- No se recopilarán valores de campaña en analytics salvo decisión posterior, base legal y diseño de privacidad específico.
- Una nueva herramienta solo se publica si tiene fórmula validada, casos de prueba, explicación útil y demanda o caso de uso real.

## Posibles evoluciones SaaS

Estas opciones son hipótesis, no compromisos del MVP:

- cuentas opcionales para guardar y recuperar escenarios;
- comparación y versionado de escenarios;
- enlaces compartibles y exportación de informes;
- plantillas por canal o modelo de negocio;
- colaboración con clientes o equipos;
- importación controlada desde plataformas publicitarias;
- análisis de sensibilidad y simulaciones avanzadas;
- alertas y seguimiento de objetivos;
- API o widgets embebibles;
- plan profesional sin publicidad y con funciones avanzadas.

La conversión a SaaS solo debe producirse si el uso real demuestra una necesidad recurrente de persistencia, colaboración o automatización. La experiencia gratuita y anónima seguirá siendo parte central del producto.

## Decisiones de producto

Resueltas para el MVP:

1. Idioma inicial español y mercado inicial España, con rutas localizadas desde el principio.
2. EUR como moneda inicial de presentación, sin acoplarla a las fórmulas.
3. ROAS y CPA como primeras calculadoras completas para validar el patrón de calidad y expansión.

### Definición editorial de CPA

MarketingCalc interpreta inicialmente CPA (*Cost per Acquisition* o *Cost per Action*) como **coste por conversión**: inversión publicitaria dividida entre las acciones objetivo conseguidas. Una conversión es el evento discreto definido para la campaña, por ejemplo una compra, lead, registro, reserva, descarga u otra acción objetivo. Por ello, la entrada de conversiones admite solo enteros no negativos; para calcular el CPA necesita ser mayor que cero.

CPA no equivale a CAC. CPA mide el coste publicitario de una acción concreta; CAC mide el coste total de adquirir específicamente un cliente y puede incluir costes adicionales a la publicidad. CAC permanece como una métrica futura separada.

### Definiciones de métricas de campaña — Phase 6

| Métrica | Inputs y unidades | Fórmula / output interno | Unidad de presentación | Restricciones e invariantes |
| --- | --- | --- | --- | --- |
| CPC | inversión publicitaria (importe) y clics (eventos) | `adSpend / clicks` | EUR por clic | inversión finita `>= 0`; clics enteros y `> 0` |
| CPM | inversión publicitaria (importe) e impresiones (eventos) | `(adSpend / impressions) * 1000` | EUR por 1.000 impresiones | inversión finita `>= 0`; impresiones enteras y `> 0` |
| CTR | clics e impresiones (eventos) | `clicks / impressions`, fracción | porcentaje de impresiones con clic | ambos enteros; clics `>= 0`; impresiones `> 0`; `clicks <= impressions` |
| Tasa de conversión | conversiones y clics (eventos) | `conversions / clicks`, fracción | porcentaje de clics convertidos | ambos enteros; conversiones `>= 0`; clics `> 0`; `conversions <= clicks` |

Todos los conteos representan eventos discretos y, por tanto, admiten únicamente enteros no negativos. Los denominadores deben ser mayores que cero. El dominio conserva precisión completa; EUR y porcentajes con dos decimales se aplican solo en presentación. En esta primera definición, la tasa de conversión utiliza clics como denominador de campaña de forma explícita, aunque otros contextos puedan utilizar sesiones o usuarios.

Continúan pendientes:

1. Definición exacta de «adquisición», «coste» y atribución en cada herramienta futura.
2. Política futura de privacidad y analytics antes de registrar eventos de uso.
