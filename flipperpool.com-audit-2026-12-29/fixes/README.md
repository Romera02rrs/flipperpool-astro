# Cómo usar estos arreglos

El 30 de diciembre se aplicaron en el proyecto el parche `06` y los textos de la parte 1 de `05`. Falta publicarlos. El `07` no se ha aplicado.

## Orden recomendado

1. **Analytics:** borrar las reglas que cuentan contactos falsos (`05`, parte 3). Son 5 minutos y no hay que publicar nada.
2. **Código:** publicar los cambios. El parche `06` ya está aplicado: no hay que volver a ponerlo.
3. **Tag Manager:** cambiar los dos activadores (`05`, parte 3). El del formulario necesita el paso 2 publicado.
4. **Fichas:** empezar por Google y Facebook (`05`, parte 5).
5. **Lo que depende de tus respuestas:** parte 2 de `05`.

## Qué es cada archivo

| Archivo | Para qué | ¿Listo? |
|---|---|---|
| `01-organization-schema.jsonld` | Datos de la empresa, como deberían salir en las portadas | De consulta, no se pega: los nombres de las imágenes cambian en cada publicación. Lo importante ya va en `06` |
| `02-service-schema.jsonld` | Datos de una página de servicio, con las piezas enlazadas entre sí | Aplicado en `src/pages/[...service].astro` |
| `03-robots-or-llms.txt` | El robots.txt actual | Ya está publicado. No hay que hacer nada |
| `04-titles-and-descriptions.csv` | Títulos de los simuladores y descripciones de las portadas | Aplicado |
| `05-copy-and-offsite.md` | Textos en cuatro idiomas, medición, Cloudflare y fichas | Parte 1, aplicada. Parte 2, falta tu respuesta |
| `06-cambios-de-codigo.patch` | Arreglos de código ya probados | Aplicado |
| `07-enlaces-en-tarjetas.patch` | Dos enlaces de texto en las tarjetas de servicios de la portada | Opcional |

## Qué cambia el parche `06`

- El aviso de cookies deja de tapar los botones de la portada en portátil y «Siguiente» en el simulador del móvil.
- Página de error propia, con enlaces a los cuatro idiomas y el teléfono.
- La web avisa a Tag Manager solo cuando una petición se ha enviado de verdad, y solo si se han aceptado las cookies.
- El simulador ya no da un salto cuando el navegador no puede dibujar en 3D.
- Las páginas interiores dejan de dar un salto al cargar en móviles de 390 y 393 px, y la cabecera cabe en una fila desde 360 px.
- Cabecera HSTS, sitemap sin idiomas a medias, y fuera el nivel de precios «€€€», que nadie ha confirmado.

Se aplicó desde la raíz del proyecto con:

```
git apply flipperpool.com-audit-2026-12-29/fixes/06-cambios-de-codigo.patch
```

## El parche `07` es opcional

Querías las páginas de servicio solo en el pie, y ahí siguen: Google las encuentra sin problema. Este parche añade un enlace de texto en las tarjetas «Obra nueva» y «Reforma» de la portada, para darles algo más de peso y que quien lee la tarjeta pueda seguir. No toca el menú, y se puede poner con el `06` o sin él.

```
git apply flipperpool.com-audit-2026-12-29/fixes/07-enlaces-en-tarjetas.patch
```

## Cómo se han probado

En una copia del proyecto, compilada y servida en local con el motor de Cloudflare. Aviso de cookies en los cuatro idiomas y cinco tamaños de pantalla; cabecera en nueve anchos; formulario de contacto, simulador y chat, con la petición completa y a medias; página de error, sitemap y datos estructurados de las 32 páginas. Los envíos eran simulados: no ha salido ningún correo. No se ha probado en Safari ni en un móvil real.

## Comprobar después de publicar

```
curl -I https://flipperpool.com/ | grep -i strict-transport
curl -I https://www.flipperpool.com/reforma-piscinas/ | grep -i location
curl -s -o /dev/null -w '%{http_code}\n' https://flipperpool.com/no-existe/
curl -s https://flipperpool.com/sitemap-0.xml | grep -c hreflang
```

Tiene que salir: la cabecera; `https://flipperpool.com/reforma-piscinas/`; `404`; y `0`.

## TO CONFIRM: lo que falta saber

- TO CONFIRM: cuánto dura una reforma y si tiene garantía.
- TO CONFIRM: en qué consiste el mantenimiento. Solo hace falta si a finales de enero decidís hacer la página.
- TO CONFIRM: municipio, año y medidas de las obras de la galería.
- TO CONFIRM: nombres de las personas de la empresa que se puedan publicar.
- TO CONFIRM: que Facebook ya enseña el 661 260 491. El cambio está pendiente.
- TO CONFIRM: autor (nombre o iniciales) y fecha de las reseñas de la portada.

Ya respondido: los 20.000 € son un ejemplo, y no quieres precios en la web.
