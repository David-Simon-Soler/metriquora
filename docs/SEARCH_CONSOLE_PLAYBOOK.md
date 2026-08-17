# Metriquora — Playbook de Google Search Console

Objetivo: conservar el procedimiento operativo para la propiedad de dominio `metriquora.com`, el sitemap y la observación de las ocho URLs SEO. Este documento no autoriza cambios automáticos en DNS ni la activación de Analytics, AdSense o CMP.

## Estado de ejecución

Confirmado al cerrar el baseline el 2026-08-17:

- propiedad de dominio `metriquora.com` verificada mediante DNS TXT;
- TXT de verificación conservado en DNS y ausente del repositorio;
- `https://metriquora.com/sitemap.xml` enviado;
- ocho URLs SEO inspeccionadas;
- solicitudes de indexación realizadas cuando correspondía;
- Search Console operativo.

No se ha aportado evidencia suficiente para clasificar cada URL como `discovered`, `crawled`, `indexed` o `not indexed`. Su estado de lanzamiento queda `unknown/pending` hasta leer Page indexing o la versión indexada de URL Inspection. «Inspeccionada» y «solicitud enviada» no significan «indexada».

## Fuentes oficiales

- [Añadir una propiedad a Search Console](https://support.google.com/webmasters/answer/34592)
- [Propiedad de dominio](https://support.google.com/webmasters/answer/10431861)
- [Verificar la propiedad mediante DNS](https://support.google.com/webmasters/answer/9008080)
- [Crear una entrada TXT en Hostalia](https://ayuda.hostalia.com/hc/es/articles/360013463418-Crear-una-entrada-TXT-en-el-DNS)
- [Enviar y revisar un sitemap](https://support.google.com/webmasters/answer/7451001)
- [Inspección de URLs y solicitud de indexación](https://support.google.com/webmasters/answer/9012289)
- [Informe de indexación de páginas](https://support.google.com/webmasters/answer/7440203)
- [Informe Core Web Vitals](https://support.google.com/webmasters/answer/9205520)
- [Informes de rendimiento](https://support.google.com/webmasters/answer/10268906)
- [Directrices generales de datos estructurados](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)

## 1. Preparación

Necesario:

- cuenta de Google que vaya a ser propietaria de la propiedad;
- acceso autorizado al Panel de Control de Hostalia para `metriquora.com`;
- posibilidad de añadir un registro TXT sin cambiar nameservers, A, AAAA, CNAME, MX ni redirects;
- esta lista exacta de ocho URLs y el sitemap público verificado.

No copiar el TXT en documentación, tickets o repositorio. No eliminar registros DNS existentes. Si el panel muestra una zona distinta o delegada a otro proveedor, detenerse y confirmar dónde están los nameservers autoritativos antes de escribir.

## 2. Crear la propiedad de dominio

1. Iniciar sesión en [Google Search Console](https://search.google.com/search-console/).
2. Abrir el selector de propiedades y pulsar **Añadir propiedad**.
3. En la columna **Dominio**, introducir exactamente `metriquora.com`.
4. No introducir `https://`, `www`, `/es` ni barra final. Una propiedad de dominio cubre protocolos y subdominios.
5. Pulsar **Continuar**.
6. En el cuadro de verificación DNS, seleccionar **TXT** si Google ofrece más de un tipo.
7. Copiar completo el valor generado, con forma `google-site-verification=…`. No editar, citar, recortar ni añadir espacios.
8. Mantener abierto el cuadro o elegir **Verificar más tarde**; ambas opciones permiten completar el DNS manualmente.

## 3. Añadir solo el TXT en Hostalia

La guía oficial de Hostalia describe esta ruta:

1. Entrar en el **Panel de Control de Hostalia**.
2. En la barra lateral, abrir **Gestión DNS**.
3. Seleccionar `metriquora.com`.
4. Pulsar **+ Añadir nueva entrada**.
5. Elegir **Tipo TXT**.
6. En **Valor**, pegar exactamente el TXT copiado de Search Console.
7. Asociarlo al dominio raíz `metriquora.com`. Si la versión actual del panel exige un campo de host/subdominio y no muestra claramente la convención del apex, no adivinar entre vacío y `@`: consultar la ayuda contextual o soporte de Hostalia antes de guardar.
8. Mantener el TTL predeterminado salvo instrucción explícita del panel o del administrador DNS.
9. Revisar que no se haya modificado ningún otro registro y pulsar **Agregar entrada**.

Este procedimiento añade un registro; no cambia DNS, dominio, hosting ni correo existentes. El TXT debe conservarse después de verificar para mantener la propiedad.

## 4. Verificar

1. Esperar la propagación indicada por Hostalia. Puede ser rápida, pero DNS no tiene garantía inmediata.
2. Opcionalmente, comprobar desde una terminal:

   ```bash
   dig TXT metriquora.com +short
   ```

   El resultado debe incluir el valor completo de `google-site-verification`. No publicar la salida.
3. Volver a Search Console, seleccionar la propiedad pendiente y pulsar **Verificar**.
4. Si falla, no crear TXT duplicados ni cambiar otros registros: confirmar dominio raíz, valor íntegro y nameservers autoritativos; esperar y reintentar.
5. Registrar internamente fecha, cuenta propietaria y responsable operativo. Añadir al menos un segundo propietario verificado solo si la política de acceso lo exige.

## 5. Enviar el sitemap

1. Con la propiedad `metriquora.com` seleccionada, abrir **Sitemaps**.
2. En **Añadir un sitemap nuevo**, introducir `https://metriquora.com/sitemap.xml`.
3. Pulsar **Enviar**.
4. Confirmar que el estado termina en **Correcto/Success** y que Google detecta ocho URLs.
5. Si hay error, abrir el detalle antes de tocar código. Verificar públicamente `200`, XML válido, acceso sin login y que `robots.txt` no lo bloquee.

Enviar el sitemap informa de su ubicación; no garantiza que cada URL sea rastreada o indexada.

## 6. Inspeccionar las ocho URLs

Procesar una a una, sin variantes `www`, HTTP ni barra final:

1. `https://metriquora.com/es`
2. `https://metriquora.com/es/roas-calculator`
3. `https://metriquora.com/es/cpa-calculator`
4. `https://metriquora.com/es/cpc-calculator`
5. `https://metriquora.com/es/cpm-calculator`
6. `https://metriquora.com/es/ctr-calculator`
7. `https://metriquora.com/es/conversion-rate-calculator`
8. `https://metriquora.com/es/campaign-profitability-simulator`

Para cada URL:

1. pegar la URL completa en **Inspección de URLs**;
2. revisar primero el estado indexado, si existe;
3. pulsar **Probar URL publicada**;
4. exigir disponibilidad correcta, rastreo permitido y ausencia de `noindex`;
5. comprobar que el canonical declarado coincide exactamente con la URL inspeccionada;
6. cuando exista versión indexada, revisar también el canonical seleccionado por Google;
7. revisar HTML capturado y recursos si Search Console señala renderizado incompleto;
8. pulsar **Solicitar indexación** solo si la prueba publicada pasa y la página es nueva o ha cambiado de forma sustancial.

La prueba publicada no predice con certeza el canonical que elegirá Google. La solicitud entra en una cola, tiene cuota y no garantiza indexación. Con solo ocho URLs, se puede solicitar cada canonical después de enviar el sitemap, evitando repetir solicitudes sin cambios.

## 7. Revisar informes

### Pages / Indexación de páginas

- Filtrar por el sitemap enviado.
- Objetivo final: las ocho canónicas indexadas.
- `/`, `www`, HTTP y URLs con barra final pueden aparecer como redirects/excluidas; es esperado si apuntan al canonical correcto.
- Las tres páginas legales pueden aparecer como excluidas por `noindex`; es la decisión vigente.
- Un 404 descubierto no es un P0 por sí solo. Investigar solo si corresponde a una URL que debería existir o recibe enlaces internos.
- Para cualquier exclusión inesperada, abrir ejemplo → inspeccionar URL → prueba publicada antes de modificar código.

### Core Web Vitals

- Revisar por separado **Móvil** y **Ordenador**.
- El informe usa datos reales de campo y agrupa URLs; puede no mostrar datos hasta reunir muestra suficiente.
- No traducir una ejecución Lighthouse a un p75 real ni considerar “sin datos” como “pasa”.
- Priorizar solo problemas reproducibles que afecten a grupos de las ocho URLs.

### Datos estructurados

- Revisar **Datos estructurados no analizables** y los informes de mejoras que Google llegue a mostrar, especialmente breadcrumbs.
- `Organization`, `WebSite` o `WebApplication` no tienen por qué originar un informe o rich result propio.
- Validar errores contra el HTML visible. No añadir `Product`, ratings, reviews ni `FAQPage` para forzar un informe.

### Performance / Rendimiento

- Al inicio, usar rango de 28 días y comparar después con 3 meses cuando haya datos.
- Revisar consultas, páginas, países y dispositivos; segmentar cada landing antes de atribuir una intención.
- Vigilar impresiones, clics, CTR y posición como señales, no como objetivos aislados.
- No tomar decisiones de copy con muestras mínimas; registrar cambios y comparar periodos equivalentes.

## 8. Cadencia de control

- **Día 0:** verificar propiedad, enviar sitemap, probar e inspeccionar las ocho URLs.
- **Días 3–7:** confirmar que el sitemap sigue correcto y revisar primeros estados de Pages.
- **Tras una semana:** investigar URLs todavía desconocidas/no rastreadas; Google recomienda dar tiempo antes de asumir un problema de indexación.
- **Semanal durante el primer mes:** Pages, sitemap, seguridad/acciones manuales, structured data y Performance.
- **Mensual después:** cobertura, consultas/landings, CWV y regresiones; inspección puntual tras cambios sustanciales.

## 9. Criterio de cierre

La configuración se considera completada cuando:

- la propiedad de dominio está verificada y su propietario operativo está registrado;
- el sitemap figura como correcto y declara ocho URLs;
- las ocho pruebas publicadas son rastreables e indexables;
- cualquier diferencia entre canonical declarado y seleccionado por Google está documentada;
- se ha tomado una captura o registro interno del baseline de Pages, Performance y CWV, incluso si todavía indica datos insuficientes.

La configuración operativa ya cumple los tres primeros puntos. La observación de estados y métricas continúa según `SEO_GROWTH_FRAMEWORK.md`; sin datos suficientes, debe registrarse literalmente «Sin datos suficientes todavía.».

No activar Analytics, AdSense, CMP ni cambios adicionales de DNS como parte de este playbook.
