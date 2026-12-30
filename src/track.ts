/**
 * Avisa a Tag Manager de que una petición ha llegado de verdad.
 * `dataLayer` solo existe si se han aceptado las cookies: sin permiso no se envía nada.
 */
export function trackLead(origen: 'contacto' | 'simulador' | 'chat') {
  const { dataLayer } = window as unknown as { dataLayer?: unknown[] };
  dataLayer?.push({ event: 'contacto_enviado', origen });
}
