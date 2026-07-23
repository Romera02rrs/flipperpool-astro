export { es, type Dictionary } from './es';
export { en } from './en';
export { de } from './de';
export { fr } from './fr';

/** URL base del sitio en producción (cámbiala si el dominio final es otro). */
export const SITE_URL = 'https://flipperpool.com';

export type LocaleCode = 'es' | 'en' | 'de' | 'fr';

/** Idiomas disponibles: código, nombre en su propio idioma y ruta. */
export const LOCALES: { code: LocaleCode; name: string; path: string; hreflang: string }[] = [
  { code: 'es', name: 'Español', path: '/', hreflang: 'es' },
  { code: 'en', name: 'English', path: '/en/', hreflang: 'en' },
  { code: 'de', name: 'Deutsch', path: '/de/', hreflang: 'de' },
  { code: 'fr', name: 'Français', path: '/fr/', hreflang: 'fr' },
];
