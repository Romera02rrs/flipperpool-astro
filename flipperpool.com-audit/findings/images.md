# Images: 62/100

**Funciona:** 12 de 12 imágenes de contenido con texto alternativo; Ancho y alto declarados, y carga diferida.

#### [Medium] JPEG de 1920 px sin srcset ni WebP
pool-1.jpg pesa 965 kB y se muestra a 268 px de ancho en móvil; pool-4.jpg, 618 kB. Ninguna foto ofrece variantes.

- **Arreglo:** Generar WebP o AVIF a 480, 800 y 1200 px y añadir srcset y sizes. Con React, usar getImage() en la página .astro y pasar el resultado como prop.
- **Comprobar:** image-delivery-insight sin ahorro relevante en Lighthouse
- **Dónde y esfuerzo:** Codebase/CMS, Medium

#### [Low] Las mismas cinco fotos se repiten
Las fotos de servicios e historia se reutilizan en la galería, y la imagen para redes es la misma pool-2.jpg.

- **Arreglo:** Sustituirlas por obras propias a medida que se tengan.
- **Comprobar:** Fotos distintas por sección
- **Dónde y esfuerzo:** Codebase/CMS, Medium

