# Visual y móvil: flipperpool.com

**Nota: 76/100.** Base móvil sólida (sin desbordamientos, sin fallos de tamaño táctil, CLS 0 con WebGL). Resta: botones de portada tapados en portátil, 'Siguiente' tapado en el simulador, contraste sobre el vídeo y en textos pequeños.

Capturas con Playwright (Chromium del entorno claude-seo, con sandbox). Rutas relativas a esta auditoría.

## Lo que funciona

- Sin scroll horizontal a 320, 375 y 768 px en portada, construcción y simulador
- Ningún fallo de WCAG 2.5.8: los elementos de menos de 24 px cumplen la excepción de separación
- CLS 0 en el simulador con WebGL
- A 375x812 y 390x844 los botones de la portada quedan libres
- Páginas de construcción y precio: título, presupuesto y teléfono visibles sin bajar
- Aviso de cookies con las dos opciones del mismo tamaño y sin elementos invasivos

## Capturas

- `screenshots/flipperpool_com_mobile.png` (375x812): Logo, WhatsApp, menú, lugar y oficio en letra pequeña, titular, párrafo, dos botones libres y aviso de cookies abajo. El aviso cubre el lanzador de chat y el indicador de scroll.
- `screenshots/flipperpool_com_desktop.png` (1440x900): Cabecera, puntos de sección, titular grande, dos botones libres (5 px sobre el aviso), chat a la derecha.
- `screenshots/construccion_mobile.png` (375x812): Título claro con lugar, texto, Pedir presupuesto y teléfono. El aviso tapa solo parte de la foto.
- `screenshots/construccion_desktop.png` (1440x900): Todo claro; el aviso cubre parte de la foto.
- `screenshots/precio_mobile.png` (375x812): Pregunta, respuesta, presupuesto y teléfono visibles; aviso solo sobre la foto.
- `screenshots/precio_desktop.png` (1440x900): Igual, sin problemas.
- `screenshots/simulador_mobile.png` (375x812): Título, imagen con piscina, paso 1; el aviso tapa la barra Siguiente.
- `screenshots/simulador_desktop.png` (1440x900): Imagen y controles del paso 1; el aviso cubre el espacio bajo la imagen.
- `screenshots/en_mobile.png` (375x812): Como la portada ES, en inglés; botones libres.
- `screenshots/en_desktop.png` (1440x900): Como la portada ES; botones libres.
- `screenshots/flipperpool_com_mobile_full.png` (375 completa, aviso rechazado): Todas las secciones aparecen, sin huecos.
- `screenshots/construccion_mobile_full.png` (375 completa, aviso rechazado): Página limpia y legible; el chat flota sobre la foto.
- `screenshots/home_portatil_1366x768.png` (1366x768): El aviso oculta los dos botones.
- `screenshots/home_mobile_375x667.png` (375x667): El aviso corta Ver galería.
- `screenshots/home_mobile_sin_aviso.png` (375x812 sin aviso): Portada sobre otro fotograma del vídeo.
- `screenshots/home_mobile_pie.png` (375x812 final): Pie completo; el chat no lo tapa.
- `screenshots/simulador_sin_webgl_mobile.png` (375x812 sin WebGL): Mensaje de no disponible con teléfono y pie.

## Hallazgos

### 1. [High] El aviso de cookies tapa los dos botones de la portada en portátiles

En la primera visita con pantalla de portátil, 'Empezar mi piscina' y 'Ver galería' quedan ocultos por completo hasta elegir cookies.

- Evidencia: screenshots/home_portatil_1366x768.png. Aviso en y=566, botones hasta y=626: tapados 52/52 y 54/54 px en 1280x720, 1366x768 y 1536x730, en ES, DE y FR (FR no medido a 1536). En 1440x900 quedan 5 px libres; en 1920x1080 no hay solape.
- Arreglo: En src/components/CookieConsent.astro:26 cambiar md:right-auto md:left-6 por md:left-auto md:right-6 (salvo en el simulador, donde la derecha tiene los controles). Los botones van a la izquierda y el aviso dejaría de cruzarlos. No hace falta nada más llamativo.
- Comprobación: A 1366x768 y 1280x720, sin consentimiento guardado, elementFromPoint en el centro de cada botón de la portada devuelve el botón.

### 2. [Medium] En el simulador móvil el aviso de cookies tapa 'Siguiente'

La barra fija del simulador queda debajo del aviso: la acción principal no se ve hasta responder al aviso. También tapa 47 de 56 px de 'Hacer una foto'.

- Evidencia: screenshots/simulador_mobile.png. 'Siguiente' tapado 56/56 px en 320x568, 360x640, 375x667, 375x812 y 390x844.
- Arreglo: Subir el aviso por encima de la barra (bottom de unos 5.75rem por debajo de lg, solo en el simulador). Barra en src/components/simulator/Simulator.tsx:380 (z-20); aviso en CookieConsent.astro:26 (z-70).
- Comprobación: A 375x812 sin consentimiento, el aviso y la barra inferior no se solapan.

### 3. [Medium] Texto de la portada con poco contraste sobre el vídeo

La línea que dice qué se ofrece y dónde (12 px en móvil), 'construir agua' y, en móvil, el párrafo pierden contraste en los fotogramas claros del atardecer. El titular es poético, así que la oferta depende de esa línea pequeña.

