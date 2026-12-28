# Kit de arreglos

## Ya hecho en el código, pendiente de publicar
- Preguntas frecuentes visibles en 4 idiomas, sin precios.
- `llms.txt` generado desde los textos de la web.
- Alias, Instagram y servicios en los datos estructurados (sustituye a `fixes/01`, `fixes/02` y `fixes/03`; Facebook queda fuera hasta confirmarlo).
- Instagram en contacto y pie.
- Texto del plazo: una semana de obra una vez contratada.
- Menú de escritorio corregido en pantallas de menos de 1280 px.
- Tarjetas de la galería con un rol válido para lectores de pantalla y agentes.

La auditoría y su nota describen la web publicada el 25 de diciembre de 2026, antes de estos cambios.

| Archivo | Qué es | Dónde va |
|---|---|---|
| 01-organization-schema.jsonld | Datos de empresa | src/layouts/Layout.astro |
| 02-service-schema.jsonld | Marcado de los tres servicios | Portada o páginas de servicio |
| 03-robots-or-llms.txt | Borrador opcional de llms.txt | public/llms.txt |
| 04-titles-and-descriptions.csv | Títulos para las páginas nuevas | Páginas nuevas |
| 05-copy-and-offsite.md | Textos y fichas externas | Web y perfiles |

El 01 sustituye a `businessSchema`; conserva la lógica de `description` por idioma. El 03 es opcional y se publica como `public/llms.txt`; no toca `robots.txt`.

## TO CONFIRM
- TO CONFIRM: Nombre público: Flipperpool o Flipper Pool
- TO CONFIRM: Si el teléfono +34 673 45 98 21 de Facebook sigue activo
- TO CONFIRM: Que la página de Facebook es de la empresa
- TO CONFIRM: Horario de atención
- TO CONFIRM: Rangos de precio reales
- TO CONFIRM: Si las fotos de Instagram son de obras propias y se pueden usar en la web

No añadas `aggregateRating` con las reseñas de Google: Google no muestra estrellas por valoraciones sobre la propia empresa.

## Comprobar tras publicar
```
curl -sI https://www.flipperpool.com/
curl -sI https://flipperpool.com/ | grep -i strict
```
Y pasar la portada por https://validator.schema.org/
