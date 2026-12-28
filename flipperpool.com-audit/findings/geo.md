# AI Search Readiness: 60/100

**Funciona:** Contenido legible sin JavaScript; Buscadores de IA como OAI-SearchBot y PerplexityBot no bloqueados; CLS y nombres accesibles correctos.

#### [High] La empresa figura con datos distintos según el sitio
La web usa 'Flipperpool'; Google Maps, Facebook y QDQ usan 'Flipper Pool'. QDQ indica Calle Hermita 41, un fragmento de búsqueda menciona Calle Sertori 22 y el aviso legal dice Calle Espigol 14. Facebook aparece con otro teléfono, +34 673 45 98 21.

- **Arreglo:** Elegir un nombre, una dirección y un teléfono, y corregir primero Google, luego Facebook, QDQ y Piscinas.com.
- **Comprobar:** Las cuatro fichas muestran exactamente los mismos datos y enlazan a flipperpool.com
- **Dónde y esfuerzo:** Off-Site Accounts, Medium

#### [High] La web no aparece en las búsquedas comprobadas
En 12 búsquedas con WebSearch, incluida una limitada al dominio, no salió ninguna URL de flipperpool.com. Sí salieron su Facebook y directorios. Es un buscador intermediario: no demuestra que Google no la tenga indexada.

- **Arreglo:** Verificar el dominio en Search Console, enviar el sitemap e inspeccionar las 4 portadas. Hacer lo mismo en Bing.
- **Comprobar:** La inspección de URL en Search Console dice 'La URL está en Google'
- **Dónde y esfuerzo:** Off-Site Accounts, Low

#### [Low] Las tarjetas de la galería fallan en accesibilidad para agentes
Lighthouse Agentic Browsing da 1/2: figure con role=button no es un rol válido.

- **Arreglo:** Mantener figure y poner dentro un button real.
- **Comprobar:** Lighthouse Agentic Browsing pasa a 2/2
- **Dónde y esfuerzo:** Codebase/CMS, Low

#### [Medium] Cloudflare bloquea Google-Extended y otros rastreadores de IA
El robots.txt publicado bloquea GPTBot, ClaudeBot y Google-Extended, entre otros. No está en el repositorio: lo añade Cloudflare. Según la documentación de Google, Google-Extended controla también si Gemini puede usar la web para fundamentar sus respuestas. No afecta a Google Search.

- **Arreglo:** Si se quiere aparecer en asistentes de IA, desactivar el robots.txt gestionado en Cloudflare. A cambio, el contenido también podrá usarse para entrenar modelos: es decisión del propietario.
- **Comprobar:** https://flipperpool.com/robots.txt ya no contiene Google-Extended con Disallow
- **Dónde y esfuerzo:** Hosting/DNS, Low

