# Plan de acción: flipperpool.com

Del 30 de diciembre de 2026 al 23 de febrero de 2027. Punto de partida: 78,4 sobre 100.

Dónde: «Código» es el proyecto (Codebase/CMS), «Cuentas» son Google, Facebook y los directorios (Off-Site Accounts) y «Cloudflare» es el panel del dominio (Hosting/DNS).

## Ya hecho

Los cuatro primeros están en el proyecto, a falta de publicarlos. El último ya funciona.

- El parche de código: aviso de cookies, salto en móviles, página de error, HSTS, sitemap, datos estructurados y medición.
- Los textos: el 30 % como lo cuenta Fotocasa, los 20.000 € marcados como ejemplo, visita gratis, garantía de obra, zona y «desde 1991».
- Las páginas de servicio: qué lleva la piscina, qué incluye el presupuesto y qué va aparte, permiso, obras, reseñas y formulario.
- Menú en las páginas interiores, contraste, velo del vídeo, recorte de prensa ligero y guía en el simulador.
- La redirección de www en Cloudflare, que has arreglado tú y ya funciona.

Descartado: poner precios en la página de coste. Sin aplicar: el parche `07`, que es opcional.

Lo que sigue es lo que falta.

## Esta semana: lo rápido (Quick Wins, del 30 de diciembre al 5 de enero)

### 1. Publicar los cambios del 30 de diciembre

Prioridad **alta** · esfuerzo bajo · Código

- **Hace falta antes:** Nada: están en el proyecto, compilados y probados.
- **Desbloquea:** Medir bien el formulario y que Google lea las páginas nuevas.
- **Comprobar:** Los cuatro comandos de fixes/README.md, y la portada a 1366×768 con los dos botones a la vista.
- **Primera señal:** Más peticiones enviadas desde ordenador.

### 2. Borrar en Analytics las reglas que cuentan contactos falsos

Prioridad **alta** · esfuerzo bajo · Cuentas

- **Hace falta antes:** Nada.
- **Desbloquea:** Poder fiarse de los datos y de Google Ads.
- **Comprobar:** Abrir la portada, aceptar cookies y mirar el informe en tiempo real: sale page_view, no salen whatsapp ni formulario.
- **Primera señal:** Los eventos clave caen de golpe y se parecen a los correos que recibís.

### 3. Corregir los dos activadores de Tag Manager

Prioridad **alta** · esfuerzo bajo · Cuentas

- **Hace falta antes:** El de WhatsApp, nada. El del formulario, los cambios publicados.
- **Desbloquea:** Conversiones reales en Google Ads.
- **Comprobar:** Vista previa: un formulario a medias no dispara nada y uno completo dispara una vez.
- **Primera señal:** Tantos «contacto_enviado» como peticiones recibidas, entre quienes aceptan cookies.

### 4. Arreglar la ficha de Google: zona, dirección oculta, teléfono y web

Prioridad **alta** · esfuerzo bajo · Cuentas

- **Hace falta antes:** Nada.
- **Desbloquea:** Salir en el mapa donde trabajáis.
- **Comprobar:** El enlace de la ficha abre el mapa en vuestra zona, no en el mar. Si la zona ya estaba bien puesta, la causa es otra.
- **Primera señal:** Más llamadas y visitas en las estadísticas de la ficha.

### 5. Corregir Facebook, Piscinas.com y todosbiz, y pedir la retirada a comerciosyservicios

Prioridad **alta** · esfuerzo medio · Cuentas

- **Hace falta antes:** Nada: el teléfono de Facebook ya lo tienes pendiente de cambio. En QDQ solo falta que quiten la calle.
- **Desbloquea:** Que los asistentes de IA den el teléfono bueno.
- **Comprobar:** Al buscar vuestro nombre solo sale el 661 260 491. Lo de thinkSPAIN y Angloinfo se irá solo: esas páginas ya no existen.
- **Primera señal:** Número de fichas con teléfono, nombre y web correctos.

### 6. Pedir la indexación de las páginas de servicio y dar de alta la web en Bing

Prioridad **media** · esfuerzo bajo · Cuentas

- **Hace falta antes:** Los cambios publicados, para que Google lea la versión nueva.
- **Desbloquea:** Decidir en enero qué páginas nuevas compensan.
- **Comprobar:** La inspección dice «La URL está en Google» en las 12 páginas de servicio, y el sitemap consta como enviado.
- **Primera señal:** Primeras apariciones con «construcción de piscinas Dénia» o «reforma de piscinas».

### 7. Abrir la web con datos móviles durante un partido

Prioridad **media** · esfuerzo bajo · Cloudflare

- **Hace falta antes:** La próxima jornada de liga.
- **Desbloquea:** Decidir si hay que hacer algo con los bloqueos.
- **Comprobar:** Abre con dos operadores distintos, sin wifi. Si abre siempre, se descarta el problema.
- **Primera señal:** Visitas que caen a cero en horas de partido.

### 8. Volver a mirar el buscador para agentes de Cloudflare

