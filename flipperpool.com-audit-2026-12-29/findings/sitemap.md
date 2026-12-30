# Sitemap: flipperpool.com (30-12-2026)

Sin nota propia: puntúa dentro de Technical SEO.

## Qué funciona

- XML válido y declarado en robots.txt
- 32 direcciones, las mismas 32 que encuentra el rastreo, todas con 200 y canonical propio
- Sin páginas de relleno por municipio

## Hallazgos

### 1. [Low] El sitemap declara los idiomas a medias

Solo 10 de las 32 direcciones llevan idiomas, y los simuladores en inglés y alemán solo se citan entre ellos, mientras que el HTML los enlaza con los cuatro. El HTML está bien; sobra la versión del sitemap.

- Prueba: sitemap-0.xml: /en/pool-simulator/ y /de/pool-simulator/ declaran solo de y en. El complemento de Astro empareja solo páginas con el mismo nombre en todos los idiomas.
- Qué hacer: Quitar la opción i18n de sitemap() en astro.config.mjs y dejar los idiomas en el HTML. Incluido y probado en fixes/06.
- Esfuerzo: Low. Dónde: Codebase/CMS.
- Cómo comprobarlo: sitemap-0.xml tiene 32 direcciones y ningún hreflang.

### 2. [Info] El sitemap no lleva fecha de última modificación

Google solo usa lastmod si es fiable. Con 32 páginas no hace falta.

- Prueba: 32 <loc> y ningún <lastmod>.
- Qué hacer: Opcional.
- Esfuerzo: Low. Dónde: Codebase/CMS.
- Cómo comprobarlo: Sin acción.

## Páginas que faltan

- /mantenimiento-piscinas/ (servicio que se vende en la portada y no tiene página)
- /obras/ (cuando haya datos de obras reales)

## Sin comprobar

- Si el sitemap está enviado en Search Console: las capturas del 29 de diciembre no enseñan esa pantalla
