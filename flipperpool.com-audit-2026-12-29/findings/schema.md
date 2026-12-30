# Schema / Structured Data: 85/100

Marcado válido, coherente y por idioma; datos obligatorios presentes. Resta por un priceRange sin confirmar, el WebSite contradictorio entre idiomas y la falta de WebPage y enlaces entre nodos. La calle omitida no puntúa. Antes: 74.

## Lo que funciona
- 84 bloques JSON-LD válidos en 32 páginas.
- HomeAndConstructionBusiness con @id estable, datos legales centralizados y sin reseñas propias.
- Service y BreadcrumbList en las páginas de servicio, en el idioma de cada una.
- Nombre de sitio "Flipper Pool" coherente con og:site_name.

## Hallazgos

### [Medium] priceRange "€€€" publicado sin confirmar
El marcado declara un nivel de precios que el propietario no ha confirmado. Es recomendado, no obligatorio.

- Evidencia: src/layouts/Layout.astro: `priceRange: '€€€',`; sale en las 32 páginas.
- Arreglo: Quitarlo (ya quitado en fixes/01) hasta que el propietario lo confirme.
- Comprobar: Buscar "priceRange" en el HTML publicado: no debe aparecer.
- Esfuerzo: Low (Codebase/CMS)

### [Low] El mismo WebSite @id cambia de idioma según la página
Las páginas /, /en/, /de/ y /fr/ (y las interiores) definen https://flipperpool.com/#website con la misma url y un inLanguage distinto. No es un error de sintaxis, pero el nodo se contradice. Google admite un solo nombre de sitio por dominio, lo lee en la portada raíz y no admite nombres por subcarpeta (verificado). El nombre "Flipper Pool" es igual en todo el sitio y coincide con og:site_name: la guía se cumple. Además url va sin barra final y la canónica con barra (detalle menor).

- Evidencia: Layout.astro: `inLanguage: lang,` y `url: SITE_URL,` (SITE_URL = 'https://flipperpool.com', src/i18n/index.ts:7).
- Arreglo: Emitir el mismo bloque en todas las páginas: inLanguage ["es","en","de","fr"], url con barra y alternateName "Flipperpool".
- Comprobar: El bloque WebSite es idéntico en /, /en/, /de/ y /fr/.
- Esfuerzo: Low (Codebase/CMS)

### [Low] No hay WebPage y los nodos no están enlazados
Ninguna página declara WebPage. Service (8 páginas) no tiene @id ni serviceType, BreadcrumbList (12) no tiene @id, y el Service de la página no se relaciona con el servicio del catálogo (sale dos veces con nombres distintos). Todo es válido; mejora la comprensión de entidades (inferencia), sin resultado enriquecido nuevo. Las páginas de precio no necesitan un tipo especial: basta WebPage. No son Article (no muestran autor ni fecha, inferencia) ni Service.

- Evidencia: src/pages/[...service].astro: `const serviceSchema = id !== 'cost' && { '@type': 'Service', name: page.heading, ...` sin @id; 84 bloques en 32 páginas, ninguno WebPage.
- Arreglo: Aplicar el patrón de fixes/02 en la plantilla. Dejar hasOfferCatalog solo en las 4 portadas (como description), con @id <url de la página>#service en cada idioma, para que no choquen dos nombres del mismo @id en una página de servicio.
- Comprobar: validator.schema.org muestra WebPage enlazado a Service y BreadcrumbList sin nodos duplicados.
- Esfuerzo: Medium (Codebase/CMS)

### [Low] El favicon SVG no es cuadrado
El archivo sirve bien como logo, pero Google exige favicon 1:1 y este SVG es 166x149. También se declara favicon.ico, que sí es cuadrado, así que el impacto es pequeño. No es un problema de datos estructurados.

- Evidencia: public/favicon.svg: `viewBox="-6 -8 166 149"`; Layout.astro: `<link rel="icon" type="image/svg+xml" href="/favicon.svg?v=2" sizes="any" />`.
- Arreglo: Cambiar el viewBox a uno cuadrado (por ejemplo -6 -16.5 166 166).
- Comprobar: El viewBox tiene el mismo ancho y alto.
- Esfuerzo: Low (Codebase/CMS)

### [Info] sameAs usa un enlace corto de Google Maps
Es válido: responde 302 a la ficha "Flipper+Pool". No hace falta cambiarlo. Una URL larga y estable de la ficha sería algo más clara (conocimiento general).

- Evidencia: src/business.ts: `googleProfile: 'https://maps.app.goo.gl/xeCfpgNC7hsDHwUD7'`; curl: 302 a google.com/maps/place/Flipper+Pool/...
- Arreglo: Opcional: sustituirlo por la URL canónica de la ficha copiada desde el navegador.
- Comprobar: La URL abre la ficha correcta.
- Esfuerzo: Low (Codebase/CMS)

### [Info] El logo cumple la guía
SVG (formato admitido por Google Imágenes), 200, rastreable, mayor de 112x112 por su viewBox y se ve bien sobre blanco (rasterizado en local). No hay que cambiarlo.

- Evidencia: https://flipperpool.com/favicon.svg 200 image/svg+xml 27435 bytes; robots.txt `Allow: /`.
- Arreglo: Sin cambios. Si se cuadra el viewBox, sigue valiendo.
- Comprobar: La URL devuelve 200.
- Esfuerzo: Low (Codebase/CMS)

