# Metriquora — Requisitos legales y de lanzamiento

Este documento es una lista operativa para preparar el lanzamiento; no constituye asesoramiento legal. La versión final debe revisarse para los países de operación, la entidad responsable y las tecnologías realmente utilizadas.

## Estado de la release legal

La release publica tres rutas accesibles desde el footer:

- `/es/aviso-legal`;
- `/es/privacidad`;
- `/es/cookies`.

Phase 11.3 incorpora en las páginas los datos del titular confirmados expresamente, sin replicarlos en esta documentación técnica. Ya no quedan placeholders visibles. Las rutas conservan `noindex, follow` y siguen fuera del sitemap porque los textos no han recibido una revisión jurídica profesional.

El 14 de agosto de 2026 se verificó que `https://metriquora.com` está alojado y distribuido por Vercel. Phase 11.3 integra y despliega la release candidate mediante el flujo Git autorizado; la auditoría posterior al deployment es la fuente de verdad del estado público.

## Antes de publicar definitivamente

Los datos de identidad, identificación fiscal, domicilio, contacto general y canal de privacidad ya están confirmados e incorporados únicamente en las páginas donde resultan necesarios.

Permanecen pendientes de confirmación o revisión:

- plan, contrato, servicios opcionales y configuración real de la cuenta de Vercel;
- inventario definitivo de datos, finalidades, bases jurídicas, plazos de conservación y destinatarios;
- proveedores contratados y sus acuerdos de tratamiento o transferencias internacionales;
- titularidad o licencias de marca, textos y activos.

Con esos datos se debe determinar y publicar, donde resulte aplicable:

- aviso legal o información del prestador;
- política de privacidad;
- política de cookies y mecanismo de preferencias;
- términos de uso y limitación clara del carácter informativo de cálculos y estimaciones;
- procedimiento para solicitudes de derechos, incidencias y retirada de contenido.

Las incertidumbres contractuales no se presentan como placeholders públicos ni se sustituyen por ejemplos. Se explican de forma conservadora y deben cerrarse con la configuración real y una revisión jurídica contextual.

## Inventario técnico verificado

Revisión de código del 14 de agosto de 2026:

- los formularios usan `onSubmit` en Client Components y no tienen `action` de servidor;
- no existen API routes, Server Actions, backend ni base de datos;
- no existen `fetch`, XHR, `sendBeacon`, WebSocket ni SDK de terceros en `src/`;
- no existen cookies de aplicación, `localStorage`, `sessionStorage` ni IndexedDB;
- inputs y resultados permanecen en estado React y se pierden al recargar o salir;
- no existen Analytics, AdSense, CMP, píxeles ni formularios de contacto.

Esto no elimina el tratamiento técnico inherente a servir una web. Vercel puede procesar IP, agente de usuario, fecha y ruta en su infraestructura y observabilidad. Finalidad concreta del responsable, base, retención efectiva, ubicación, subencargados y garantías de transferencia deben verificarse contra la cuenta y contratación reales antes de cerrar los textos.

## Vercel: verificado y pendiente

Verificado en producción y documentación oficial:

- Vercel es el proveedor que responde en el apex y en `www`;
- Vercel declara que puede recoger información de tráfico de sitios de clientes, incluida IP del usuario final y ubicación derivada de la IP;
- sus Runtime Logs pueden contener método, ruta, hora, host, user agent, región, estado y otros datos de la solicitud;
- la retención de Runtime Logs depende del plan y de complementos de observabilidad;
- el DPA público contempla subencargados y mecanismos de transferencia, pero declara su aplicabilidad contractual para planes Pro y Enterprise.

Fuentes: [Privacy Notice](https://vercel.com/legal/privacy-notice), [Runtime Logs](https://vercel.com/docs/logs/runtime), [Response headers](https://vercel.com/docs/headers/response-headers) y [Data Processing Addendum](https://vercel.com/legal/dpa).

Pendiente de confirmación del propietario de la cuenta:

- plan de Vercel y contratación efectiva;
- si Observability Plus, Log Drains u otros servicios opcionales están activos;
- DPA o condiciones contractuales realmente aplicables;
- retención efectiva derivada de ese plan y configuración;
- lista de subencargados, ubicaciones y garantías aplicables al caso;
- finalidad y base jurídica que adoptará el responsable de Metriquora.

## Fuentes normativas de referencia

- artículo 10 de la [Ley 34/2002 (LSSI)](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758), sobre acceso permanente, fácil, directo y gratuito a la información del prestador;
- artículo 11 de la [Ley Orgánica 3/2018](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673), sobre transparencia e información al afectado;
- [Guía sobre el uso de las cookies de la AEPD](https://www.aepd.es/guias/guia-cookies.pdf), para la futura activación de tecnologías no exceptuadas.

Estas referencias orientan el checklist y no sustituyen una revisión jurídica contextual.

## Antes de activar analytics

- Aprobar proveedor, configuración, regiones de proceso, retención y contrato.
- Documentar finalidad y base jurídica con revisión adecuada al mercado.
- Minimizar eventos: no enviar inputs, resultados financieros ni URLs con escenarios.
- Determinar si la tecnología requiere consentimiento previo y bloquearla hasta obtenerlo cuando corresponda.
- Permitir retirar o cambiar preferencias con la misma facilidad que aceptarlas.
- Actualizar privacidad y cookies con nombres, finalidades, duración y terceros reales.
- Verificar que entornos de preview y personal interno no contaminan la medición.
- Respetar el contrato de consentimiento documentado en `MEASUREMENT_PLAN.md`: denegado por defecto, carga posterior a la elección, retirada efectiva y sin replay de interacciones anteriores.

## Antes de activar AdSense u otra publicidad

- Revisar requisitos contractuales y políticas vigentes del proveedor publicitario.
- Identificar cookies, almacenamiento, personalización, medición, socios y transferencias reales.
- Implementar el consentimiento exigible antes de cargar publicidad o etiquetas relacionadas.
- Actualizar privacidad y cookies; ofrecer controles de preferencias verificables.
- Separar anuncios de inputs, botones y resultados para evitar confusión o clics accidentales.
- Reservar espacio de layout y validar rendimiento, accesibilidad y Core Web Vitals.
- Definir reglas para contenido, tráfico, menores y territorios admitidos.

## Condición de salida

Analytics, publicidad e indexación de las páginas legales permanecen bloqueados hasta completar la revisión jurídica y las decisiones contractuales correspondientes. El código actual no instala analytics, consentimiento ni AdSense.
