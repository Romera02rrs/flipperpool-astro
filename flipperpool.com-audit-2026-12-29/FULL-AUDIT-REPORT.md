# Auditoría SEO de flipperpool.com

29 y 30 de diciembre de 2026

Es una foto de la web publicada el 29 de diciembre. Muchos arreglos ya están hechos en el proyecto, a falta de publicarlos: cada hallazgo lo dice en «Qué hacer», y el resumen está en [ACTION-PLAN.md](ACTION-PLAN.md).

## 1. Veredicto

**78,4 sobre 100** (el 25 de diciembre, 69,3). Negocio local sin tienda: construcción, reforma y mantenimiento de piscinas.

La web está sana por dentro, Google ya enseña las cuatro portadas y ha mejorado mucho en cinco días. Lo que más la frena ahora: en portátiles el aviso de cookies tapa los botones de la portada, al buscaros por el nombre salen teléfonos que no son el vuestro y la galería no dice dónde está cada obra.

**Lo que más ayudaría:** que quien os busque vea siempre el mismo teléfono y, al entrar, tenga a la vista el botón y vuestras obras, con su pueblo y sus medidas.

Los tres frenos:

1. En portátiles, el aviso de cookies tapa los dos botones de la portada.
2. Al buscaros por el nombre salen teléfonos que no son el vuestro, y el punto de vuestra ficha de Google cae en el mar. QDQ ya la arreglaste.
3. La galería no dice dónde está cada obra, de cuándo es ni qué medidas tiene.

**No es SEO, pero corre más prisa:** Analytics apunta dos contactos falsos en cada página vista con cookies aceptadas. Si hay campañas de Google Ads que usen esos datos, están aprendiendo de contactos que no existen.

La nota es una valoración propia de esta auditoría, no una métrica de Google.

## 2. Qué se ha mirado y qué no

| Dato | Valor |
|---|---|
| Páginas rastreadas | 32 de 32: 4 portadas, 12 de servicio, 4 simuladores y 12 legales |
| Direcciones en el sitemap | 32 |
| Versión revisada | La publicada, igual que el último commit (de3e5a3) |
| Herramientas | Rastreo propio, Playwright, Lighthouse 13.8.0 en local, etiquetas públicas de Google, buscador web y código del proyecto |
| Search Console | Solo tus capturas del 29 de diciembre |
| Sin acceso | Analytics, Google Ads, CrUX, PageSpeed, DataForSEO, Bing Webmaster y Common Crawl |

- De Search Console solo se han visto tus capturas del 29 de diciembre. Las páginas de servicio son posteriores a esos datos.
- Sin acceso a Analytics, Google Ads ni a la ficha de Google: no se sabe cuántas visitas hay ni si Ads usa los contactos falsos.
- Las búsquedas de prueba se hicieron con el buscador que usa Claude, que no es Google España. No valen como posición.
- El rendimiento es de laboratorio, no de usuarios reales. El simulador no se puede medir bien sin tarjeta gráfica.
- Nada se ha probado en Safari ni en un móvil de verdad.
- Los bloqueos por fútbol salen de un registro público, sin confirmar con clientes.
- Varias fichas no se dejaron abrir: sus datos salen del resumen del buscador.
- Enlaces entrantes sin medir.

## 3. Notas

| Categoría | Peso | Antes | Ahora | Puntos | Lo principal |
|---|---|---|---|---|---|
| Técnica | 22 % | 84 | 88 | 19,36 | Rastreo e idiomas impecables. Fallan la medición de contactos y la redirección de www |
| Contenido | 23 % | 55 | 66 | 15,18 | Buenos textos. Falta prueba concreta: obras con datos y reseñas con autor |
| Páginas (on-page) | 20 % | 62 | 78 | 15,6 | El aviso de cookies tapa los botones en portátiles |
| Datos estructurados | 10 % | 74 | 85 | 8,5 | Válidos. Sobra un nivel de precios sin confirmar |
| Rendimiento | 10 % | 93 | 88 | 8,8 | Muy rápida, pero las páginas interiores saltan en muchos móviles |
| Asistentes de IA | 10 % | 60 | 66 | 6,6 | Pueden leer la web, pero fuera encuentran datos viejos |
| Imágenes | 5 % | 62 | 88 | 4,4 | Fotos propias y ligeras |
| **Total** | 100 % | 69,3 | **78,4** | 78,44 |  |

Rendimiento baja aunque la web va más ligera: el salto en móviles se ha medido ahora por primera vez.

## 4. Búsquedas y preguntas

### Lo que ya enseña Search Console

Son cuatro días, del 24 al 27 de diciembre: sirven para saber que Google ya os enseña, no para sacar conclusiones. En total, 103 apariciones y 3 clics, con 4 páginas indexadas. Google no enseña las búsquedas que hace muy poca gente, así que la lista no suma 103.

- Por vuestro nombre: «flipper pool», 10 apariciones y 2 clics.
- Gente que aún no os conoce: «construcciones piscinas» (7), «cheap inground pool builder» (5), «piscinas denia» (3) y seis más en inglés con 1 cada una, sin clics.
- Por página: portada en español, 66; inglesa, 22; alemana, 4; francesa, 1. Las direcciones antiguas con www, 23.
- Por país: España, 89; Alemania, 5; Reino Unido, 3; Francia, 2; y otros cuatro con 1.

### Búsquedas que os interesan

Volumen y posición sin medir. Dificultad y oportunidad son una estimación a ojo de lo que sale. El asterisco marca que se probó una búsqueda parecida, no la misma. Las direcciones en cursiva aún no existen.