### [Info] FAQPage: no merece la pena
Google retiró el resultado enriquecido de preguntas frecuentes en mayo de 2026 (verificado en su registro de cambios). Añadir FAQPage no cambia nada en los resultados de Google y el beneficio para asistentes de IA no está demostrado. El texto visible de las preguntas ya se puede leer. No usar QAPage: no son preguntas de usuarios.

- Evidencia: Las portadas tienen 8 <details> y las páginas de servicio 4; no hay FAQPage. https://developers.google.com/search/updates#removing-faq-rich-result
- Arreglo: No añadirlo.
- Comprobar: Sin acción.
- Esfuerzo: Low (Codebase/CMS)

### [Info] Simulador: WebApplication no compensa
El resultado de aplicación de Google exige name, offers.price y además aggregateRating o review (verificado). No hay valoraciones de la herramienta y no se deben inventar. Sin ellas no hay resultado enriquecido; solo valor descriptivo, muy pequeño (inferencia).

- Evidencia: /simulador/ y sus 3 versiones solo tienen HomeAndConstructionBusiness y WebSite.
- Arreglo: No añadir WebApplication. Como mucho, un WebPage genérico.
- Comprobar: Sin acción.
- Esfuerzo: Low (Codebase/CMS)

### [Info] ImageObject con licencia para las fotos: sin beneficio claro
Sirve para los datos de autor y la etiqueta de licencia en Google Imágenes (contentUrl más creator, creditText, copyrightNotice o license). Una empresa de piscinas no vende licencias, y no consta quién hizo las fotos.

- Evidencia: La foto descargada piscina-vistas-denia-1600.webp no lleva EXIF ni XMP.
- Arreglo: No añadirlo. Reconsiderar solo si el propietario confirma autoría y quiere que se le acredite.
- Comprobar: Sin acción.
- Esfuerzo: Low (Codebase/CMS)

### [Info] Resto del marcado: válido y en el idioma correcto
84 bloques JSON-LD en 32 páginas, todos se analizan sin error; sin Microdata ni RDFa. El catálogo (nombres y descripciones) coincide con el texto visible en las 4 portadas; descripción de Service igual a la meta descripción de su página; inLanguage igual a html lang; BreadcrumbList con 2 elementos (mínimo cumplido). HomeAndConstructionBusiness tiene name y address (obligatorios). No hay valoraciones marcadas. areaServed difiere un poco entre el negocio (Alicante, Valencia, Costa Blanca) y Service (Dénia, Alicante, Valencia): no es un error.

- Evidencia: Análisis de raw/pages/*.html.
- Arreglo: Sin cambios. La dirección sin calle es decisión del propietario.
- Comprobar: Sin acción.
- Esfuerzo: Low (Codebase/CMS)

## Desde la auditoría del 2026-12-25
- Dirección sin calle en los datos estructurados: Se mantiene a propósito (decisión del propietario), sin penalización. No se ha comprobado si la ficha de Google oculta la calle.
- Servicios sin marcar: Corregido en construcción y reforma (8 páginas con Service) y los 3 servicios están en hasOfferCatalog. Mantenimiento no tiene página propia.
- Falta alternateName: Corregido: name "Flipper Pool", alternateName "Flipperpool".
- Falta Facebook en sameAs: No aplicado. Pendiente de confirmar (la auditoría anterior anotó que Facebook mostraba otro teléfono; no revisado hoy).

## TO CONFIRM
- Horario de atención (openingHoursSpecification).
- Rango de precios (priceRange): retirarlo mientras no se confirme.
- Facebook https://www.facebook.com/piscinasflipperpool/: si es el perfil oficial y con el teléfono correcto, añadirlo a sameAs.
- Autoría y derechos de las fotos (solo si se quiere ImageObject).

## Archivos de arreglo
- fixes/01-organization-schema.jsonld: versión de la portada en español (negocio + WebSite). Cambios: sin priceRange, @id en los servicios, garantía de 10 años en la obra nueva, WebSite con los 4 idiomas. En otros idiomas, usar los textos y URL de cada uno. En páginas interiores, omitir description y hasOfferCatalog.
- fixes/02-service-schema.jsonld: sustituye los bloques BreadcrumbList y Service de /construccion-piscinas-denia/. Necesita que la misma página siga llevando los nodos #business y #website.
- Las URL de imagen /_astro/ cambian al recompilar: generarlas desde el código, no pegarlas a mano.
- No garantizan resultados enriquecidos.

## Fuentes
Verificado hoy en developers.google.com: Organization (sin obligatorias; logo mínimo 112x112), LocalBusiness (name y address obligatorias), nombres de sitio, favicon 1:1, breadcrumbs, metadatos de imagen, app de software, retirada de FAQ.
Conocimiento general: no existe resultado enriquecido de Service (tampoco aparece en la galería consultada); enlaces de Maps; efecto de enlazar entidades; validez de los tipos en schema.org (WarrantyPromise, WebPage).

## No comprobado
- Rich Results Test y validator.schema.org (sin navegador).
- Qué muestra Google hoy (nombre del sitio, favicon, logo) ni Search Console.
- Contenido de la ficha de Google, Facebook e Instagram; la URL canónica por CID no se pudo verificar.
- HTML renderizado con JavaScript (el JSON-LD ya viene en el HTML del servidor).
