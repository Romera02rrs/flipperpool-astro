import type { LocaleCode } from './index';

export type LegalDoc = 'notice' | 'privacy' | 'cookies';
export const LEGAL_DOCS: LegalDoc[] = ['notice', 'privacy', 'cookies'];

/** Apartado del aviso legal sobre el chat, al que enlaza el propio chat. */
export const CHAT_LEGAL_ID = 'chat';

/** Rutas y nombres de las páginas legales (sin los textos, para no cargarlos en la portada). */
export const LEGAL_ROUTES: Record<LocaleCode, Record<LegalDoc, { path: string; label: string }>> = {
  es: {
    notice: { path: '/aviso-legal/', label: 'Aviso legal' },
    privacy: { path: '/privacidad/', label: 'Privacidad' },
    cookies: { path: '/cookies/', label: 'Cookies' },
  },
  en: {
    notice: { path: '/en/legal-notice/', label: 'Legal notice' },
    privacy: { path: '/en/privacy/', label: 'Privacy' },
    cookies: { path: '/en/cookies/', label: 'Cookies' },
  },
  de: {
    notice: { path: '/de/impressum/', label: 'Impressum' },
    privacy: { path: '/de/datenschutz/', label: 'Datenschutz' },
    cookies: { path: '/de/cookies/', label: 'Cookies' },
  },
  fr: {
    notice: { path: '/fr/mentions-legales/', label: 'Mentions légales' },
    privacy: { path: '/fr/confidentialite/', label: 'Confidentialité' },
    cookies: { path: '/fr/cookies/', label: 'Cookies' },
  },
};