| Búsqueda | Para | Dificultad | Oportunidad | Quién sale | Qué hacer | Página |
|---|---|---|---|---|---|---|
| construcción de piscinas en Dénia | Contratar | Media | Alta | Cronoshare, Habitissimo | Mejorar la página que ya hay | /construccion-piscinas-denia/ |
| reforma de piscinas Dénia / Jávea | Contratar | Baja | Alta | Cronoshare, Habitissimo * | Mejorar la página que ya hay | /reforma-piscinas/ |
| cambiar gresite piscina precio | Comparar | Media | Alta | Habitissimo, Cronoshare | Sección en reforma; página propia si hay obras antes/después | /reforma-piscinas/ |
| reparación de fugas piscina Jávea Dénia | Contratar | Baja | Media | Telefuga, notas de prensa, Cronoshare * | Sección en reforma, solo si se detectan fugas | /reforma-piscinas/ |
| mantenimiento de piscinas Dénia | Contratar | Media | Media | TrustLocal, Habitissimo * | Decidir en enero si hacer página | */mantenimiento-piscinas/* |
| cuánto cuesta una piscina de obra 8x4 | Comparar | Alta | Media | Idealista, Cronoshare, Habitissimo * | Mejorar la página que ya hay | /precio-piscina-obra/ |
| licencia de obra piscina Dénia | Informarse | Baja | Media | PDF del ayuntamiento, Certicalia | Crear guía (solo con datos verificados) | */licencia-piscina-denia/* |
| empresa de piscinas gunitado Jávea Moraira Calpe | Comparar | Media | Alta | Habitissimo, TrustLocal, javea.com, First Estate | Añadir obras reales | /construccion-piscinas-denia/ |
| piscinas de obra Jávea | Contratar | Media | Alta | Construma, Gunitec * | Obras reales en Jávea; página de municipio aún no | /construccion-piscinas-denia/ |
| piscinas de obra Moraira | Contratar | Media | Media | First Estate, Construma * | Obras reales | /construccion-piscinas-denia/ |
| piscinas de obra Calpe | Contratar | Media | Media | Habitissimo * | Obras reales | /construccion-piscinas-denia/ |
| piscinas de obra Gandía Oliva | Contratar | Baja | Media | TrustLocal, Habitissimo, Cronoshare | Obras reales en Gandía/Oliva | /construccion-piscinas-denia/ |
| piscina desbordante Costa Blanca | Comparar | Media | Media | Kevin Jones, Construma * | Crear página con obras propias | */piscinas-desbordantes/* |
| pool builders Javea Moraira | Contratar | Media | Alta | First Estate, javea.com, Kevin Jones * | Mejorar la página que ya hay | /en/pool-construction-denia/ |
| concrete pool construction Javea Moraira | Comparar | Media | Media | First Estate, Fluidra | Mejorar la página que ya hay | /en/pool-construction-denia/ |
| pool renovation Javea Denia | Contratar | Baja | Alta | javea.com, Telefuga, Euro Weekly News * | Mejorar la página que ya hay | /en/pool-renovation/ |
| pool leak repair Javea Denia | Contratar | Baja | Media | Leak Tech, Telefuga, Deep6 * | Solo si se ofrece | /en/pool-renovation/ |
| pool cost Spain Costa Blanca | Comparar | Alta | Media | - | Mejorar la página que ya hay | /en/pool-cost/ |
| Poolbau Dénia Costa Blanca | Contratar | Baja | Alta | First Estate, webs de construcción general * | Mejorar la página que ya hay | /de/poolbau-denia/ |
| Poolsanierung Costa Blanca | Contratar | Baja | Media | - | Mejorar la página que ya hay | /de/poolsanierung/ |
| Was kostet ein Pool in Spanien | Informarse | Media | Baja | - | Mantener | /de/pool-kosten/ |
| rénovation piscine Jávea Dénia | Contratar | Baja | Media | TrustLocal, First Estate * | Mejorar la página que ya hay | /fr/renovation-piscine/ |
| construction piscine Dénia | Contratar | Baja | Media | - | Mejorar la página que ya hay | /fr/construction-piscine-denia/ |

### Preguntas

Tres salen de titulares vistos en el buscador; las demás son las que esperaría de un cliente.

| Pregunta | ¿La responde la web? | Página |
|---|---|---|
| ¿Cuánto cuesta una piscina de obra (8x4)? | A medias: explica de qué depende, sin cifras | /precio-piscina-obra/ |
| ¿Cuánto cuesta reformar una piscina o cambiar el gresite? | A medias: dice que depende, sin cifras | /reforma-piscinas/ |
| ¿Cuánto se tarda en construirla? | Sí: una semana de obra una vez contratada | /construccion-piscinas-denia/ |
| ¿Necesito licencia en Dénia o Jávea y quién la tramita? | A medias: dice que hace falta, no quién la tramita | /construccion-piscinas-denia/ |
| ¿A qué distancia de la linde puede ir? | A medias: «depende del municipio» | /construccion-piscinas-denia/ |
| ¿Cómo sé si mi piscina pierde agua? | Sí: la prueba del cubo | /reforma-piscinas/ |
| ¿Se puede reparar una fuga sin obras o sin vaciar? | No. Solo dice que para cambiar el gresite o impermeabilizar se vacía | /reforma-piscinas/ |
| ¿Reformáis piscinas que no habéis construido? | Sí | /reforma-piscinas/ |
| ¿Gunitado, poliéster o prefabricada? | A medias: explica el gunitado, no compara | /construccion-piscinas-denia/ |
| ¿Cuánto más cuesta una desbordante? | A medias: dice que es más cara y por qué | /precio-piscina-obra/ |
| ¿Qué incluye el mantenimiento y cada cuánto se hace? | No: solo hay una tarjeta en la portada | */mantenimiento-piscinas/* |
| ¿Qué garantía tiene? | Sí: 10 años. No dice qué cubre | /construccion-piscinas-denia/ |

## 5. Competencia y huecos

Empresas de la zona que salieron en las búsquedas: First Estate en cuatro, Construma en tres e Hidráulicas Miñana en una. Se han leído sus webs en parte.

| Aspecto | Vosotros | First Estate, Construma e Hidráulicas Miñana | Quién gana |
|---|---|---|---|
| Páginas de servicio | Construcción, reforma, precio y simulador. Sin mantenimiento | Miñana: unas nueve, con mantenimiento. Construma: construcción, ecológicas y tienda. First Estate: una por idioma | Miñana |
| Texto en la página de construcción | Unas 550 palabras | Miñana: 1.300-1.500. First Estate: unas 1.000. Construma: unas 65 | Miñana |
| Precios | Ninguno en la página de precio. En la portada, 20.000 € como ejemplo | Ninguno los da. Miñana solo dice que una desbordante cuesta un 30-50 % más | Empate |
| Obras con municipio | Solo una foto nombra Dénia | Construma: fichas con Jávea y Moraira. Miñana: fotos sin municipio | Construma |
| Idiomas | Cuatro: es, en, de, fr | First Estate: cinco. Construma: tres. Miñana: uno | First Estate |
| Reseñas | Cinco frases resumidas, sin nota ni total | Según TrustLocal, Miñana tiene un 4,7 en Google con 75 reseñas y Construma un 4,1 con 14. En sus webs no las enseñan | En la web, vosotros. En cantidad, Miñana |
| Guías o blog | Preguntas frecuentes, sin guías | Miñana y Construma tienen blog | Ellos |
| Garantía y plazo | 10 años y una semana de obra, a la vista | First Estate: 8-12 semanas, sin garantía a la vista. Los otros dos no dicen nada | Vosotros |
| Herramientas | Simulador con foto de tu jardín | Ninguna vista | Vosotros |
| Premios | Ninguno en la web | Construma enseña premios del sector | Construma |

Aparte, Jiménez Piscinas, por la que preguntaste el 29: su página tiene 223 palabras, «Copyright © 2014» y ningún sitemap. Lo que le ayuda es un título casi calcado a la búsqueda («Empresa de construcción, diseño y mantenimiento de piscinas en Dénia») y, seguramente, los años que lleva publicada. Vuestra página de construcción, de unas 550 palabras, ya va a por esa búsqueda.

Lo que falta, por orden:

| Tema | Quién lo tiene | Por qué | Prioridad | Esfuerzo |
|---|---|---|---|---|
| Obras reales con municipio (/obras/) | Construma: fichas con Jávea y Moraira | Es la base para cualquier búsqueda por municipio | Alta | Medio |
| Mantenimiento (/mantenimiento-piscinas/) | Miñana y Multiservicios DyD | Se ofrece en la portada y no tiene página. A decidir a finales de enero | Media | Bajo |
| Cambio de gresite (/cambio-gresite/) | Solo salen directorios | Hoy es un párrafo corto dentro de reforma | Media | Medio |
| Licencia de piscina en la Marina Alta | PDF municipales y Certicalia | Nadie lo explica claro. La página de construcción ya lo cuenta para Dénia, con enlace a la ordenanza | Media | Medio |
| Piscinas desbordantes (/piscinas-desbordantes/) | Construma y Kevin Jones | Salen en varias páginas, sin una propia | Baja | Medio |
| Precios orientativos en la página de coste existente | Portales, con cifras genéricas | Descartado: no quieres precios en la web | Baja | Bajo |
| Enlaces del cuerpo de la portada a construcción, reforma y precio | Sin comparar | Están en el pie, como querías. Los enlaces en las tarjetas son opcionales (fixes/07) | Baja | Bajo |

Las páginas nuevas solo valen la pena con material propio. No hagáis una página casi igual por cada pueblo. Y el blog, como ya hablamos, puede esperar.

## 6. Asistentes de IA y fichas

Los asistentes pueden entrar y leer la web sin problemas. Lo que falla es lo que encuentran fuera: datos viejos de otras fichas y, en el buscador que usa Claude, ni rastro de la web.

- Rastreadores de búsqueda y de entrenamiento: todos permitidos.
- Comprobaciones de Lighthouse para agentes: 3 de 3.
- llms.txt: presente y correcto. Solo hay que matizar el 30 %, que copia de las preguntas frecuentes.
- Facilidad para citar el texto: 66 sobre 100 (estimación).

### Prueba de búsqueda (Search & Entity Grounding Check, WebSearch Proxy)

Foto puntual con un buscador que no es Google España ni un asistente real. Sirve para orientarse, no como posición. La octava consulta se hizo el 30 de diciembre con el modo ampliado.

| Búsqueda | ¿Salís? | ¿Sale la web? | Qué sale | Errores |
|---|---|---|---|---|
| Flipperpool piscinas Dénia | No | No | denia.net, denia.es, airbnb.com, skyscanner.net | - |
| flipperpool.com | No | No | pinside.com, kineticist.com, flippa.com | Confusión de entidad: solo el pinball 'Flipper Pool' de 1965 |
| "Flipperpool" constructores piscinas Dénia reseñas teléfono 661 260 491 | No | No | cronoshare.com, habitissimo.es, trustpilot.com, javea.com | El resumen dice que no encuentra nada de la empresa |
| construcción de piscinas de obra en Dénia | No | No | cronoshare.com, habitissimo.es, houzz.co.uk, que.es | - |
| pool builders Dénia Jávea Moraira Costa Blanca | No | No | firstestateconstruction.com, vctbuilders.s3.amazonaws.com, calpeonline24.com, thinkspain.com | - |
| Poolbau Denia Costa Blanca Pool bauen lassen | No | No | traum-ferienwohnungen.de, ferienhausmiete.de, holidu.de, vctbuilders.s3.amazonaws.com | - |
| "Flipper Pool" Dénia piscinas | No | No | iasoglobal.com, denia.net, airbnb.com, wallapop.com | Confusión de entidad: 'Flipper' es una línea de piscinas desmontables de IASO |
| Flipper Pool constructores de piscinas Dénia flipperpool.com | Sí | No | facebook.com, qdq.com, thinkspain.com, piscinas.com | El resumen da los teléfonos 661 260 492 y 673 45 98 21 y la calle Hermita 41 |

### Fichas de la empresa

Datos buenos: Flipper Pool, +34 661 260 491, flipperpool.com, Dénia, sin calle.

| Ficha | Estado | Qué pasa |
|---|---|---|
| [Google](https://maps.app.goo.gl/xeCfpgNC7hsDHwUD7) | Corregir | El punto cae en el Atlántico. El resto de la ficha no se puede leer desde fuera |
| [Facebook](https://www.facebook.com/piscinasflipperpool/) | Mirar y corregir | Se llama «Flipper Pool Piscinas». El 673 45 98 21 sale en el buscador; puede que ya lo hayas cambiado |
| [Instagram](https://www.instagram.com/flipper_pool/) | Comprobar | Nombre correcto. Falta comprobar el enlace y la biografía |
| [QDQ](https://www.qdq.com/flipper-pool-piscinas-366492) | Casi bien | Teléfono y web bien. Enseña la calle («espigol 14 14») y «Cómo llegar» |
| [Piscinas.com](https://www.piscinas.com/empresas/flipperpool) | Mirar y corregir | Se llama «Flipperpool» y da la calle Hermita 41, según el buscador. Desde aquí no abre |
| [thinkSPAIN](https://www.thinkspain.com/spain-listings/o7179) | Nada que hacer | La página ya no existe (404). El buscador aún la recuerda con Hermita 41 y 661 260 492 |
| [todosbiz](https://www.todosbiz.es/flipper-pool-piscinas-swimming-pools-661-26-04-91) | Mirar y corregir | Calle Sertori 22, según el buscador. No deja abrirla desde aquí |
| [Angloinfo](https://www.angloinfo.com/costa-blanca/directory/costa-blanca-swimming-pool-construction-528) | Nada que hacer | La página ya no existe (404). El buscador aún la recuerda con Sertori 22 |
| comerciosyservicios.com | Pedir que lo quiten | Vuestro nombre con el teléfono (690 070 245) y la dirección de otra empresa, en Móstoles. Hay al menos dos páginas |

## 7. Cinco arreglos para copiar y pegar

El 1, el 2 y el 4 ya están hechos; los dos primeros, a falta de publicarlos. Quedan el 3 y el 5.

**1. El parche de código.** Ya probado en una copia. Qué cambia y cómo comprobarlo, en [fixes/README.md](fixes/README.md).

```
git apply flipperpool.com-audit-2026-12-29/fixes/06-cambios-de-codigo.patch
```

**2. La pregunta «¿Una piscina revaloriza la vivienda?».** Es la misma frase que ya tenéis en la portada. En `src/i18n/es.ts:289`; los otros tres idiomas, en [fixes/05](fixes/05-copy-and-offsite.md).

> Sí. Según Fotocasa (2026), las viviendas con piscina alcanzan precios hasta un 30 % superiores en algunas ciudades de España.

**3. Analytics y Tag Manager.** En Analytics, borrar las reglas `whatsapp` y `formulario`. En Tag Manager, dos activadores:

- WhatsApp: «Click URL coincide con la expresión regular» `wa\.me|whatsapp`
- Formulario: evento personalizado `contacto_enviado` (después de publicar el parche)

**4. www en Cloudflare.** Patrón `https://www.*`, destino `https://${1}`, código 301 y «Preserve query string».

**5. Descripción para las fichas.** En inglés también, en [fixes/05](fixes/05-copy-and-offsite.md).

> Empresa familiar de Dénia que construye, reforma y mantiene piscinas de obra de hormigón gunitado en las provincias de Alicante y Valencia desde 1991. Más de 1.000 piscinas construidas y 10 años de garantía de obra. Visitamos tu terreno gratis y te damos un presupuesto cerrado: el precio acordado es el que pagas. Atendemos en el idioma de cada cliente.

## 8. Hallazgos

«Código» es el proyecto, «Cuentas» son Google, Facebook y los directorios, y «Cloudflare» es el panel del dominio.

### 8.1. Técnica: 88/100

Funciona:

- 32 de 32 páginas responden 200, sin enlaces rotos, páginas huérfanas ni títulos, descripciones o H1 repetidos
- Los idiomas están bien enlazados entre sí en las 32 páginas y cada una tiene su canonical
- El contenido está en el HTML sin JavaScript (1.436 palabras en la portada)
- HTTPS con TLS 1.3, y http pasa a https en un salto
- robots.txt abierto y con el sitemap; ya no está el bloqueo de Cloudflare a rastreadores de IA
- Archivos con caché de un año, compresión zstd y HTTP/3
- La antigua /contacto.html redirige con 301
- Google ya enseña las cuatro portadas (Search Console, datos del 24 al 27 de diciembre)

#### [Alta] Analytics apunta un WhatsApp y un formulario en cada visita, aunque nadie escriba

La propiedad G-66DVYC9C4M tiene dos reglas que crean los eventos «whatsapp» y «formulario» con cada página vista, sin otra condición, y los dos cuentan como evento clave. Cada página vista con cookies aceptadas suma dos contactos falsos. No cambia la posición en Google, pero los datos no sirven para decidir. Si Google Ads importa esos eventos, también aprende de ellos (hay que mirarlo en la cuenta).

- **Prueba:** Configuración pública de la etiqueta (gtag/js?id=G-66DVYC9C4M): la única condición de las dos reglas es event_name = page_view. En el navegador, con los envíos a Google bloqueados, 4 de 4 visitas lanzan los dos eventos al aceptar cookies, sin tocar nada.
- **Qué hacer:** Borrar en Analytics las reglas «whatsapp» y «formulario». De paso, otras tres que ya no saltan nunca. Pasos en fixes/05-copy-and-offsite.md (parte 3).
- **Comprobar:** En el informe en tiempo real, abrir la portada y aceptar cookies: sale page_view y no salen whatsapp ni formulario.
- Esfuerzo bajo · Cuentas

#### [Media] Google Ads no cuenta los WhatsApp y sí los formularios que fallan

El activador de WhatsApp busca «whatsapp» en el enlace, pero el enlace de la web es wa.me: esa conversión no salta nunca. La del formulario salta al pulsar Enviar aunque falte un dato y no se mande nada. Las llamadas no se miden.

- **Prueba:** GTM-57TDNTNC. Con un clic real en WhatsApp solo sale el evento genérico «click». Con el formulario sin provincia no se llama a /api/contact, pero sí sale la conversión sHhpCJj45JgbEJiAgdAD. No hay activador para enlaces tel:.
- **Qué hacer:** La parte de la web está hecha, a falta de publicarla. Los dos activadores los cambias tú. WhatsApp: activador con la expresión regular wa\.me|whatsapp. Formulario: activador de evento personalizado «contacto_enviado», que la web lanza solo cuando el envío ha ido bien (código probado en fixes/06-cambios-de-codigo.patch).
- **Comprobar:** Vista previa de Tag Manager: el clic en WhatsApp dispara su conversión; un formulario incompleto no dispara nada.
- Esfuerzo bajo · Cuentas

#### [Media] www.flipperpool.com lleva siempre a la portada, sea cual sea la página

La portada redirige bien, y por eso el 29 de diciembre te dije que no tocaras nada. Pero solo vale para la portada: las demás páginas pierden la ruta. Un enlace a una página de servicio escrito con www acaba en la portada en español.

- **Prueba:** https://www.flipperpool.com/reforma-piscinas/ y /en/ responden 301 a https://flipperpool.com/ (repetido el 30 de diciembre).
- **Qué hacer:** Arreglado por ti el 30 de diciembre y comprobado: ya lleva a la misma página. En Cloudflare, Rules > Redirect Rules: patrón https://www.*, destino https://${1}, código 301 y «Preserve query string» activado. Es el ejemplo oficial de Cloudflare.
- **Comprobar:** curl -I https://www.flipperpool.com/reforma-piscinas/ devuelve Location: https://flipperpool.com/reforma-piscinas/
- Esfuerzo bajo · Cloudflare

#### [Media] La web puede no abrir en España durante algunos partidos de fútbol

Las dos direcciones de internet que reciben Google y Cloudflare para el dominio figuran en un registro público de bloqueos. Son compartidas con miles de webs de Cloudflare. Falta confirmarlo con clientes reales: desde esta conexión el dominio resuelve a otras dos direcciones que el registro no sigue.

- **Prueba:** hayahora.futbol: 188.114.96.5 y 188.114.97.5 bloqueadas por DIGI, MásMóvil, Movistar, Orange y Vodafone 13-14 días desde el 1 de noviembre, entre 80 y 112 horas según operador. La última vez, el 20 de diciembre, de 16:00 a 23:15 aproximadamente.
- **Qué hacer:** Abrir la web con datos móviles, sin wifi, en la próxima jornada de fútbol y con dos operadores. No cambiar nada antes de confirmarlo. La web corre en Cloudflare Workers, así que no basta con apagar el proxy.
- **Comprobar:** La web abre con datos móviles durante un partido en dos operadores distintos.
- Esfuerzo bajo · Cloudflare

#### [Baja] Falta la cabecera HSTS

Sigue pendiente desde la auditoría anterior. Hace que el navegador entre siempre por HTTPS.

- **Prueba:** La portada no envía Strict-Transport-Security. public/_headers solo tiene tres cabeceras.
- **Qué hacer:** Hecho el 30 de diciembre; falta publicarlo. Añadir «Strict-Transport-Security: max-age=31536000» en public/_headers. Incluido y probado en fixes/06.
- **Comprobar:** curl -I https://flipperpool.com/ muestra strict-transport-security.
- Esfuerzo bajo · Código

#### [Baja] La página de error es la de Astro: en inglés, sin marca y sin salida

Quien llega a una dirección que ya no existe no ve ni el nombre de la empresa ni un enlace a la portada. El código 404 sí es correcto.

- **Prueba:** Cualquier dirección inexistente responde 404 con la página por defecto. No existe src/pages/404.astro.
- **Qué hacer:** Hecho el 30 de diciembre; falta publicarlo. Crear src/pages/404.astro con la marca, un enlace a cada idioma y el teléfono. Incluida y probada en fixes/06.
- **Comprobar:** https://flipperpool.com/no-existe/ responde 404 con la marca y enlaces a los cuatro idiomas.
- Esfuerzo bajo · Código

#### [Baja] El sitemap declara los idiomas a medias

Solo 10 de las 32 direcciones llevan idiomas, y los simuladores en inglés y alemán solo se citan entre ellos, mientras que el HTML los enlaza con los cuatro. El HTML está bien; sobra la versión del sitemap.

- **Prueba:** sitemap-0.xml: /en/pool-simulator/ y /de/pool-simulator/ declaran solo de y en. El complemento de Astro empareja solo páginas con el mismo nombre en todos los idiomas.
- **Qué hacer:** Hecho el 30 de diciembre; falta publicarlo. Quitar la opción i18n de sitemap() en astro.config.mjs y dejar los idiomas en el HTML. Incluido y probado en fixes/06.
- **Comprobar:** sitemap-0.xml tiene 32 direcciones y ningún hreflang.
- Esfuerzo bajo · Código

Para saber, sin acción:

- **Las direcciones sin barra final redirigen con 307.** Es el comportamiento normal de Cloudflare para archivos estáticos. Los enlaces internos ya llevan la barra.
- **Sin Content-Security-Policy ni Permissions-Policy.** Son protecciones extra, sin efecto en el SEO. Una política mal hecha rompería Tag Manager.

### 8.2. Contenido: 66/100

Funciona:

- Textos sin relleno en las 32 páginas
- Fotos de obras propias en lugar de imágenes de banco
- Páginas de servicio con datos locales de verdad: Les Marines, Les Rotes, el Montgó, la prueba del cubo para detectar fugas
- El recorte de prensa de 1991: una prueba que la competencia no tiene
- Plazos, años y número de piscinas coinciden en los cuatro idiomas

#### [Media] Los 20.000 € de la portada no encajan con la página de precio

«Una inversión en tu casa» pone «Construir la piscina: 20.000 €» como ejemplo, y la nota de debajo lo aclara. Cuando lo escribiste no existía la página de precio. Ahora esa página dice «no damos un precio sin ver antes el sitio» y el chat no puede dar cifras, así que quien compara presupuestos puede leer los 20.000 € como vuestra tarifa.

- **Prueba:** es.ts:260 y en, de y fr.ts:257, frente a services.ts:153.
- **Qué hacer:** Hecho el 30 de diciembre; falta publicarlo. Es un ejemplo y la etiqueta ya lo dice. Si es un precio real, decir de qué piscina y repetirlo en la página de precio. Si es solo un ejemplo, basta con decirlo en la etiqueta: «Construir la piscina (ejemplo)». Los cuatro idiomas, en fixes/05 (parte 2.1).
- **Comprobar:** La etiqueta dice que es un ejemplo, o la portada y la página de precio dan el mismo dato.
- Esfuerzo bajo · Código

#### [Media] La pregunta sobre revalorización promete más que vuestro bloque de la portada

El bloque lo cuenta bien: el 30 % es el máximo y solo «en algunas ciudades de España». La pregunta frecuente se salta esa parte y lo aplica directamente a una casa de 200.000 €. Como llms.txt copia las preguntas, un asistente de IA puede acabar diciendo que en Dénia sube un 30 %, y la fuente no da cifra para Alicante ni Valencia.

- **Prueba:** es.ts:257 y :264 (el bloque) frente a es.ts:289 (la pregunta); en en, de y fr.ts, línea 286. Fuente: https://diariodeavisos.elespanol.com/2026/08/vivienda-encarecer-santa-cruz-piscina/
- **Qué hacer:** Hecho el 30 de diciembre; falta publicarlo. Usar en la pregunta la misma frase del bloque. Está en los cuatro idiomas en fixes/05 (parte 1.1).
- **Comprobar:** La pregunta y /llms.txt dicen «en algunas ciudades de España».
- Esfuerzo bajo · Código

#### [Media] Las páginas de servicio callan lo que decide la contratación

Están bien escritas, pero no dicen quién tramita el permiso, qué incluye el presupuesto, qué entra en la semana de obra, cuánto dura una reforma ni si tiene garantía. Tampoco enseñan obras ni reseñas: hay una foto y ya está.

- **Prueba:** Entre 439 y 616 palabras de texto principal. La de precio aconseja pedir por escrito «quién se ocupa de los permisos», y no dice si lo hacéis vosotros.
- **Qué hacer:** Hecho el 30 de diciembre; falta publicarlo. Queda por saber cuánto dura una reforma y si tiene garantía. Añadir «Qué incluye», «Permisos», «La semana de obra» y «Cuánto dura una reforma», tres o cuatro fotos de obras del mismo tipo y dos reseñas.
- **Comprobar:** Las 12 páginas responden permisos, qué incluye, plazo y garantía.
- Esfuerzo medio · Código

#### [Media] La galería no dice dónde, cuándo ni qué medidas tiene cada obra

Son diez fotos propias y buenas, pero solo una nombra un sitio (Dénia). Sin municipio, año ni medidas no demuestran que trabajáis en Jávea, Moraira o Calpe. Construma, uno de los competidores vistos, sí nombra Jávea y Moraira.

- **Prueba:** es.ts, gallery.works: «En el jardín», «Líneas modernas», «Casa de campo»…
- **Qué hacer:** Poner municipio, año, medidas y obra nueva o reforma en cada foto, con permiso del cliente. Con seis o más, crear una página de obras.
- **Comprobar:** Cada obra muestra al menos municipio, año y medidas.
- Esfuerzo medio · Código

#### [Media] Las reseñas no llevan autor ni fecha

Son cinco reseñas resumidas, como pediste, pero todas van firmadas igual: «Reseña en Google». Sin nombre ni fecha, nadie sabe de quién es cada una y convencen menos.

- **Prueba:** es.ts:236-250: «Reseñas de nuestra ficha de Google, resumidas.»
- **Qué hacer:** Dejarlas igual de cortas y añadir a cada una el nombre o las iniciales y la fecha.
- **Comprobar:** Cada reseña lleva autor y fecha, y se encuentra en la ficha de Google.
- Esfuerzo bajo · Código

#### [Media] La garantía cambia según el idioma y nadie explica qué cubre

En español es «garantía de obra». En inglés y francés, la portada la llama «estructural», que cubre menos. Ninguna página dice qué entra y qué no.

- **Prueba:** en.ts:69 «Years structural warranty», fr.ts:69 «Ans de garantie structurelle».
- **Qué hacer:** Hecho el 30 de diciembre; falta publicarlo. Todos los idiomas dicen garantía de obra, y que la fontanería y la electricidad llevan la suya, escrita en el presupuesto. Igualar los textos ya (fixes/05, parte 1.3) y añadir un párrafo con lo que cubre cuando lo confirmes.
- **Comprobar:** «structural» y «structurelle» no salen en en.ts ni fr.ts.
- Esfuerzo bajo · Código

#### [Media] No se sabe quién hay detrás

La web dice «empresa familiar» y «3 generaciones», pero no hay un nombre, una cara ni una historia. Quien va a meter una obra en su casa quiere saber con quién trata.

- **Prueba:** Ningún nombre de persona en el texto visible de la portada.
- **Qué hacer:** Un bloque corto de «Quiénes somos» con nombres, qué hace cada uno y una foto, si os parece bien.
- **Comprobar:** La web nombra al menos a quien hace la visita.
- Esfuerzo medio · Código

#### [Baja] Faltan «gratis» en la portada y «en tu idioma» en reforma y precio

La portada dice que la visita es «sin compromiso», no que es gratis. Y las páginas de reforma y precio en inglés, alemán y francés no dicen que atendéis en ese idioma, cuando es donde llega quien ha comprado una casa con piscina vieja.

- **Prueba:** es.ts:284 y :318 y sus equivalentes. En services.ts, el idioma solo se menciona en las páginas de construcción.
- **Qué hacer:** Hecho el 30 de diciembre; falta publicarlo. Textos listos en fixes/05 (partes 1.4 y 1.6).
- **Comprobar:** Las cuatro portadas dicen que la visita es gratis y las seis páginas mencionan el idioma.
- Esfuerzo bajo · Código

#### [Baja] El pie dice «Comunidad Valenciana», que incluye Castellón

La zona confirmada es Alicante y Valencia.

- **Prueba:** es.ts:395-396 y en, de y fr.ts:392-393.
- **Qué hacer:** Hecho el 30 de diciembre; falta publicarlo. Cambiarlo por «Alicante y Valencia» (fixes/05, parte 1.5).
- **Comprobar:** El pie dice «Alicante y Valencia» en los cuatro idiomas.
- Esfuerzo bajo · Código

#### [Baja] «35 años» está escrito a mano y caduca en verano de 2027

Hoy es verdad. El chat también lo repite.

- **Prueba:** es.ts:47, :69 y :125, y sus equivalentes.
- **Qué hacer:** Hecho el 30 de diciembre; falta publicarlo. Solo en las frases: la cifra grande sigue escrita a mano y es cierta hasta el verano de 2027. Cambiarlo por «desde 1991» en las frases y calcular la cifra grande.
- **Comprobar:** La cifra sale de restar 1991 al año actual.
- Esfuerzo bajo · Código

#### [Baja] Algunas frases de las portadas traducidas suenan a calco

Las páginas de servicio se leen naturales. En las portadas chirrían, por ejemplo, «The art of building water» o «Die Kunst, Wasser zu bauen».

- **Prueba:** en.ts:42 y de.ts:42. Lista completa en findings/content.md. Revisión hecha por un modelo, no por un nativo.
- **Qué hacer:** Pedir una lectura rápida a un nativo de cada idioma.
- **Comprobar:** Un nativo da el visto bueno a cada portada.
- Esfuerzo bajo · Código

Para saber, sin acción:

- **La página de precio no da cifras, y es decisión tuya.** Lo decidiste el 30 de diciembre: sin precios en la web. La página explica por qué, de qué depende el precio, qué incluye el presupuesto y qué va aparte. Se apunta porque quien busca «cuánto cuesta una piscina» suele querer un número, y eso puede limitar hasta dónde sube.
- **El anuncio de 1991 habla de 25 años de garantía y la actual es de 10.** Ya lo decidiste: no se menciona y la imagen se queda como está. Se apunta solo por si un cliente alemán pregunta, porque en el recorte se lee.
- **Rectificación: «ladrillo a ladrillo» está bien.** La primera versión de este informe decía que contradice el hormigón gunitado, y no es así: antes de proyectarlo montáis un encofrado de piezas cerámicas.

### 8.3. Páginas (on-page): 78/100

Funciona:

- Una página por servicio (construcción, reforma y precio) en los cuatro idiomas
- Títulos de 46 a 59 caracteres, descripciones de 137 a 153 y un solo H1 en portadas y servicios
- Sin saltos en el orden de los encabezados
- Botón de presupuesto y teléfono a la vista en las páginas de servicio en móvil
- Sin desplazamiento horizontal a 320, 375 y 768 px

#### [Alta] En portátiles, el aviso de cookies tapa los dos botones de la portada

En la primera visita, «Empezar mi piscina» y «Ver galería» quedan ocultos hasta responder al aviso. En móvil ya se arregló; en pantallas de poca altura, no.

- **Prueba:** Tapan entre el 44 % y el 100 % de cada botón a 1024×768, 1280×720, 1366×768 y 1536×730, en español y alemán. Captura: screenshots/home_portatil_1366x768.png.
- **Qué hacer:** Hecho el 30 de diciembre; falta publicarlo. En pantallas anchas, convertir el aviso en una barra baja de una fila. Probado en los cuatro idiomas: libera los dos botones y el chat (fixes/06). Moverlo a la derecha no sirve: taparía el chat.
- **Comprobar:** A 1366×768, sin haber elegido cookies, se ven los dos botones y el chat.
- Esfuerzo bajo · Código

#### [Media] Las páginas interiores no tienen menú

Desde una página de servicio solo se puede ir a la portada, cambiar de idioma o bajar hasta el final. No se llega a la galería ni a las reseñas.

- **Prueba:** src/components/PageHeader.astro: logo e idiomas.
- **Qué hacer:** Hecho el 30 de diciembre; falta publicarlo. Poner en la cabecera los mismos enlaces que en la portada (Galería, Simulador y Presupuesto), iguales en los cuatro idiomas. Las páginas de servicio, solo en el pie, como querías.
- **Comprobar:** La cabecera de /reforma-piscinas/ enlaza a galería, simulador y presupuesto.
- Esfuerzo bajo · Código

#### [Media] El mantenimiento se vende en la portada y no tiene página

Es uno de los tres servicios y no hay dónde leer qué incluye, cada cuánto se va o en qué zonas. Quien lo busca no encuentra nada vuestro.

- **Prueba:** Ninguna de las 32 páginas es de mantenimiento. Aparece en la tarjeta 3, las preguntas, llms.txt y los datos estructurados.
- **Qué hacer:** Decidirlo a finales de enero con los datos de Search Console, como quedamos. Si se hace, /mantenimiento-piscinas/ en los cuatro idiomas y con lo que cuentes tú: qué incluye, cada cuánto y dónde.
- **Comprobar:** Está decidido y, si es que sí, la página existe y la tarjeta 3 la enlaza.
- Esfuerzo medio · Código

#### [Media] En el simulador móvil, el aviso de cookies tapa «Siguiente»

La barra con el botón principal queda debajo del aviso hasta que se responde.

- **Prueba:** 100 % tapado a 375×667, 375×812 y 390×844. Captura: screenshots/simulador_mobile.png.
- **Qué hacer:** Hecho el 30 de diciembre; falta publicarlo. Subir el aviso por encima de la barra. Incluido y probado en fixes/06.
- **Comprobar:** A 375×812 se ven a la vez el aviso y «Siguiente».
- Esfuerzo bajo · Código

#### [Media] La frase que dice qué hacéis se lee mal sobre el vídeo

El titular es poético, así que la oferta depende de la línea pequeña de arriba. Sobre los fotogramas claros del atardecer pierde contraste.

- **Prueba:** Peor 5 % del área en 8 momentos del vídeo, en móvil: línea superior 2,4:1 (mínimo 4,5), «construir agua» 1,5:1 (mínimo 3) y párrafo 1,9:1 (mínimo 4,5).
- **Qué hacer:** Hecho el 30 de diciembre; falta publicarlo. Velo más oscuro y una sombra suave en la frase. Cuando el sol del vídeo queda justo detrás, aún baja de 4,5. Oscurecer el velo del vídeo en src/components/landing/Hero.tsx:38 (de via-abyss/30 a via-abyss/55) y volver a medir.
- **Comprobar:** Texto pequeño a 4,5:1 o más y titular a 3:1 o más en los fotogramas claros.
- Esfuerzo bajo · Código

#### [Baja] Las tarjetas de servicios de la portada no llevan a sus páginas

Las quisiste solo en el pie, y ahí Google las encuentra sin problema. Un enlace en las tarjetas «Obra nueva» y «Reforma» les daría algo más de peso y ayudaría a quien quiere saber más. Es opcional.

- **Prueba:** src/components/landing/Services.tsx no tiene ningún enlace; el único está en Footer.tsx:66.
- **Qué hacer:** Sin aplicar: es opcional. Si te convence, aplicar fixes/07: un enlace de texto en esas dos tarjetas, sin tocar el menú. Está probado.
- **Comprobar:** Si se aplica, la sección #servicios de las cuatro portadas tiene dos enlaces a páginas de servicio.
- Esfuerzo bajo · Código

#### [Baja] Los títulos de los cuatro simuladores son largos y Google puede cortarlos

Miden de 61 a 69 caracteres y el nombre de la empresa va al final. Además son las páginas con menos texto (108-120 palabras), normal en una herramienta.

- **Prueba:** raw/page-checks. En español: «Simulador de piscinas: mira cómo quedaría en tu jardín | Flipper Pool» (69).
- **Qué hacer:** Hecho el 30 de diciembre; falta publicarlo. Títulos cortos en fixes/04-titles-and-descriptions.csv.
- **Comprobar:** Los cuatro títulos miden 60 caracteres o menos.
- Esfuerzo bajo · Código

#### [Baja] Varios textos pequeños tienen poco contraste

Grises y blancos transparentes por debajo de 4,5:1.

- **Prueba:** Garantía actual 3,02 (Archive.tsx:106), idiomas al bajar 3,11 (Nav.tsx:16), marcadores del formulario 3,35 (Contact.tsx:88 y :222), pie 3,72 (Footer.tsx:89 y :92), «Cuéntanos tu idea» 3,96 (Gallery.tsx:270).
- **Qué hacer:** Hecho el 30 de diciembre; falta publicarlo. Pasar ink/50 e ink/60 a ink/70, y white/40 a white/60.
- **Comprobar:** Accesibilidad 100 en Lighthouse en la portada.
- Esfuerzo bajo · Código

#### [Baja] En móviles bajos el aviso aún tapa parte de «Ver galería»

El botón principal queda libre salvo en pantallas de 320×568.

- **Prueba:** «Ver galería» tapado 20 de 54 px a 375×667 y 31 de 54 px a 360×640.
- **Qué hacer:** Hecho a medias el 30 de diciembre; falta publicarlo. A 375 × 667 solo tapa un tercio del botón en alemán. A 360 × 640 sigue tapando parte en los cuatro idiomas. Reducir márgenes de la portada en pantallas de menos de 700 px de alto.
- **Comprobar:** A 375×667 se ven los dos botones.
- Esfuerzo bajo · Código

#### [Baja] Pedir presupuesto desde una página de servicio te manda a la portada

El botón lleva al formulario de la portada, que no sabe si venías de una reforma o de una obra nueva.

- **Prueba:** src/pages/[...service].astro:82 y :136.
- **Qué hacer:** Hecho el 30 de diciembre; falta publicarlo. Poner el mismo formulario al final de cada página de servicio, o pasar el servicio en la dirección y rellenar el mensaje.
- **Comprobar:** La petición recibida dice de qué servicio viene.
- Esfuerzo medio · Código

### 8.4. Datos estructurados: 85/100

Funciona:

- 84 bloques válidos en 32 páginas
- Empresa, servicios y migas de pan en el idioma de cada página
- Datos de la empresa sin calle, como queréis, y sin reseñas propias marcadas

#### [Media] Se publica un nivel de precios «€€€» que nadie ha confirmado

Va en los datos estructurados de las 32 páginas. Google lo pide como recomendado, no como obligatorio.

- **Prueba:** src/layouts/Layout.astro, priceRange.
- **Qué hacer:** Hecho el 30 de diciembre; falta publicarlo. Quitarlo hasta que lo confirmes. Incluido en fixes/06.
- **Comprobar:** priceRange no sale en el HTML publicado.
- Esfuerzo bajo · Código

#### [Baja] El nombre del sitio se describe distinto en cada idioma

El mismo identificador dice que el sitio está solo en español, solo en inglés… según la página. No es un error de sintaxis, pero se contradice.

- **Prueba:** Layout.astro, inLanguage: lang.
- **Qué hacer:** Hecho el 30 de diciembre; falta publicarlo. Emitir el mismo bloque en todas las páginas. Incluido y probado en fixes/06.
- **Comprobar:** El bloque WebSite es idéntico en las 32 páginas.
- Esfuerzo bajo · Código

#### [Baja] Las piezas de cada página no están enlazadas entre sí

Falta la pieza que dice «esta página trata de este servicio de esta empresa». Ayuda a entender la web; no da ningún resultado especial en Google.

- **Prueba:** 84 bloques en 32 páginas, ninguno de tipo WebPage.
- **Qué hacer:** Hecho el 30 de diciembre; falta publicarlo. Seguir el modelo de fixes/02 en src/pages/[...service].astro.
- **Comprobar:** validator.schema.org muestra la página enlazada con su servicio.
- Esfuerzo medio · Código

#### [Baja] El icono de la web no es cuadrado

Google lo pide cuadrado. También hay un favicon.ico que sí lo es, así que apenas afecta.

- **Prueba:** public/favicon.svg mide 166 × 149.
- **Qué hacer:** Hecho el 30 de diciembre; falta publicarlo. Cambiar el viewBox a -6 -16.5 166 166.
- **Comprobar:** El viewBox tiene el mismo ancho y alto.
- Esfuerzo bajo · Código

Para saber, sin acción:

- **Marcar las preguntas frecuentes ya no sirve en Google.** Google retiró ese resultado especial en mayo de 2026. El texto visible sigue siendo útil.

### 8.5. Rendimiento: 88/100

Funciona:

- La portada en móvil baja de 2,8 MB a 1,07 MB desde el 25 de diciembre
- LCP de 1,07 s en móvil (bueno: menos de 2,5 s)
- La portada no da saltos al cargar (CLS de 0,04 o menos entre 360 y 412 px, en español y alemán)
- Páginas de servicio de unos 200 KiB

#### [Media] En muchos móviles, las páginas interiores dan un salto al cargar

La cabecera sale primero en dos filas y, cuando llega la letra, pasa a una: toda la página sube 52 px de golpe. Pasa en la primera visita, a 390 y 393 px de ancho, que es el de la mayoría de los iPhone recientes y de bastantes Android. Google pide un CLS de 0,1 o menos.

- **Prueba:** Chromium con red lenta simulada en la web publicada: CLS de 0,23 a 0,25 en reforma, precio (inglés), simulador y aviso legal. A 360, 375 y 412 px se queda en 0,03 o menos. Las 28 páginas interiores usan la misma cabecera (src/components/PageHeader.astro). Sin probar en un iPhone real.
- **Qué hacer:** Hecho el 30 de diciembre; falta publicarlo. Que el número de filas dependa del ancho de la pantalla y no del de la letra. Incluido y probado en fixes/06: baja a 0,02 en esos anchos.
- **Comprobar:** CLS por debajo de 0,1 en /reforma-piscinas/ a 390 px, con la caché vacía.
- Esfuerzo bajo · Código

#### [Baja] Sin WebGL, la página del simulador da un salto (CLS 0,25)

El servidor pinta el simulador entero y, si el navegador no puede dibujar en 3D, se cambia por una frase y el pie sube de golpe. Con WebGL no pasa. Afecta a pocos visitantes y a pruebas automáticas sin gráficos.

- **Prueba:** Sin WebGL, con red y CPU lentas: 0,255 en la web publicada y 0,011 con el arreglo, en la misma prueba. src/components/simulator/Simulator.tsx:255.
- **Qué hacer:** Hecho el 30 de diciembre; falta publicarlo. Dar al aviso el alto de una pantalla (min-h-svh). Incluido y probado en fixes/06.
- **Comprobar:** CLS por debajo de 0,1 en /simulador/ con WebGL desactivado.
- Esfuerzo bajo · Código

Para saber, sin acción:

- **El trabajo de CPU del simulador está sin medir en un móvil real.** El laboratorio no tiene tarjeta gráfica y dibuja el 3D con el procesador, así que su tiempo de bloqueo no dice nada de un móvil.
- **No hay datos de usuarios reales.** Las cifras son de laboratorio. Google usa las de visitantes reales, que solo aparecen con tráfico suficiente.

### 8.6. Asistentes de IA: 66/100

Funciona:

- El contenido se lee sin JavaScript
- Robots abierto a los asistentes de IA
- 3 de 3 comprobaciones de Lighthouse para agentes
- Preguntas frecuentes que se entienden solas, en cuatro idiomas
- QDQ ya tiene el teléfono y la web correctos

#### [Alta] Al buscaros por el nombre salen teléfonos y calles que no son los vuestros

El buscador que usa Claude responde con el 661 260 492, el 673 45 98 21 y la calle Hermita 41. Parte viene de páginas que ya no existen (thinkSPAIN y Angloinfo dan error 404), y eso se irá solo. Lo que sí podéis tocar: Facebook, Piscinas.com, todosbiz y comerciosyservicios.com, que publica vuestro nombre con el teléfono de otra empresa, de Móstoles. QDQ, que arreglaste el 29, ya da el teléfono bueno.

- **Prueba:** Búsqueda del 30 de diciembre. Abiertas: QDQ y comerciosyservicios.com. De Facebook solo se ve el nombre, y Piscinas.com y todosbiz no se dejan abrir desde aquí: sus datos salen del resumen del buscador.
- **Qué hacer:** Empezar por Google y Facebook, y seguir con la tabla de fixes/05 (parte 5). Abrir cada ficha antes: puede que alguna ya esté bien.
- **Comprobar:** Al buscar «Flipper Pool Dénia piscinas» solo sale el 661 260 491.
- Esfuerzo medio · Cuentas

#### [Media] En Google ya salís; en el buscador que usa Claude, todavía no

Google ya enseña las cuatro portadas, también cuando os buscan por el nombre. Las 12 páginas de servicio se publicaron el 29 de diciembre y aún no han tenido tiempo. En cambio, en el buscador que usa Claude vuestra web no salió ni una vez: salen Facebook y los directorios, algunos con datos viejos.

- **Prueba:** Tus capturas de Search Console del 29 de diciembre: 4 páginas indexadas y, del 24 al 27, 103 apariciones y 3 clics. Búsquedas de prueba con el otro buscador: 20, 5 de ellas por el nombre, y el dominio en ninguna.
- **Qué hacer:** Pedir en Search Console la indexación de las páginas de servicio, si no lo has hecho ya. Después, importar la propiedad en Bing Webmaster, que es gratis.
- **Comprobar:** La inspección de URL dice «La URL está en Google» en las 12 páginas de servicio.
- Esfuerzo bajo · Cuentas

#### [Media] El punto de vuestra ficha de Google cae en el Atlántico

El enlace abre el mapa al oeste de Marruecos. Lo más probable es que la zona de servicio sea «España» entera y Google marque el centro, pero desde fuera no se puede confirmar.

- **Prueba:** maps.app.goo.gl/xeCfpgNC7hsDHwUD7 lleva a las coordenadas 35.67, -6.81.
- **Qué hacer:** En la ficha: dirección oculta y zona de servicio con municipios de Alicante y Valencia (hasta 20). Revisar de paso categoría, teléfono y web.
- **Comprobar:** El enlace abre el mapa centrado en vuestra zona.
- Esfuerzo bajo · Cuentas

#### [Media] No estáis donde se apoyan las búsquedas del sector

Las búsquedas de constructores en la zona se llenan de Cronoshare, Habitissimo, TrustLocal, javea.com y webs de la competencia. No vi vuestra ficha en ninguno.

- **Prueba:** Búsquedas en español, inglés, alemán y francés, en findings/cluster.md.
- **Qué hacer:** Pedir reseñas en Google a todos los clientes y valorar una ficha con obras en Habitissimo, Houzz y javea.com. Mirar antes lo que cuestan.
- **Comprobar:** Al menos cuatro fichas nuevas con datos correctos y enlace a la web.
- Esfuerzo medio · Cuentas

#### [Baja] El buscador para agentes de Cloudflare enseña la web vieja y, primero, el aviso legal

La función «Search for Agents» (beta) está activa y responde en /.well-known/search. Su copia es de antes de los cambios del 29 de diciembre: no conoce las páginas de servicio y usa el nombre antiguo. Al buscar «mantenimiento de piscinas» da primero el aviso legal, con la dirección postal.

- **Prueba:** Comprobado el 29 y el 30 de diciembre: 57 «Flipperpool» frente a 15 «Flipper Pool» y ninguna página nueva en 9 consultas. Cloudflare la renueva cada 24 h por defecto.
- **Qué hacer:** Volver a mirarlo el 31 de diciembre. Si sigue igual, forzar la actualización en el panel. Excluir las páginas legales con un filtro de rutas.
- **Comprobar:** /.well-known/search?q=reforma+de+piscinas devuelve /reforma-piscinas/.
- Esfuerzo bajo · Cloudflare

#### [Baja] La web no enlaza vuestro Facebook

Es el perfil que más sale al buscaros (unos 670 seguidores) y no aparece ni en el pie ni en los datos estructurados.

- **Prueba:** La palabra «facebook» no está en el HTML.
- **Qué hacer:** Primero corregir el teléfono y el nombre en Facebook. Después, enlazarlo en el pie y en los datos de empresa.
- **Comprobar:** El pie enlaza a Facebook y Facebook enlaza a la web.
- Esfuerzo bajo · Código

Para saber, sin acción:

- **robots.txt y llms.txt están bien.** Los rastreadores de IA pueden entrar. Google ignora llms.txt y ningún asistente garantiza que lo use, así que no hace falta dedicarle más tiempo.

### 8.7. Imágenes: 88/100

Funciona:

- 10 fotos de obras propias en WebP y en tres tamaños (480, 960 y 1.600 px)
- 140 imágenes en 32 páginas: todas con alt (60 vacío a propósito, por ser decorativas) y con medidas
- Las fotos fuera de la primera pantalla cargan en diferido
- Imagen propia al compartir cada página de servicio (1.200 × 630)

#### [Baja] El recorte de prensa de 1991 pesa 338 KB y no tiene versión para móvil

Es la imagen más pesada de la portada y la única en JPEG. Carga en diferido, así que no frena la primera pantalla.

- **Prueba:** periodico.DBpCx696.jpeg, 1.200 × 1.600, se ve a 402 × 503 en el móvil. Lighthouse calcula 258 KiB de ahorro.
- **Qué hacer:** Hecho el 30 de diciembre; falta publicarlo. A 600 y 840 px: con 1.200 pesaba lo mismo que el original. Guardarlo en WebP a 600 y 1.200 px y usar srcset en src/components/landing/Archive.tsx, como las demás fotos.
- **Comprobar:** La portada en móvil descarga menos de 100 KB para esa imagen.
- Esfuerzo bajo · Código

#### [Baja] La página de reforma se ilustra con una piscina que no se presenta como reforma

La foto es real, pero nada dice que sea una reforma. Un antes y después convencería más.

- **Prueba:** src/pages/[...service].astro: renovation usa piscina-cascada-muro-piedra.
- **Qué hacer:** Cambiarla por un antes y después propio cuando haya fotos.
- **Comprobar:** La página de reforma enseña una obra de reforma identificada.
- Esfuerzo bajo · Código

### 8.8. Otras notas que no suman

- **Aspecto visual:** 76/100. Se ve bien en móvil y escritorio, sin desplazamiento horizontal. Lo que resta es el aviso de cookies en portátiles y en el simulador, y el contraste del texto sobre el vídeo.
- **Encaje con lo que busca la gente:** 64/100. Mide si cada página da lo que espera quien busca. La de precio se queda en 35 porque no tiene cifras; el resto, entre 62 y 72.
- **SEO local:** 57/100. La web cumple. Restan la ficha de Google, las reseñas y los directorios. No tener calle visible no resta.
- **Enlaces entrantes:** Sin medir: no hay clave de Bing ni de DataForSEO, y los archivos de Common Crawl pasan del límite de la herramienta. Solo se ha confirmado el enlace de QDQ. El informe «Enlaces» de Search Console lo enseña gratis.

## 9. Qué ha pasado con lo del 25 de diciembre

| Hallazgo | Ahora |
|---|---|
| Una sola página para todas las búsquedas | Resuelto: 12 páginas de servicio. La de mantenimiento se decide a finales de enero |
| Ninguna obra propia | A medias: 10 fotos propias, sin municipio ni medidas |
| Fotos repetidas y pesadas | Resuelto, salvo el recorte de prensa |
| Portada de 2,8 MB en móvil | Resuelto: 1,07 MB |
| Cloudflare bloqueaba a la IA | Resuelto |
| Galería ilegible para agentes | Resuelto |
| El aviso tapa el botón en móvil | Resuelto en móviles normales. Sigue en portátiles y en el simulador |
| www no redirige | A medias: redirige, pero siempre a la portada |
| Datos distintos según la ficha | A medias: QDQ corregida; thinkSPAIN y Angloinfo ya no existen. Quedan Facebook, Piscinas.com, todosbiz y comerciosyservicios |
| Reseñas sin autor | A medias: enlazan a la ficha de Google |
| Sin precios ni preguntas | A medias: hay preguntas y página, sin cifras |
| Plazo de una semana sin contexto | A medias: ya dice «una vez contratada»; falta qué incluye |
| Datos estructurados incompletos | Casi todo resuelto |
| Sin HSTS | Sigue igual. Va en el parche |
| Sitemap con idiomas a medias | Sigue igual. Va en el parche |
| «35 años» caduca en 2027 | Sigue igual. Textos en fixes/05 |
| La web no sale en las búsquedas | A medias: Google ya enseña las cuatro portadas. En el buscador que usa Claude, sigue sin salir |

## 10. Más detalle

- [ACTION-PLAN.md](ACTION-PLAN.md): qué hacer y en qué orden.
- [fixes/](fixes/README.md): textos, parches y lista de lo que falta confirmar.
- [findings/](findings/): el trabajo completo de cada especialista.
- [screenshots/](screenshots/): capturas.
