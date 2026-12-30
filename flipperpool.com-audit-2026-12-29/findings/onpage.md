# On-Page SEO: flipperpool.com (30-12-2026)

**Nota: 78/100.** Las páginas de servicio ya existen y sus títulos son buenos. Resta: el aviso de cookies tapa los botones en portátil, las páginas interiores no tienen menú y mantenimiento no tiene página. Antes: 62.

## Qué funciona

- Una página por servicio (construcción, reforma y precio) en los cuatro idiomas
- Títulos de 46 a 59 caracteres, descripciones de 137 a 153 y un solo H1 en portadas y servicios
- Sin saltos en el orden de los encabezados
- Botón de presupuesto y teléfono a la vista en las páginas de servicio en móvil
- Sin desplazamiento horizontal a 320, 375 y 768 px

## Hallazgos

### 1. [High] En portátiles, el aviso de cookies tapa los dos botones de la portada

En la primera visita, «Empezar mi piscina» y «Ver galería» quedan ocultos hasta responder al aviso. En móvil ya se arregló; en pantallas de poca altura, no.

- Prueba: Tapan entre el 44 % y el 100 % de cada botón a 1024×768, 1280×720, 1366×768 y 1536×730, en español y alemán. Captura: screenshots/home_portatil_1366x768.png.
- Qué hacer: En pantallas anchas, convertir el aviso en una barra baja de una fila. Probado en los cuatro idiomas: libera los dos botones y el chat (fixes/06). Moverlo a la derecha no sirve: taparía el chat.
- Esfuerzo: Low. Dónde: Codebase/CMS.
- Cómo comprobarlo: A 1366×768, sin haber elegido cookies, se ven los dos botones y el chat.

### 2. [Medium] Las páginas interiores no tienen menú

Desde una página de servicio solo se puede ir a la portada, cambiar de idioma o bajar hasta el final. No se llega a la galería ni a las reseñas.

- Prueba: src/components/PageHeader.astro: logo e idiomas.
- Qué hacer: Poner en la cabecera los mismos enlaces que en la portada (Galería, Simulador y Presupuesto), iguales en los cuatro idiomas. Las páginas de servicio, solo en el pie, como querías.
- Esfuerzo: Low. Dónde: Codebase/CMS.
- Cómo comprobarlo: La cabecera de /reforma-piscinas/ enlaza a galería, simulador y presupuesto.

### 3. [Medium] El mantenimiento se vende en la portada y no tiene página

Es uno de los tres servicios y no hay dónde leer qué incluye, cada cuánto se va o en qué zonas. Quien lo busca no encuentra nada vuestro.

- Prueba: Ninguna de las 32 páginas es de mantenimiento. Aparece en la tarjeta 3, las preguntas, llms.txt y los datos estructurados.
- Qué hacer: Decidirlo a finales de enero con los datos de Search Console, como quedamos. Si se hace, /mantenimiento-piscinas/ en los cuatro idiomas y con lo que cuentes tú: qué incluye, cada cuánto y dónde.
- Esfuerzo: Medium. Dónde: Codebase/CMS.
- Cómo comprobarlo: Está decidido y, si es que sí, la página existe y la tarjeta 3 la enlaza.

### 4. [Medium] En el simulador móvil, el aviso de cookies tapa «Siguiente»

La barra con el botón principal queda debajo del aviso hasta que se responde.

- Prueba: 100 % tapado a 375×667, 375×812 y 390×844. Captura: screenshots/simulador_mobile.png.
- Qué hacer: Subir el aviso por encima de la barra. Incluido y probado en fixes/06.
- Esfuerzo: Low. Dónde: Codebase/CMS.
- Cómo comprobarlo: A 375×812 se ven a la vez el aviso y «Siguiente».

### 5. [Medium] La frase que dice qué hacéis se lee mal sobre el vídeo

El titular es poético, así que la oferta depende de la línea pequeña de arriba. Sobre los fotogramas claros del atardecer pierde contraste.

- Prueba: Peor 5 % del área en 8 momentos del vídeo, en móvil: línea superior 2,4:1 (mínimo 4,5), «construir agua» 1,5:1 (mínimo 3) y párrafo 1,9:1 (mínimo 4,5).
- Qué hacer: Oscurecer el velo del vídeo en src/components/landing/Hero.tsx:38 (de via-abyss/30 a via-abyss/55) y volver a medir.
- Esfuerzo: Low. Dónde: Codebase/CMS.
- Cómo comprobarlo: Texto pequeño a 4,5:1 o más y titular a 3:1 o más en los fotogramas claros.

### 6. [Low] Las tarjetas de servicios de la portada no llevan a sus páginas

Las quisiste solo en el pie, y ahí Google las encuentra sin problema. Un enlace en las tarjetas «Obra nueva» y «Reforma» les daría algo más de peso y ayudaría a quien quiere saber más. Es opcional.

- Prueba: src/components/landing/Services.tsx no tiene ningún enlace; el único está en Footer.tsx:66.
- Qué hacer: Si te convence, aplicar fixes/07: un enlace de texto en esas dos tarjetas, sin tocar el menú. Está probado.
- Esfuerzo: Low. Dónde: Codebase/CMS.
- Cómo comprobarlo: Si se aplica, la sección #servicios de las cuatro portadas tiene dos enlaces a páginas de servicio.

### 7. [Low] Los títulos de los cuatro simuladores son largos y Google puede cortarlos

Miden de 61 a 69 caracteres y el nombre de la empresa va al final. Además son las páginas con menos texto (108-120 palabras), normal en una herramienta.

- Prueba: raw/page-checks. En español: «Simulador de piscinas: mira cómo quedaría en tu jardín | Flipper Pool» (69).
- Qué hacer: Títulos cortos en fixes/04-titles-and-descriptions.csv.
- Esfuerzo: Low. Dónde: Codebase/CMS.
- Cómo comprobarlo: Los cuatro títulos miden 60 caracteres o menos.

### 8. [Low] Varios textos pequeños tienen poco contraste

Grises y blancos transparentes por debajo de 4,5:1.

- Prueba: Garantía actual 3,02 (Archive.tsx:106), idiomas al bajar 3,11 (Nav.tsx:16), marcadores del formulario 3,35 (Contact.tsx:88 y :222), pie 3,72 (Footer.tsx:89 y :92), «Cuéntanos tu idea» 3,96 (Gallery.tsx:270).
- Qué hacer: Pasar ink/50 e ink/60 a ink/70, y white/40 a white/60.
- Esfuerzo: Low. Dónde: Codebase/CMS.
- Cómo comprobarlo: Accesibilidad 100 en Lighthouse en la portada.

### 9. [Low] En móviles bajos el aviso aún tapa parte de «Ver galería»

El botón principal queda libre salvo en pantallas de 320×568.

- Prueba: «Ver galería» tapado 20 de 54 px a 375×667 y 31 de 54 px a 360×640.
- Qué hacer: Reducir márgenes de la portada en pantallas de menos de 700 px de alto.
- Esfuerzo: Low. Dónde: Codebase/CMS.
- Cómo comprobarlo: A 375×667 se ven los dos botones.

## Qué pasó con lo del 25 de diciembre

- Una sola página para todas las búsquedas: Resuelto para construcción, reforma y precio; falta mantenimiento
- El aviso de cookies tapa el botón principal en móvil: Resuelto en móviles normales; sigue en portátiles y en el simulador

## Sin comprobar

- Safari y dispositivos reales
- Pasos 2 a 6 del simulador
