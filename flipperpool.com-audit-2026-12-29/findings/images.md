# Images: flipperpool.com (30-12-2026)

**Nota: 88/100.** Fotos propias, ligeras y con texto alternativo. Resta el recorte de prensa sin optimizar y dos detalles menores. Antes: 62.

## Qué funciona

- 10 fotos de obras propias en WebP y en tres tamaños (480, 960 y 1.600 px)
- 140 imágenes en 32 páginas: todas con alt (60 vacío a propósito, por ser decorativas) y con medidas
- Las fotos fuera de la primera pantalla cargan en diferido
- Imagen propia al compartir cada página de servicio (1.200 × 630)

## Hallazgos

### 1. [Low] El recorte de prensa de 1991 pesa 338 KB y no tiene versión para móvil

Es la imagen más pesada de la portada y la única en JPEG. Carga en diferido, así que no frena la primera pantalla.

- Prueba: periodico.DBpCx696.jpeg, 1.200 × 1.600, se ve a 402 × 503 en el móvil. Lighthouse calcula 258 KiB de ahorro.
- Qué hacer: Guardarlo en WebP a 600 y 1.200 px y usar srcset en src/components/landing/Archive.tsx, como las demás fotos.
- Esfuerzo: Low. Dónde: Codebase/CMS.
- Cómo comprobarlo: La portada en móvil descarga menos de 100 KB para esa imagen.

### 2. [Low] La página de reforma se ilustra con una piscina que no se presenta como reforma

La foto es real, pero nada dice que sea una reforma. Un antes y después convencería más.

- Prueba: src/pages/[...service].astro: renovation usa piscina-cascada-muro-piedra.
- Qué hacer: Cambiarla por un antes y después propio cuando haya fotos.
- Esfuerzo: Low. Dónde: Codebase/CMS.
- Cómo comprobarlo: La página de reforma enseña una obra de reforma identificada.

## Qué pasó con lo del 25 de diciembre

- JPEG de 1920 px sin srcset ni WebP: Resuelto, salvo el recorte de prensa
- Las mismas cinco fotos se repiten: Resuelto: 10 fotos de obras

## Sin comprobar

- Posición en Google Imágenes
