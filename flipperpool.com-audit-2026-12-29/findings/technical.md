# Technical SEO: flipperpool.com (30-12-2026)

**Nota: 88/100.** Rastreo, idiomas y HTTPS impecables. Resta: www pierde la ruta, sitemap con idiomas incompletos, página de error genérica y cabeceras. Los fallos de medición y los bloqueos por fútbol no restan: no dependen del SEO de la página o están sin confirmar. Antes: 84.

## Qué funciona

- 32 de 32 páginas responden 200, sin enlaces rotos, páginas huérfanas ni títulos, descripciones o H1 repetidos
- Los idiomas están bien enlazados entre sí en las 32 páginas y cada una tiene su canonical
- El contenido está en el HTML sin JavaScript (1.436 palabras en la portada)
- HTTPS con TLS 1.3, y http pasa a https en un salto
- robots.txt abierto y con el sitemap; ya no está el bloqueo de Cloudflare a rastreadores de IA
- Archivos con caché de un año, compresión zstd y HTTP/3
- La antigua /contacto.html redirige con 301
- Google ya enseña las cuatro portadas (Search Console, datos del 24 al 27 de diciembre)

## Hallazgos

### 1. [High] Analytics apunta un WhatsApp y un formulario en cada visita, aunque nadie escriba

La propiedad G-66DVYC9C4M tiene dos reglas que crean los eventos «whatsapp» y «formulario» con cada página vista, sin otra condición, y los dos cuentan como evento clave. Cada página vista con cookies aceptadas suma dos contactos falsos. No cambia la posición en Google, pero los datos no sirven para decidir. Si Google Ads importa esos eventos, también aprende de ellos (hay que mirarlo en la cuenta).

- Prueba: Configuración pública de la etiqueta (gtag/js?id=G-66DVYC9C4M): la única condición de las dos reglas es event_name = page_view. En el navegador, con los envíos a Google bloqueados, 4 de 4 visitas lanzan los dos eventos al aceptar cookies, sin tocar nada.
- Qué hacer: Borrar en Analytics las reglas «whatsapp» y «formulario». De paso, otras tres que ya no saltan nunca. Pasos en fixes/05-copy-and-offsite.md (parte 3).
- Esfuerzo: Low. Dónde: Off-Site Accounts.
- Cómo comprobarlo: En el informe en tiempo real, abrir la portada y aceptar cookies: sale page_view y no salen whatsapp ni formulario.

### 2. [Medium] Google Ads no cuenta los WhatsApp y sí los formularios que fallan

El activador de WhatsApp busca «whatsapp» en el enlace, pero el enlace de la web es wa.me: esa conversión no salta nunca. La del formulario salta al pulsar Enviar aunque falte un dato y no se mande nada. Las llamadas no se miden.

- Prueba: GTM-57TDNTNC. Con un clic real en WhatsApp solo sale el evento genérico «click». Con el formulario sin provincia no se llama a /api/contact, pero sí sale la conversión sHhpCJj45JgbEJiAgdAD. No hay activador para enlaces tel:.
- Qué hacer: WhatsApp: activador con la expresión regular wa\.me|whatsapp. Formulario: activador de evento personalizado «contacto_enviado», que la web lanza solo cuando el envío ha ido bien (código probado en fixes/06-cambios-de-codigo.patch).
- Esfuerzo: Low. Dónde: Off-Site Accounts.
- Cómo comprobarlo: Vista previa de Tag Manager: el clic en WhatsApp dispara su conversión; un formulario incompleto no dispara nada.

### 3. [Medium] www.flipperpool.com lleva siempre a la portada, sea cual sea la página

La portada redirige bien, y por eso el 29 de diciembre te dije que no tocaras nada. Pero solo vale para la portada: las demás páginas pierden la ruta. Un enlace a una página de servicio escrito con www acaba en la portada en español.

- Prueba: https://www.flipperpool.com/reforma-piscinas/ y /en/ responden 301 a https://flipperpool.com/ (repetido el 30 de diciembre).
- Qué hacer: En Cloudflare, Rules > Redirect Rules: patrón https://www.*, destino https://${1}, código 301 y «Preserve query string» activado. Es el ejemplo oficial de Cloudflare.
- Esfuerzo: Low. Dónde: Hosting/DNS.
- Cómo comprobarlo: curl -I https://www.flipperpool.com/reforma-piscinas/ devuelve Location: https://flipperpool.com/reforma-piscinas/

### 4. [Medium] La web puede no abrir en España durante algunos partidos de fútbol

