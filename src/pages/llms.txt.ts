import type { APIRoute } from 'astro';
import { BUSINESS } from '../business';
import { LOCALES, SITE_URL, de, en, es, fr } from '../i18n';
import { SERVICES } from '../i18n/services';
import { SERVICE_PAGES, SERVICE_ROUTES } from '../i18n/service-routes';
import { SIMULATOR } from '../i18n/simulator';
import { SIMULATOR_ROUTES } from '../i18n/simulator-routes';

const DICTS = { es, en, de, fr };

/** Resumen para asistentes de IA (llmstxt.org). Sale de los mismos textos que la web: aquí no se escribe nada a mano. */
export const GET: APIRoute = () => {
  const text = `# Flipper Pool

> ${es.meta.description}

- Teléfono y WhatsApp: ${BUSINESS.phone}
- Correo: ${BUSINESS.email}
- Razón social: ${BUSINESS.legalName}

## Servicios

${es.services.items.map((s) => `- **${s.title}**: ${s.description}`).join('\n')}

## ${es.faq.tag}

${es.faq.items.map((f) => `### ${f.question}\n\n${f.answer}`).join('\n\n')}

## Páginas de servicio

${LOCALES.flatMap((l) => SERVICE_PAGES.map((p) => `- [${SERVICES[l.code].pages[p].heading}](${new URL(SERVICE_ROUTES[l.code][p].path, SITE_URL).href}): ${SERVICES[l.code].pages[p].meta.description}`)).join('\n')}

## Simulador de piscinas

${LOCALES.map((l) => `- [${SIMULATOR[l.code].heading}](${new URL(SIMULATOR_ROUTES[l.code], SITE_URL).href}): ${SIMULATOR[l.code].meta.description}`).join('\n')}

## Web e idiomas

${LOCALES.map((l) => `- [${l.name}](${new URL(l.path, SITE_URL).href}): ${DICTS[l.code].meta.description}`).join('\n')}

## Perfiles

- [Instagram](${BUSINESS.instagram}): ${BUSINESS.instagramHandle}
- [Google](${BUSINESS.googleProfile}): ficha y reseñas
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
