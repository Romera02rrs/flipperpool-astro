# Technical SEO: 84/100

**Funciona:** 16 de 16 URLs responden 200 y coinciden con las 16 del sitemap; HTML completo desde servidor (928 palabras sin JavaScript); Canonical y hreflang recíprocos (es, en, de, fr, x-default); HTTP a HTTPS en un solo salto 301; TLS 1.3; los 404 son reales.

#### [Medium] www.flipperpool.com no redirige a flipperpool.com
https://www.flipperpool.com/ responde 200 con la misma web. La canonical apunta a la versión sin www, lo que mitiga el duplicado, pero no sustituye a la redirección.

- **Arreglo:** Crear en Cloudflare una Redirect Rule 301 de www.flipperpool.com/* a https://flipperpool.com/$1. El fichero _redirects solo casa rutas, no dominios, así que no sirve para esto.
- **Comprobar:** curl -sI https://www.flipperpool.com/ devuelve 301 con Location https://flipperpool.com/
- **Dónde y esfuerzo:** Hosting/DNS, Low

#### [Low] Falta la cabecera HSTS
La respuesta HTTPS no envía Strict-Transport-Security. Es higiene de seguridad, no un factor de posicionamiento demostrado.

- **Arreglo:** Añadir 'Strict-Transport-Security: max-age=31536000' a public/_headers.
- **Comprobar:** curl -sI https://flipperpool.com/ muestra strict-transport-security
- **Dónde y esfuerzo:** Codebase/CMS, Low

#### [Low] El sitemap no relaciona las traducciones legales
Aviso legal y privacidad tienen slugs distintos por idioma y el plugin de sitemap no los empareja. El hreflang del HTML sí es correcto, por lo que el impacto es mínimo.

- **Arreglo:** No hacer nada, o excluir las legales del sitemap.
- **Comprobar:** Revisar sitemap-0.xml
- **Dónde y esfuerzo:** Codebase/CMS, Low

#### [Info] Las URLs sin barra final redirigen con 307
/en y /aviso-legal responden 307 hacia la versión con barra. Los enlaces internos ya usan la barra final.

- **Arreglo:** Sin acción; usar siempre la barra final en enlaces externos.
- **Comprobar:** curl -sI https://flipperpool.com/en
- **Dónde y esfuerzo:** Codebase/CMS, Low

