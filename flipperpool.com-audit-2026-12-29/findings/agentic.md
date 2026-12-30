# AI Search Readiness (agentes): flipperpool.com (30-12-2026)

Sin nota propia: alimenta AI Search Readiness. Fracción de navegación para agentes de Lighthouse: 3/3.

## Qué funciona

- 3 de 3 comprobaciones de Lighthouse para agentes en las tres páginas medidas
- El contenido se lee sin JavaScript
- robots.txt deja pasar a todos los rastreadores de IA
- llms.txt válido, generado desde los textos de la web

## Hallazgos

### 1. [Low] El buscador para agentes de Cloudflare enseña la web vieja y, primero, el aviso legal

La función «Search for Agents» (beta) está activa y responde en /.well-known/search. Su copia es de antes de los cambios del 29 de diciembre: no conoce las páginas de servicio y usa el nombre antiguo. Al buscar «mantenimiento de piscinas» da primero el aviso legal, con la dirección postal.

- Prueba: Comprobado el 29 y el 30 de diciembre: 57 «Flipperpool» frente a 15 «Flipper Pool» y ninguna página nueva en 9 consultas. Cloudflare la renueva cada 24 h por defecto.
- Qué hacer: Volver a mirarlo el 31 de diciembre. Si sigue igual, forzar la actualización en el panel. Excluir las páginas legales con un filtro de rutas.
- Esfuerzo: Low. Dónde: Hosting/DNS.
- Cómo comprobarlo: /.well-known/search?q=reforma+de+piscinas devuelve /reforma-piscinas/.

### 2. [Info] Markdown por página, Content-Signal y catálogo de IA: opcionales

Ningún asistente ha confirmado que los use. Hoy no aportan nada medible.

- Prueba: agentic_check.py: sin errores, solo avisos informativos.
- Qué hacer: Sin cambios.
- Esfuerzo: Low. Dónde: Codebase/CMS.
- Cómo comprobarlo: Sin acción.

## Sin comprobar

- Respuestas reales de ChatGPT, Gemini, Perplexity o Copilot
