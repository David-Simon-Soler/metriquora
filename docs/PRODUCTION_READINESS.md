# Metriquora — Production & Launch Readiness

Fecha de auditoría: 2026-08-14. Estado: release legal integrada mediante el flujo Git existente y sujeta a auditoría posterior al deployment. `https://metriquora.com` está operativo en Vercel con HTTPS y `www` redirige al apex. No se modifican DNS, dominio ni `SITE_URL`.

## Producción real verificada

Comprobación externa realizada el 14 de agosto de 2026:

| Recurso | Resultado público |
| --- | --- |
| Ocho URLs canónicas | 200, canonical propio absoluto y contenido servido por Vercel |
| `https://metriquora.com/` | 308 a `/es` |
| `https://www.metriquora.com/es` | 308 a `https://metriquora.com/es` |
| `/robots.txt` | 200, permite rastreo y enlaza el sitemap del apex |
| `/sitemap.xml` | 200, exactamente ocho URLs canónicas del apex |
| URL inexistente | 404 usable y sin errores de consola |
| Rutas legales | Release preparada como páginas públicas `noindex, follow`, fuera del sitemap |

La homepage pública contiene canonical y `og:url` absolutos del apex, Open Graph/Twitter con imagen absoluta, favicon, Apple Touch Icon y JSON-LD con `https://metriquora.com`. Los ocho canonicals se comprobaron individualmente; la imagen social y ambos iconos respondieron 200. No se encontró `localhost` en la metadata pública. La release corrige la metadata duplicada de la 404 y sus E2E exigen una sola directiva.

## Auditoría pre-producción

| Área | Resultado |
| --- | --- |
| Configuración | Next.js 16 y TypeScript strict; configuración pequeña, sin opciones específicas de una máquina |
| Rutas | `/` redirige permanentemente a `/es`; ocho URLs indexables; tres páginas legales `noindex`; 404 diferenciada |
| Metadata | Canonical, Open Graph, sitemap y robots usan el fallback canónico actual o una `SITE_URL` válida |
| Repositorio | Sin secretos detectados, `.env`, builds, reportes y dependencias ignorados; no hay artefactos generados versionados |
| Código | Sin `console.log`, `debugger`, URLs ficticias, rutas `/home/...` ni TODO críticos versionados |
| Privacidad | Inputs solo en cliente; sin persistencia, trackers, analytics, publicidad ni cookies de aplicación; Vercel verificado y contrato/configuración pendientes |
| Dependencias | Tres dependencias de runtime y tooling directamente utilizado; lockfile presente |
| CI | `npm ci`, typecheck, lint, unit, build y E2E; sin despliegue ni servicios externos |
| Node | `.nvmrc` y ambos jobs de CI usan Node 24; desarrollo auditado con Node 24/npm 11 |

Los localhost encontrados pertenecen únicamente al servidor de desarrollo y a Playwright. No se usan para metadata ni contenido de producción.

## Fuente de verdad `SITE_URL`

`SITE_URL` es una variable solo de servidor. No usa `NEXT_PUBLIC_` porque no la necesitan los componentes cliente y no debe congelarse innecesariamente en sus bundles.

`src/config/site-url.ts` aplica un contrato pequeño:

- configuración ausente: devuelve `null` y permite desarrollo/build pre-launch;
- origen válido: elimina barras finales devolviendo `URL.origin`;
- rechaza URL relativa, protocolo distinto de HTTP(S), ruta, credenciales, query y fragmento;
- en producción exige HTTPS y rechaza localhost, loopback IPv4/IPv6 y subdominios `.localhost`.

El baseline de SEO añadió `CANONICAL_SITE_URL = "https://metriquora.com"`. El layout, sitemap, robots y schema usan ese fallback cuando `SITE_URL` falta; una `SITE_URL` explícita sigue validándose. Producción tiene `SITE_URL=https://metriquora.com`, y el resultado público coincide con el fallback. La variable de Vercel se considera configurada según el estado aportado y su efecto se verificó en metadata, robots y sitemap; su valor no se expone al cliente.

