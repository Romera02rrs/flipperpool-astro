import { createContext, useContext, type ReactNode } from 'react';
import { es, type Dictionary } from './es';

const I18nContext = createContext<Dictionary>(es);

export function I18nProvider({ dict, children }: { dict: Dictionary; children: ReactNode }) {
  return <I18nContext.Provider value={dict}>{children}</I18nContext.Provider>;
}

/** Devuelve el diccionario del idioma activo de la página. */
export function useDict(): Dictionary {
  return useContext(I18nContext);
}