Prioridad **baja** · esfuerzo bajo · Cloudflare

- **Hace falta antes:** Esperar al 31 de diciembre.
- **Comprobar:** /.well-known/search?q=reforma+de+piscinas devuelve /reforma-piscinas/.
- **Primera señal:** La copia usa el nombre «Flipper Pool».

## Semanas 2 a 8: lo que da más trabajo (Strategic Investments, del 6 de enero al 23 de febrero)

### 9. Poner municipio, año y medidas a las obras y, con seis o más, crear una página de obras

Prioridad **alta** · esfuerzo medio · Código

- **Hace falta antes:** Datos de cada obra y permiso del cliente. Sin precios.
- **Desbloquea:** Salir en búsquedas de Jávea, Moraira o Calpe.
- **Comprobar:** Cada obra muestra municipio, año y medidas.
- **Primera señal:** Impresiones de búsquedas con nombre de municipio.

### 10. Decir en la página de reforma cuánto dura y si tiene garantía

Prioridad **media** · esfuerzo bajo · Código

- **Hace falta antes:** Tu respuesta (fixes/05, parte 2.3).
- **Desbloquea:** Que quien llega decida sin salir de la página.
- **Comprobar:** Los cuatro idiomas responden las dos preguntas.
- **Primera señal:** Más peticiones que vienen de esa página.

### 11. Decidir la página de mantenimiento y, si compensa, crearla en los cuatro idiomas

Prioridad **media** · esfuerzo medio · Código

- **Hace falta antes:** Los datos de Search Console de finales de enero. Y saber qué incluye, cada cuánto y en qué pueblos.
- **Desbloquea:** Salir en búsquedas de mantenimiento.
- **Comprobar:** La página existe y está en el sitemap.
- **Primera señal:** Impresiones de «mantenimiento de piscinas».

### 12. Pedir reseña a todos los clientes y poner autor y fecha a las cinco de la web

Prioridad **media** · esfuerzo bajo · Cuentas

- **Hace falta antes:** La ficha de Google arreglada.
- **Comprobar:** Cada reseña de la web lleva autor y fecha.
- **Primera señal:** Reseñas nuevas al mes.

### 13. Contar quiénes sois, con nombres y una foto

Prioridad **media** · esfuerzo medio · Código

- **Hace falta antes:** Que os parezca bien publicar los nombres.
- **Comprobar:** La web nombra a quien hace la visita.
- **Primera señal:** Más tiempo en la portada.

### 14. Abrir ficha en Habitissimo, Houzz y javea.com

Prioridad **media** · esfuerzo medio · Cuentas

- **Hace falta antes:** Fotos con datos y mirar antes el coste.
- **Comprobar:** Al menos cuatro fichas nuevas con enlace a la web.
- **Primera señal:** Visitas que llegan desde esas webs.

### 15. Páginas de cambio de gresite, licencia o desbordantes, solo si hay material propio

Prioridad **baja** · esfuerzo medio · Código

- **Hace falta antes:** Fotos de antes y después, o datos confirmados con el ayuntamiento.
- **Comprobar:** Cada página tiene al menos tres obras o fuentes propias.
- **Primera señal:** Impresiones de esas búsquedas.

## Revisión a los 30 días: 28 de enero de 2027

**1. Repetir estas búsquedas** y apuntar si sale flipperpool.com:

1. Flipperpool piscinas Dénia
2. flipperpool.com
3. "Flipperpool" constructores piscinas Dénia reseñas teléfono 661 260 491
4. construcción de piscinas de obra en Dénia
5. pool builders Dénia Jávea Moraira Costa Blanca
6. Poolbau Denia Costa Blanca Pool bauen lassen
7. "Flipper Pool" Dénia piscinas
8. Flipper Pool constructores de piscinas Dénia flipperpool.com

**2. Comprobar:**

| Qué | Se da por bueno si |
|---|---|
| Búsquedas por nombre (1, 2, 3, 7 y 8) | flipperpool.com sale en al menos 3 de las 5 |
| Fichas | Todas dan el 661 260 491, ninguna enseña la calle y el punto de Google cae en vuestra zona |
| Search Console | De 4 páginas indexadas a 16 o más: las 4 portadas y las 12 de servicio. Y salen búsquedas de construcción, reforma o precio, no solo el nombre |
| Analytics | Hay tantos «contacto_enviado» como peticiones recibidas de gente que aceptó cookies |
| Salto en móviles | CLS por debajo de 0,1 en /reforma-piscinas/ a 390 px de ancho |
| www, HSTS y página de error | Los cuatro comandos de [fixes/README.md](fixes/README.md) dan lo esperado |
| Datos estructurados | Sin errores en validator.schema.org ni en la prueba de resultados enriquecidos de Google |
| Nota global | En torno a 85 si está hecho todo lo de la primera semana (estimación) |

Las búsquedas por servicio («construcción de piscinas en Dénia» y similares) tardan más: valorarlas a los 60-90 días, no antes.