- Evidencia: Medido con el texto oculto, 8 momentos del vídeo; peor 5% del área: móvil línea superior 2.4:1 (mínimo 4.5), 'construir agua' 1.5:1 (mínimo 3), párrafo 1.9:1 (mínimo 4.5). Escritorio: 2.5:1, 1.4:1 y 5.0:1. La mediana del párrafo en móvil baja a 4.4:1 en algunos momentos.
- Arreglo: Oscurecer el centro del velo en src/components/landing/Hero.tsx:38 (via-abyss/30 a via-abyss/55 o más) y volver a medir; dar a la línea de Hero.tsx:48 text-shadow o 13-14 px con menos espaciado.
- Comprobación: Repetir el muestreo: texto normal >= 4.5:1 y titular >= 3:1 en la mediana y en los fotogramas claros.

### 4. [Medium] La página del simulador salta cuando no hay WebGL (CLS 0.254)

El servidor pinta el simulador entero (alto de main 1800 px) y, si WebGL falla, React lo sustituye por un párrafo (main 346-379 px). El pie sube de golpe a la pantalla. Con WebGL funcionando no hay salto (CLS 0).

- Evidencia: Sin WebGL, 412x823 con red y CPU limitadas: CLS 0.254; el elemento que se mueve es FOOTER.border-t (aparece en y=418). A 375x812 sin limitar: desplazamiento de 0.248 (marcado como reciente a una entrada, no suma). Con SwiftShader, con y sin limitación: 0. Captura simulador_sin_webgl_mobile.png.
- Arreglo: En src/components/simulator/Simulator.tsx:255-261 devolver el aviso dentro de un contenedor con min-h-svh, para que el pie siga fuera de pantalla. Afecta solo a quien no tiene WebGL (y probablemente a las pruebas de laboratorio; esto último es inferencia).
- Comprobación: Chromium con --disable-webgl --disable-3d-apis: CLS < 0.1 en /simulador/.

### 5. [Medium] Varios textos pequeños y marcadores del formulario no llegan a 4.5:1

Grises y blancos con transparencia sobre fondos planos.

- Evidencia: Publicado en / Garantía actual (11 px, ink/50) 3.02:1, Archive.tsx:106. Selector de idioma al hacer scroll en escritorio 3.11:1, Nav.tsx:16. Desplegables y marcadores del formulario (blanco al 40%) 3.35:1, Contact.tsx:88 y :222. Pie (p.text-xs.font-light.text-white/40, confirmado) 3.72:1, Footer.tsx:89 y :92. 'Cuéntanos tu idea' 3.96:1, Gallery.tsx:270. Etiquetas de cifras y subtítulos (ink/60) 4.04:1, Legacy.tsx:87, Process.tsx:32, Gallery.tsx:248.
- Arreglo: ink/50 y ink/60 pasan a ink/70; white/40 pasa a white/55 o 60.
- Comprobación: Recalcular: todos >= 4.5:1.

### 6. [Low] En móviles bajos el aviso aún tapa 'Ver galería'

El botón principal queda libre salvo a 320x568. El secundario queda tapado en parte o del todo.

- Evidencia: screenshots/home_mobile_375x667.png. ES tapado de 'Ver galería': 375x667 20/54 px, 360x640 31/54, 320x568 54/54 (y el principal 52/52). DE 360x640 49/54; FR 360x640 54/54. Que un iPhone de 390x844 con las barras de Safari se comporte como 375x667 es inferencia.
- Arreglo: Para pantallas de poca altura (max-height:700px) acortar el texto del aviso o reducir márgenes de la portada en Hero.tsx.
- Comprobación: A 360x640 y 375x667 el aviso no cruza el botón principal ni el secundario.

### 7. [Info] El botón de chat pasa por encima de contenido al bajar (móvil)

Es flotante y el solape es pasajero; se quita con un poco de scroll.

- Evidencia: A 375x812 cruza en algunas posiciones el correo, el campo teléfono, el campo mensaje y dos preguntas frecuentes. Al final de la página no tapa el pie (home_mobile_pie.png).
- Arreglo: Sin cambios obligatorios.
- Comprobación: Repetir el recorrido de scroll.

### 8. [Low] En páginas de servicio móviles la cabecera ocupa dos filas

Los idiomas bajan a una segunda línea y la cabecera mide unos 123 px.

- Evidencia: construccion_mobile.png y precio_mobile.png a 375 px: logo 171 px + idiomas 156 px + separación 16 px superan los 335 px útiles.
- Arreglo: En src/components/PageHeader.astro:18 y :31 usar gap-2 y min-w-8.
- Comprobación: A 375 px logo e idiomas en la misma fila.

## Auditoría anterior

- El aviso de cookies tapa el botón principal de la portada en móvil (2026-12-25): Resuelto a 375x812 y 390x844 (botón hasta y=567, aviso desde y=690). Parcial en pantallas bajas: tapa 'Ver galería', y a 320x568 los dos.

## Sin comprobar

- Dispositivos reales y Safari/WebKit (solo Chromium emulado)
- Pasos 2 a 6 del simulador y su formulario
- Menú móvil abierto, chat abierto y panel de ajustes de cookies
- Contraste de los pies de foto de la galería (van sobre foto) y del texto sobre fotos fuera de la portada
- Portadas DE y FR: solo solape con el aviso, sin revisar la captura
- No se volvieron a ejecutar pasadas de Lighthouse
