/** Opciones y límites del formulario de contacto. Los comparten la web y la API. */
export const SOURCES = ['recomendacion', 'google', 'ia', 'instagram', 'anuncio', 'cliente', 'otro'] as const;
export type Source = (typeof SOURCES)[number];

export const MAX_PHOTOS = 5;
/** Tamaño máximo de cada foto original, tal como la elige el visitante */
export const MAX_ORIGINAL_MB = 20;
/** Tamaño máximo de cada foto ya reducida, que es la que se envía */
export const MAX_PHOTO_BYTES = 1_000_000;
export const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
