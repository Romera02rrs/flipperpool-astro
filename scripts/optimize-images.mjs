// Compresión one-off de los assets fotográficos: máx. 1920 px de ancho,
// JPEG progresivo con mozjpeg. Solo sobrescribe si el resultado es menor.
import sharp from 'sharp';
import { readdir, stat, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';

const DIR = 'src/assets';
const MAX_WIDTH = 1920;

const files = (await readdir(DIR)).filter((f) => /\.(jpe?g)$/i.test(f));

for (const file of files) {
  const filePath = path.join(DIR, file);
  const before = (await stat(filePath)).size;
  const buffer = await sharp(filePath)
    .rotate() // aplica la orientación EXIF antes de eliminar metadatos
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .jpeg({ quality: 78, mozjpeg: true, progressive: true })
    .toBuffer();

  if (buffer.length < before) {
    await writeFile(filePath, buffer);
    console.log(`${file}: ${(before / 1024).toFixed(0)}kB -> ${(buffer.length / 1024).toFixed(0)}kB`);
  } else {
    console.log(`${file}: ya optimizada (${(before / 1024).toFixed(0)}kB)`);
  }
}

// El póster del vídeo: de PNG (1,5 MB) a JPEG comprimido
const posterBuffer = await sharp(path.join(DIR, 'pool-dark.png'))
  .resize({ width: MAX_WIDTH, withoutEnlargement: true })
  .jpeg({ quality: 72, mozjpeg: true, progressive: true })
  .toBuffer();
await writeFile(path.join(DIR, 'pool-dark.jpg'), posterBuffer);
console.log(`pool-dark.jpg creado: ${(posterBuffer.length / 1024).toFixed(0)}kB`);