## Metadata absoluta y canonical map

El baseline actual ya activa `metadataBase`, canonical y `openGraph.url`. Cada ruta pública de producto es self-canonical:

| Ruta | Canonical de producción |
| --- | --- |
| `/es` | `${SITE_URL}/es` |
| `/es/roas-calculator` | `${SITE_URL}/es/roas-calculator` |
| `/es/cpa-calculator` | `${SITE_URL}/es/cpa-calculator` |
| `/es/cpc-calculator` | `${SITE_URL}/es/cpc-calculator` |
| `/es/cpm-calculator` | `${SITE_URL}/es/cpm-calculator` |
| `/es/ctr-calculator` | `${SITE_URL}/es/ctr-calculator` |
| `/es/conversion-rate-calculator` | `${SITE_URL}/es/conversion-rate-calculator` |
| `/es/campaign-profitability-simulator` | `${SITE_URL}/es/campaign-profitability-simulator` |

No se crea canonical para `/`, porque es un redirect y no una página de contenido.

## Sitemap, robots y páginas legales

`sitemap.ts` contiene exactamente las ocho URLs de producto y `robots.ts` enlaza su URL absoluta. No incluye `/`, 404, rutas técnicas ni las páginas legales. `/es/aviso-legal`, `/es/privacidad` y `/es/cookies` declaran `noindex, follow`; se añadirán al sitemap solo si una revisión jurídica posterior recomienda indexarlas.

## Host, barra final y redirects

- El dominio apex es el host canónico verificado.
- La variante `www` redirige 308 al apex conservando `/es` en la comprobación realizada.
- HTTPS y certificado son operativos en la plataforma.
- Se mantiene la política predeterminada de Next.js sin barra final; no se añade `trailingSlash` porque Next ya redirige `/ruta/` a `/ruta`.
- `/` usa un redirect permanente 308 a `/es`, evitando una homepage duplicada.
- No se duplican reglas de host o protocolo en Next.js: Vercel ya aplica la política verificada.

## Páginas de error

- La release devuelve estado 404, presenta un mensaje inequívoco, permite volver a `/es` y usa el único `noindex` automático de Next.js 16.
- `error.tsx` ofrece reintento y regreso al inicio ante errores inesperados dentro del árbol de rutas.
- No se disfraza un error como calculadora ni se crean páginas de error complejas.

## Headers de seguridad

Se aplican a todas las rutas:

- `Content-Security-Policy: base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'`;
- `X-Content-Type-Options: nosniff`;
- `X-Frame-Options: DENY`;
- `Referrer-Policy: strict-origin-when-cross-origin`;
- `Permissions-Policy: camera=(), geolocation=(), microphone=()`.

Next configura `poweredByHeader: false`; se elimina `X-Powered-By` porque no aporta función y expone innecesariamente el framework.

La CSP es deliberadamente parcial: bloquea `<base>` externo, envío de formularios fuera del origen, plugins y embedding, pero no define todavía `default-src`, `script-src`, `style-src`, `img-src`, `connect-src` ni `frame-src`. Así protege sin romper los scripts inline de Next ni anticipar orígenes de Analytics/AdSense. Una política estricta o Report-Only necesita probar el build y los proveedores reales. `X-Frame-Options` mantiene defensa equivalente para clientes antiguos.

La release añade CSP parcial y `X-Frame-Options`; conserva `nosniff`, Referrer Policy y Permissions Policy, y no expone `X-Powered-By`. Vercel añade `Strict-Transport-Security: max-age=63072000` de plataforma, sin `includeSubDomains` ni `preload`. No se duplica HSTS en Next.js: el header efectivo ya cumple la preferencia conservadora y la documentación oficial de Vercel lo identifica como valor predeterminado. `includeSubDomains` y `preload` permanecen descartados porque ampliarían el compromiso a todos los subdominios y al registro preload sin una auditoría específica. COOP/COEP/CORP siguen descartados porque no existe requisito de aislamiento y pueden romper integraciones legítimas.