Las dos direcciones de internet que reciben Google y Cloudflare para el dominio figuran en un registro público de bloqueos. Son compartidas con miles de webs de Cloudflare. Falta confirmarlo con clientes reales: desde esta conexión el dominio resuelve a otras dos direcciones que el registro no sigue.

- Prueba: hayahora.futbol: 188.114.96.5 y 188.114.97.5 bloqueadas por DIGI, MásMóvil, Movistar, Orange y Vodafone 13-14 días desde el 1 de noviembre, entre 80 y 112 horas según operador. La última vez, el 20 de diciembre, de 16:00 a 23:15 aproximadamente.
- Qué hacer: Abrir la web con datos móviles, sin wifi, en la próxima jornada de fútbol y con dos operadores. No cambiar nada antes de confirmarlo. La web corre en Cloudflare Workers, así que no basta con apagar el proxy.
- Esfuerzo: Low. Dónde: Hosting/DNS.
- Cómo comprobarlo: La web abre con datos móviles durante un partido en dos operadores distintos.

### 5. [Low] Falta la cabecera HSTS

Sigue pendiente desde la auditoría anterior. Hace que el navegador entre siempre por HTTPS.

- Prueba: La portada no envía Strict-Transport-Security. public/_headers solo tiene tres cabeceras.
- Qué hacer: Añadir «Strict-Transport-Security: max-age=31536000» en public/_headers. Incluido y probado en fixes/06.
- Esfuerzo: Low. Dónde: Codebase/CMS.
- Cómo comprobarlo: curl -I https://flipperpool.com/ muestra strict-transport-security.

### 6. [Low] La página de error es la de Astro: en inglés, sin marca y sin salida

Quien llega a una dirección que ya no existe no ve ni el nombre de la empresa ni un enlace a la portada. El código 404 sí es correcto.

- Prueba: Cualquier dirección inexistente responde 404 con la página por defecto. No existe src/pages/404.astro.
- Qué hacer: Crear src/pages/404.astro con la marca, un enlace a cada idioma y el teléfono. Incluida y probada en fixes/06.
- Esfuerzo: Low. Dónde: Codebase/CMS.
- Cómo comprobarlo: https://flipperpool.com/no-existe/ responde 404 con la marca y enlaces a los cuatro idiomas.

### 7. [Low] El sitemap declara los idiomas a medias

Solo 10 de las 32 direcciones llevan idiomas, y los simuladores en inglés y alemán solo se citan entre ellos, mientras que el HTML los enlaza con los cuatro. El HTML está bien; sobra la versión del sitemap.

- Prueba: sitemap-0.xml: /en/pool-simulator/ y /de/pool-simulator/ declaran solo de y en. El complemento de Astro empareja solo páginas con el mismo nombre en todos los idiomas.
- Qué hacer: Quitar la opción i18n de sitemap() en astro.config.mjs y dejar los idiomas en el HTML. Incluido y probado en fixes/06.
- Esfuerzo: Low. Dónde: Codebase/CMS.
- Cómo comprobarlo: sitemap-0.xml tiene 32 direcciones y ningún hreflang.

### 8. [Info] Las direcciones sin barra final redirigen con 307

Es el comportamiento normal de Cloudflare para archivos estáticos. Los enlaces internos ya llevan la barra.

- Prueba: /reforma-piscinas responde 307 a /reforma-piscinas/.
- Qué hacer: Sin cambios.
- Esfuerzo: Low. Dónde: Hosting/DNS.
- Cómo comprobarlo: Sin acción.

### 9. [Info] Sin Content-Security-Policy ni Permissions-Policy

Son protecciones extra, sin efecto en el SEO. Una política mal hecha rompería Tag Manager.

- Prueba: transport_check.py sobre la portada.
- Qué hacer: Opcional. Si se hace, empezar en modo solo informe.
- Esfuerzo: Medium. Dónde: Codebase/CMS.
- Cómo comprobarlo: Sin acción.

## Qué pasó con lo del 25 de diciembre

- www.flipperpool.com no redirige a flipperpool.com: A medias: ya redirige, pero siempre a la portada
- Falta la cabecera HSTS: Sigue abierto
- El sitemap no relaciona las traducciones legales: Sigue abierto
- Las URLs sin barra final redirigen con 307: Igual; no hace falta tocarlo

## Sin comprobar

- Si Google ha recogido ya las páginas de servicio y cómo está Bing: de Search Console solo se han visto las capturas del 29 de diciembre
- La cuenta de Google Ads y sus conversiones importadas
- Bloqueos vividos por clientes reales
