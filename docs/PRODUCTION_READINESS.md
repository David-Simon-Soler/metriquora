# Metriquora — Production & Launch Readiness

Fecha de auditoría: 2026-08-13. Estado: pre-launch, con `metriquora.com` adquirido pero sin activar, configurar ni desplegar.

## Auditoría pre-producción

| Área | Resultado |
| --- | --- |
| Configuración | Next.js 16 y TypeScript strict; configuración pequeña, sin opciones específicas de una máquina |
| Rutas | `/` redirige permanentemente a `/es`; ocho URLs de contenido; 404 diferenciada; `robots.txt` público |
| Metadata | Titles, descriptions y Open Graph relativos listos; `metadataBase` solo se activa con `SITE_URL` válida |
| Repositorio | Sin secretos detectados, `.env`, builds, reportes y dependencias ignorados; no hay artefactos generados versionados |
| Código | Sin `console.log`, `debugger`, URLs ficticias, rutas `/home/...` ni TODO críticos versionados |
| Privacidad | Sin red, persistencia, trackers, analytics ni cookies de marketing en `src/` |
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

El layout usa el origen validado como `metadataBase` solo cuando existe. Sin `SITE_URL`, no se emiten URLs absolutas inventadas. Una configuración inválida falla el build en lugar de publicar metadata defectuosa.

## Metadata absoluta y canonical map

Phase 10 implementa soporte condicional para `metadataBase`, pero mantiene canonicals y `openGraph.url` desactivados. Al recibir el dominio, cada ruta será self-canonical:

| Ruta | Canonical futuro |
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

## Sitemap y robots

No se crea `sitemap.ts` antes del dominio: la ruta no debe publicar localhost, una lista vacía ni un host ficticio. Phase 11 creará una entrada por cada ruta de la tabla anterior usando el origen validado. No incluirá `/`, 404, `robots.txt` ni rutas técnicas; tampoco `priority`, `changeFrequency` o `lastModified` sin una fuente editorial real.

Después se añadirá a `robots.ts` el valor absoluto `${SITE_URL}/sitemap.xml`. La política actual continúa siendo `User-agent: *` y `Allow: /`.

## Host, barra final y redirects

- Recomendación inicial: dominio apex como canónico por brevedad, salvo que la estrategia DNS elegida justifique `www`.
- La variante no canónica debe redirigir permanentemente a la elegida, conservando path y query.
- HTTPS será obligatorio y HTTP redirigirá a HTTPS en la plataforma.
- Se mantiene la política predeterminada de Next.js sin barra final; no se añade `trailingSlash` porque Next ya redirige `/ruta/` a `/ruta`.
- `/` usa un redirect permanente 308 a `/es`, evitando una homepage duplicada.
- No se añaden reglas HTTP/host hasta conocer dominio y configuración real de Vercel.

## Páginas de error

- La 404 devuelve estado 404, presenta un mensaje inequívoco, permite volver a `/es` y declara `noindex, follow`.
- `error.tsx` ofrece reintento y regreso al inicio ante errores inesperados dentro del árbol de rutas.
- No se disfraza un error como calculadora ni se crean páginas de error complejas.

## Headers de seguridad

Se aplican a todas las rutas:

- `X-Content-Type-Options: nosniff`;
- `Referrer-Policy: strict-origin-when-cross-origin`;
- `Permissions-Policy: camera=(), geolocation=(), microphone=()`.

No se añade CSP todavía. Una política útil debe partir del build y de los terceros realmente aprobados; anticipar analytics, verificación o AdSense produciría una lista ficticia o rompería integraciones. Phase 11 puede comenzar con `Content-Security-Policy-Report-Only`, observar violaciones, incorporar únicamente orígenes necesarios y después aplicar la política. HSTS debe habilitarse en el host HTTPS real, no durante desarrollo local.

## Privacy by design

- Los cálculos suceden en componentes cliente mediante funciones puras importadas.
- No existen llamadas `fetch`, XHR, beacon, almacenamiento local ni cookies en el código de aplicación.
- Inputs, escenarios y resultados no salen del navegador.
- No hay analytics, pixels, trackers, anuncios ni consentimiento.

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

Condiciones comprobadas:

- `/es` y las siete herramientas se prerenderizan estáticamente;
- no hay imágenes en `public/` ni componentes `next/image`;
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
- mensajes y resultados dinámicos anunciados.

Pendiente de revisión manual previa a producción:

- recorrido completo solo con teclado en navegador y sistema objetivo;
- contraste medido de todos los estados;
- zoom al 200 % sin pérdida;
- reflow a 320 px sin scroll horizontal;
- lector de pantalla en al menos una combinación representativa;
- revisión de nombres y orden de lectura del simulador;
- validación tras cualquier script de terceros.

No se afirma conformidad WCAG completa sin esa auditoría.

## AdSense readiness

No se integra publicidad ni se reservan huecos vacíos. Antes de activarla se necesitarán contenido y navegación aprobados, datos legales reales, privacidad/consentimiento actualizados, `ads.txt` si aplica, ubicaciones alejadas de inputs y botones, espacio dimensionado para evitar CLS y una nueva medición de rendimiento.

## Información necesaria para Phase 11

1. dominio adquirido;
2. variante canónica elegida: apex o `www`;
3. acceso o autorización para crear/vincular el proyecto de Vercel y gestionar DNS;
4. cuenta/propiedad de Search Console y método de verificación preferido;
5. identidad legal, contacto y jurisdicciones de lanzamiento;
6. decisión de licencia y visibilidad del repositorio;
7. responsable del lanzamiento y criterio de rollback;
8. confirmación de que analytics sigue fuera del primer deploy o proveedor/consentimiento aprobados si cambia.
