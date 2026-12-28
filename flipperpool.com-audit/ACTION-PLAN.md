# Plan de acción: flipperpool.com

## Ya hecho en el código, pendiente de publicar
- Preguntas frecuentes visibles en 4 idiomas, sin precios.
- `llms.txt` generado desde los textos de la web.
- Alias, Instagram y servicios en los datos estructurados (sustituye a `fixes/01`, `fixes/02` y `fixes/03`; Facebook queda fuera hasta confirmarlo).
- Instagram en contacto y pie.
- Texto del plazo: una semana de obra una vez contratada.
- Menú de escritorio corregido en pantallas de menos de 1280 px.
- Tarjetas de la galería con un rol válido para lectores de pantalla y agentes.

La auditoría y su nota describen la web publicada el 25 de diciembre de 2026, antes de estos cambios.

## Quick Wins (días 1-7)
| # | Tarea | Prioridad | Dónde | Esfuerzo | Depende de | Comprobar | Primer indicio |
|---|---|---|---|---|---|---|---|
| 1 | Decidir si se permite el uso por IA y, en ese caso, quitar el robots.txt gestionado | High | Hosting/DNS | Low | Decisión del propietario | robots.txt sin bloqueo a Google-Extended | Menciones en asistentes |
| 2 | Verificar el dominio en Search Console y Bing, enviar el sitemap e inspeccionar las 4 portadas | High | Off-Site Accounts | Low | Ninguna; desbloquea toda la medición | Estado de inspección de URL | Páginas indexadas |
| 3 | Unificar nombre, dirección y teléfono en Google, Facebook, QDQ y Piscinas.com | High | Off-Site Accounts | Medium | Dirección confirmada: Calle Espigol 14. Falta confirmar nombre y teléfono | Las cuatro fichas coinciden | Búsquedas de marca y llamadas desde la ficha |
| 4 | Revisar la zona de servicio de la ficha de Google | High | Off-Site Accounts | Low | Acceso a la ficha | La zona abarca Alicante y Valencia, no toda España | Impresiones en Maps |
| 5 | Redirigir www al dominio principal | Medium | Hosting/DNS | Low | Ninguna | curl devuelve 301 | Un solo host en Search Console |
| 6 | Poner reseñas literales con nombre y fecha | Medium | Codebase/CMS | Low | Ficha de Google | Texto idéntico al original | Clics al formulario |
| 7 | Aclarar qué incluye la semana de obra | Medium | Codebase/CMS | Low | Confirmar alcance | Texto actualizado en 4 idiomas | Consultas recibidas |
| 8 | Liberar el botón principal del aviso de cookies en móvil | Medium | Codebase/CMS | Low | Ninguna | Captura móvil | Clics en el botón |
| 9 | Publicar los datos estructurados nuevos y añadir HSTS | Medium | Codebase/CMS | Low | Ninguna | validator.schema.org | Sin errores en Search Console |

## Inversiones (semanas 2-8)
| # | Tarea | Prioridad | Dónde | Esfuerzo | Depende de | Comprobar | Primer indicio |
|---|---|---|---|---|---|---|---|
| 1 | Publicar de 6 a 10 obras reales | High | Codebase/CMS | Medium | Fotos y permisos | Obras con municipio y año | Tiempo en página y solicitudes |
| 2 | Crear páginas de construcción, reforma y mantenimiento | High | Codebase/CMS | High | Mejor con obras reales | URLs indexadas | Impresiones por servicio |
| 3 | Crear página de precios, licencias y preguntas | High | Codebase/CMS | Medium | Rangos reales del propietario | URL indexada | Impresiones con 'precio' |
| 4 | Servir fotos adaptadas en WebP o AVIF | Medium | Codebase/CMS | Medium | Ninguna | Menos de 1.000 KiB en móvil | Peso de página |
| 5 | Traducir las páginas que funcionen a inglés, alemán y francés | Medium | Codebase/CMS | Medium | Datos de Search Console | hreflang recíproco | Impresiones por país |

## Revisión a 30 días: 24 de enero de 2027
1. Repetir estas búsquedas:
   - Flipperpool piscinas Dénia
   - flipperpool.com
   - "Flipperpool" constructores piscinas Dénia reseñas teléfono 661 260 491
   - construcción de piscinas de obra en Dénia
   - pool builders Dénia Jávea Moraira Costa Blanca
   - Poolbau Denia Costa Blanca Pool bauen lassen
2. Search Console: las 4 portadas indexadas.
3. `curl -sI https://www.flipperpool.com/` devuelve 301.
4. Datos estructurados sin errores en validator.schema.org.
5. Google, Facebook, QDQ y Piscinas.com con los mismos datos.

**Éxito:** los cinco puntos cumplidos y la web visible al buscar «Flipperpool». Las páginas nuevas necesitan entre 60 y 90 días para valorarse.
