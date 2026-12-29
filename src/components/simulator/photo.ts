import type { PoolScene } from './scene/PoolScene';

const MAX_SIDE = 1600;
const MAX_BYTES = 1_900_000; // la API admite 2 MB

export function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('No se pudo abrir la imagen'));
    image.src = src;
  });
}

/**
 * Prepara la foto del visitante: la endereza (el navegador aplica la orientación al dibujarla),
 * la reduce y, al redibujarla, le quita los metadatos, incluida la ubicación.
 */
export async function readPhoto(file: File) {
  const url = URL.createObjectURL(file);
  try {
    const image = await loadImage(url);
    const scale = Math.min(1, MAX_SIDE / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(image.naturalWidth * scale);
    canvas.height = Math.round(image.naturalHeight * scale);
    if (!canvas.width || !canvas.height) throw new Error('Imagen vacía');
    canvas.getContext('2d')!.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Guarda el lienzo en JPEG, bajando la calidad hasta que quepa en `maxBytes`. */
export async function toJpeg(canvas: HTMLCanvasElement, maxBytes: number) {
  for (const quality of [0.88, 0.75, 0.6, 0.4]) {
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality));
    if (blob && blob.size <= maxBytes) return blob;
  }
  throw new Error('No se pudo crear la imagen');
}

/** Imagen final en JPEG: el jardín con la piscina y, debajo, una franja con el logo y el aviso. */
export async function finalImage(scene: PoolScene, aspect: number, logo: HTMLImageElement, notice: string) {
  const width = Math.round(aspect >= 1 ? MAX_SIDE : MAX_SIDE * aspect);
  const height = Math.round(width / aspect);
  const band = Math.round(width * 0.07);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height + band;
  const ctx = canvas.getContext('2d')!;
  scene.snapshot(width, height, (source) => ctx.drawImage(source, 0, 0));

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, height, width, band);
  ctx.drawImage(logo, band * 0.3, height + band * 0.1, band * 0.8, band * 0.8);
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#06294e';
  ctx.font = `600 ${band * 0.36}px 'Jost Variable', sans-serif`;
  ctx.fillText('flipperpool.com', band * 1.3, height + band * 0.53);
  ctx.textAlign = 'right';
  ctx.font = `400 ${band * 0.32}px 'Jost Variable', sans-serif`;
  ctx.fillText(notice, width - band * 0.4, height + band * 0.53);

  return toJpeg(canvas, MAX_BYTES);
}
