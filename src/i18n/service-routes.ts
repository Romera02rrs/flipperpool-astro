import type { LocaleCode } from './index';

export type ServicePage = 'construction' | 'renovation' | 'cost';
export const SERVICE_PAGES: ServicePage[] = ['construction', 'renovation', 'cost'];

/** Rutas y nombres de las páginas de servicio (sin los textos, para no cargarlos en la portada). */
export const SERVICE_ROUTES: Record<LocaleCode, Record<ServicePage, { path: string; label: string }>> = {
  es: {
    construction: { path: '/construccion-piscinas-denia/', label: 'Construcción de piscinas en Dénia' },
    renovation: { path: '/reforma-piscinas/', label: 'Reforma de piscinas' },
    cost: { path: '/precio-piscina-obra/', label: 'Cuánto cuesta una piscina' },
  },
  en: {
    construction: { path: '/en/pool-construction-denia/', label: 'Pool construction in Dénia' },
    renovation: { path: '/en/pool-renovation/', label: 'Pool renovation' },
    cost: { path: '/en/pool-cost/', label: 'What a pool costs' },
  },
  de: {
    construction: { path: '/de/poolbau-denia/', label: 'Poolbau in Dénia' },
    renovation: { path: '/de/poolsanierung/', label: 'Poolsanierung' },
    cost: { path: '/de/pool-kosten/', label: 'Was ein Pool kostet' },
  },
  fr: {
    construction: { path: '/fr/construction-piscine-denia/', label: 'Construction de piscine à Dénia' },
    renovation: { path: '/fr/renovation-piscine/', label: 'Rénovation de piscine' },
    cost: { path: '/fr/prix-piscine/', label: 'Combien coûte une piscine' },
  },
};
