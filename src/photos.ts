import type { ImageMetadata } from 'astro';

/** Fotos de obras. Los textos de cada una están en `gallery.works` de cada idioma. */
export type PhotoId =
  | 'piscina-vistas-denia'
  | 'piscina-con-spa'
  | 'piscina-jardin-cesped'
  | 'piscina-borde-infinito-mar'
  | 'piscina-cascada-muro-piedra'
  | 'piscina-moderna-playa'
  | 'piscina-palmeras-mosaico'
  | 'piscina-desbordante-olivo'
  | 'piscina-gresite-tortuga'
  | 'piscina-casa-de-campo';

const files = import.meta.glob<ImageMetadata>('./assets/photos/*.webp', { eager: true, import: 'default' });
const file = (id: PhotoId, width: number | 'full') => files[`./assets/photos/${id}-${width}.webp`];

/**
 * Atributos de <img> para que cada pantalla descargue solo el tamaño que necesita.
 * En móvil, `sizes` declara menos ancho del real a propósito: así una pantalla 3x
 * usa la de 960, que ya se ve nítida y pesa la mitad que la de 1600.
 */
export function photo(id: PhotoId) {
  const large = file(id, 1600);
  return {
    src: large.src,
    srcSet: [480, 960, 1600].map((w) => `${file(id, w).src} ${w}w`).join(', '),
    width: large.width,
    height: large.height,
  };
}

/** La foto entera a su resolución original, para verla ampliada. */
export function fullPhoto(id: PhotoId) {
  const full = file(id, 'full');
  return {
    src: full.src,
    width: full.width,
    height: full.height,
    preview: file(id, 480).src,
  };
}