Referencia del proveedor: [Vercel Response headers](https://vercel.com/docs/headers/response-headers).

## Privacy by design

- Los cálculos suceden en componentes cliente mediante funciones puras importadas.
- No existen llamadas `fetch`, XHR, beacon, almacenamiento local ni cookies en el código de aplicación.
- Inputs, escenarios y resultados no salen del navegador ni persisten tras recarga o navegación.
- No hay analytics, pixels, trackers, anuncios ni consentimiento.

Las peticiones HTTP sí generan una frontera técnica con Vercel. Su documentación pública describe datos de tráfico y Runtime Logs que pueden incluir IP, host, ruta, user agent, hora, estado y región de proceso. El código no implementa logs propios ni Log Drains. Deben confirmarse plan, servicios opcionales, finalidad y base jurídica del responsable, retención efectiva, contrato/DPA, subencargados, ubicaciones y garantías de transferencia. Estas incertidumbres quedan documentadas sin presentarlas como hechos contractuales.

No se muestra un banner de cookies mientras la aplicación no utilice una tecnología que lo requiera. Cualquier cambio debe actualizar el inventario y `LEGAL_REQUIREMENTS.md` antes de activarse.

## GitHub readiness

- El package privado usa `metriquora`, coherente con el producto. La carpeta local `marketingcalc` se mantiene como detalle de entorno y puede renombrarse fuera de esta fase.
- README, documentación técnica, case study, `.gitignore` y CI están preparados.
- No hay badges que dependan de repositorio, deployment o cobertura inexistentes.
- No se añade `CONTRIBUTING.md` mientras exista un único mantenedor y no haya flujo de contribuciones.
- No existe licencia. Recomendación: MIT si el objetivo es publicar el código como portfolio open source con reutilización simple y atribución; si no se desea conceder esos permisos, mantener el repositorio privado o elegir otra licencia antes de hacerlo público. La decisión corresponde al titular y no se automatiza.

## Dependencias y vulnerabilidades

Todas las dependencias directas tienen uso comprobable: Next/React en runtime; TypeScript, tipos, ESLint, Tailwind/PostCSS, Vitest y Playwright en build, estilos, tests o CI. No se detectó un paquete directo claramente huérfano. `npm ls --depth=0` resolvió el árbol sin errores. `npm audit` consultó el registro y reportó cero vulnerabilidades conocidas en 500 dependencias totales el 2026-08-13. No se ejecutó ninguna actualización ni `audit fix`.

`npm outdated` solo señaló saltos de major fuera de los rangos declarados: `@types/node` 20→26, ESLint 9→10 y TypeScript 5→7. No se aplican automáticamente en una fase de lanzamiento: requieren revisar compatibilidad y migraciones por separado. Los paquetes dentro de los rangos actuales están resueltos en su versión esperada.

## Baseline de rendimiento

Medición local del build de producción de Phase 10, sobre archivos generados sin sourcemaps y con una estimación gzip local:

| Ruta o recurso | JavaScript raw | Estimación gzip | Lectura |
| --- | ---: | ---: | --- |
| `/es` | 573.930 B | 176.552 B | runtime y chunks compartidos, sin isla de calculadora |
| Calculadoras individuales | 582.304–582.823 B | 179.435–179.498 B | incremento específico de unos 8,4–8,9 KB raw / 2,9 KB gzip |
| Simulador | 591.320 B | 181.428 B | incremento específico de 17,4 KB raw / 4,9 KB gzip |
| CSS global | 21.621 B | 4.880 B | una hoja compartida |

Estas cifras suman los scripts referenciados por el HTML inicial y no equivalen a una medición de transferencia real: CDN, Brotli, caché y navegación cliente pueden cambiarlas. Sirven como baseline reproducible del artefacto, no como puntuación de experiencia.

Medición Webpack de Phase 11.1 frente al artefacto visual anterior:

| Recurso | Antes | Después | Impacto |
| --- | ---: | ---: | ---: |
| CSS compartido raw | 36.522 B | 38.993 B | +2.471 B |
| CSS compartido gzip estimado | 7.008 B | 7.346 B | +338 B |
| Chunk cliente del simulador raw | 17.636 B | 17.636 B | 0 B |
| Chunk cliente del simulador gzip estimado | 4.971 B | 4.971 B | 0 B |

Las tres rutas legales referencian el mismo conjunto de scripts iniciales que `/es` (566.584 B raw / 174.253 B gzip estimado) y no generan chunk cliente de página. El aumento CSS cubre composición editorial, placeholders, tabla responsive y footer; no se añaden assets ni dependencias.

Phase 11.2 solo modifica copy prerenderizado y documentación. La medición Webpack final conserva exactamente 38.993 B raw / 7.346 B gzip de CSS y 17.636 B raw / 4.971 B gzip para el chunk cliente del simulador. El pequeño módulo de ruta de Privacidad tiene los mismos 199 B que `/es`; no contiene lógica cliente propia. Impacto incremental de Phase 11.2: 0 B JS cliente y 0 B CSS.

Phase 11.3 elimina el estilo de placeholder ya innecesario. El CSS final queda en 38.938 B raw / 7.330 B gzip estimado, una reducción de 55 B raw / 16 B gzip respecto al worktree de Phase 11.2. El chunk cliente del simulador conserva 17.636 B raw; las páginas legales siguen sin lógica cliente. Impacto incremental: 0 B JS cliente y −55 B CSS raw.

Condiciones comprobadas:

- `/es` y las siete herramientas se prerenderizan estáticamente;
- los assets de marca y Open Graph están dimensionados; solo el SVG ligero del header participa en la UI y no se usa `next/image`;
- se usa una pila de fuentes del sistema, sin descargas web;
- no existen scripts o solicitudes de terceros;
- el JavaScript global procede de Next.js/React y navegación; la lógica interactiva se limita a cada calculadora;
- no se publican cifras Lighthouse sin una ejecución reproducible.

## Checklist de accesibilidad para release

Verificado por implementación/tests:

- landmarks de header, main y footer;
- un H1 y jerarquía de headings por página;
- labels visibles y asociaciones de ayuda/error;
- foco enviado al primer error y submit con teclado;
- foco visible, targets mínimos y `prefers-reduced-motion` en CSS;
- mensajes y resultados dinámicos anunciados;
- reflow de las páginas legales a 320 px sin scroll horizontal de documento.

Pendiente de revisión manual previa a producción:

- recorrido completo solo con teclado en navegador y sistema objetivo;
- contraste medido de todos los estados;
- zoom al 200 % sin pérdida;
- lector de pantalla en al menos una combinación representativa;
- revisión de nombres y orden de lectura del simulador;
- validación tras cualquier script de terceros.

No se afirma conformidad WCAG completa sin esa auditoría.

## AdSense readiness

No se integra publicidad ni se reservan huecos vacíos. Antes de activarla se necesitarán contenido y navegación aprobados, datos legales reales, privacidad/consentimiento actualizados, `ads.txt` si aplica, ubicaciones alejadas de inputs y botones, espacio dimensionado para evitar CLS y una nueva medición de rendimiento.

## Información pendiente tras Phase 11.3

1. obtener revisión jurídica profesional de los tres textos;
2. confirmar titularidad o licencias de marca, textos, código y assets;
3. confirmar plan, contrato/DPA y servicios opcionales activos en Vercel;
4. validar retención efectiva, subencargados, ubicaciones y garantías aplicables a esa contratación;
5. definir responsable operativo y criterio formal de rollback;
6. mantener Search Console, Analytics y AdSense desactivados hasta fases y autorizaciones separadas.
