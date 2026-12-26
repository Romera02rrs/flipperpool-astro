import type { LocaleCode } from './index';

/** Ruta del simulador en cada idioma (sin los textos, para no cargarlos en la portada). */
export const SIMULATOR_ROUTES: Record<LocaleCode, string> = {
  es: '/simulador/',
  en: '/en/pool-simulator/',
  de: '/de/pool-simulator/',
  fr: '/fr/simulateur-piscine/',
};
