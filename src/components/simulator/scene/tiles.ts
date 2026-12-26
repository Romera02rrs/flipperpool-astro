import type { Design } from '../design';

type Rgb = [number, number, number];
type Palette = { tones: string[]; dark: string; light: string };

/** Color de las teselas y de los dibujos que van encima, elegidos para que se distingan bajo el agua. */
export const PALETTES: Record<Design['tile'], Palette> = {
  sky: { tones: ['#8fd0ea', '#a9ddf0', '#74bfe0', '#bfe7f5'], dark: '#0b4f9e', light: '#ffffff' },
  navy: { tones: ['#1f4f92', '#2a62a8', '#173f7a', '#3a74b8'], dark: '#ffffff', light: '#8fd0ea' },
  white: { tones: ['#f4f7f7', '#e6eeee', '#ffffff', '#dbe7e8'], dark: '#0b5cad', light: '#7cc6e8' },
  green: { tones: ['#6fc2ad', '#8dd3c0', '#57ae99', '#a5dfcf'], dark: '#0c5a55', light: '#ffffff' },
  grey: { tones: ['#8f9aa1', '#a3adb3', '#7b878e', '#b4bdc2'], dark: '#1d2f3d', light: '#ffffff' },
  sand: { tones: ['#dccba6', '#e8dabb', '#cdb98f', '#efe5cc'], dark: '#7a5230', light: '#ffffff' },
};

const TILE_PX = 8;

const hex = (color: string): Rgb => [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16)) as Rgb;

function canvasOf(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return { canvas, ctx: canvas.getContext('2d', { willReadFrequently: true })! };
}

// Azar repetible: el mosaico no cambia cada vez que se toca una opción
function noise(x: number, y: number) {
  const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return v - Math.floor(v);
}

/** Convierte un mapa de colores (un píxel por tesela) en un mosaico con sus juntas. */
function mosaic(cols: number, rows: number, colorAt: (x: number, y: number) => Rgb, tilePx = TILE_PX) {
  const { canvas: small, ctx: sctx } = canvasOf(cols, rows);
  const data = sctx.createImageData(cols, rows);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) data.data.set([...colorAt(x, y), 255], (y * cols + x) * 4);
  }
  sctx.putImageData(data, 0, 0);

  const { canvas, ctx } = canvasOf(cols * tilePx, rows * tilePx);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(small, 0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(255,255,255,0.38)';
  for (let x = 0; x < cols; x++) ctx.fillRect(x * tilePx, 0, 1, canvas.height);
  for (let y = 0; y < rows; y++) ctx.fillRect(0, y * tilePx, canvas.width, 1);
  return canvas;
}

function baseColor(tile: Design['tile']) {
  const tones = PALETTES[tile].tones.map(hex);
  return (x: number, y: number) => tones[Math.floor(noise(x, y) ** 1.5 * tones.length)];
}

/** Mosaico liso que se repite, para paredes, escalones y bancos. */
export const plainTiles = (tile: Design['tile']) => mosaic(48, 48, baseColor(tile), 10);

/** Cenefa: ola griega de 8 teselas de alto que se repite en horizontal. */
export function borderTiles(tile: Design['tile']) {
  const { dark, light } = PALETTES[tile];
  const pattern = [
    'dddddddddddd',
    '............',
    'dddddddddd..',
    'd........d..',
    'd..dddd..d..',
    'd..d..d..d..',
    'd..dddd..ddd',
    'dddddddddddd',
  ];
  const [d, l] = [hex(dark), hex(light)];
  return mosaic(12, 8, (x, y) => (pattern[y][x] === 'd' ? d : l), 16);
}

function drawCompass(ctx: CanvasRenderingContext2D, size: number, dark: string, light: string) {
  const r = size / 2;
  ctx.translate(r, r);
  ctx.strokeStyle = dark;
  ctx.lineWidth = size * 0.035;
  for (const k of [0.72, 0.58]) {
    ctx.beginPath();
    ctx.arc(0, 0, r * k, 0, Math.PI * 2);
    ctx.stroke();
  }
  const star = (length: number, half: number, offset: number) => {
    for (let i = 0; i < 4; i++) {
      ctx.save();
      ctx.rotate(offset + (i * Math.PI) / 2);
      for (const [sign, color] of [[1, dark], [-1, light]] as const) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -length);
        ctx.lineTo(sign * half, -half);
        ctx.fill();
      }
      ctx.restore();
    }
  };
  star(r * 0.66, r * 0.13, Math.PI / 4);
  star(r * 0.98, r * 0.17, 0);
}

function drawInitials(ctx: CanvasRenderingContext2D, size: number, text: string, dark: string) {
  ctx.fillStyle = dark;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 ${size * (text.length > 1 ? 0.72 : 1)}px 'Cormorant Garamond Variable', Georgia, serif`;
  ctx.fillText(text, size / 2, size * 0.54, size);
}

/** Dibujo del fondo a tamaño de teselas. Devuelve null donde se ve el gresite liso. */
function motifMap(design: Design, tiles: number, logo: HTMLImageElement | null) {
  const { dark, light } = PALETTES[design.tile];
  const over = 4;
  const { canvas, ctx } = canvasOf(tiles * over, tiles * over);
  if (design.motif === 'dolphin' && logo) ctx.drawImage(logo, 0, 0, canvas.width, canvas.height);
  else if (design.motif === 'compass') drawCompass(ctx, canvas.width, dark, light);
  else if (design.motif === 'initials' && design.initials.trim()) drawInitials(ctx, canvas.width, design.initials.trim(), dark);
  else return null;

  const { ctx: small } = canvasOf(tiles, tiles);
  small.imageSmoothingQuality = 'high';
  small.drawImage(canvas, 0, 0, tiles, tiles);
  const { data } = small.getImageData(0, 0, tiles, tiles);
  const [d, l] = [hex(dark), hex(light)];
  const darkLum = d[0] + d[1] + d[2];
  const lightLum = l[0] + l[1] + l[2];
  return (x: number, y: number): Rgb | null => {
    const i = (y * tiles + x) * 4;
    if (data[i + 3] < 110) return null;
    const lum = data[i] + data[i + 1] + data[i + 2];
    // El logo trae sus propios azules: se traducen a los colores del gresite elegido
    if (design.motif === 'dolphin') return lum < 480 ? d : l;
    return Math.abs(lum - darkLum) < Math.abs(lum - lightLum) ? d : l;
  };
}

/** Fondo completo de la piscina, con el dibujo centrado en (cx, cz). Medidas en metros. */
export function floorTiles(
  design: Design,
  box: { width: number; depth: number },
  center: { x: number; z: number; size: number },
  logo: HTMLImageElement | null,
) {
  const tile = 0.035;
  const cols = Math.ceil(box.width / tile);
  const rows = Math.ceil(box.depth / tile);
  const base = baseColor(design.tile);
  const n = Math.round(center.size / tile);
  const motif = motifMap(design, n, logo);
  const x0 = Math.round((center.x + box.width / 2) / tile - n / 2);
  const y0 = Math.round((center.z + box.depth / 2) / tile - n / 2);
  return mosaic(cols, rows, (x, y) => {
    const [mx, my] = [x - x0, y - y0];
    const inMotif = motif && mx >= 0 && my >= 0 && mx < n && my < n;
    return (inMotif && motif(mx, my)) || base(x, y);
  });
}

/** Piedra clara de la coronación: una losa de medio metro que se repite. */
export function copingStone() {
  const size = 128;
  const { canvas, ctx } = canvasOf(size, size);
  ctx.fillStyle = '#e6dcc8';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 900; i++) {
    const v = noise(i, 7);
    ctx.fillStyle = v > 0.5 ? 'rgba(255,255,255,0.16)' : 'rgba(120,95,60,0.10)';
    ctx.fillRect(noise(i, 1) * size, noise(i, 2) * size, 1 + noise(i, 3) * 7, 1 + noise(i, 4) * 3);
  }
  ctx.fillStyle = 'rgba(95,80,60,0.55)';
  ctx.fillRect(0, 0, 2, size);
  return canvas;
}

/** Mortero enlucido a llana, para el murito: más tostado que la corona, con aguas suaves, pasadas de llana y grano de arena. */
export function mortar() {
  const size = 512;
  const { canvas, ctx } = canvasOf(size, size);
  ctx.fillStyle = '#d8bf98';
  ctx.fillRect(0, 0, size, size);
  // Lo que se sale por un lado entra por el otro, para que no se note la repetición
  const wrapped = (x: number, y: number, draw: () => void) => {
    for (const dx of [-size, 0, size])
      for (const dy of [-size, 0, size]) {
        ctx.save();
        ctx.translate(x + dx, y + dy);
        draw();
        ctx.restore();
      }
  };
  for (let i = 0; i < 46; i++) {
    const radius = 40 + noise(i, 23) * 80;
    const tone = noise(i, 24) > 0.5 ? '255,240,212' : '134,102,62';
    wrapped(noise(i, 21) * size, noise(i, 22) * size, () => {
      const cloud = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
      cloud.addColorStop(0, `rgba(${tone},0.2)`);
      cloud.addColorStop(1, `rgba(${tone},0)`);
      ctx.scale(1.7, 0.7);
      ctx.fillStyle = cloud;
      ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
    });
  }
  ctx.lineCap = 'round';
  for (let i = 0; i < 90; i++) {
    const radius = 90 + noise(i, 33) * 160;
    const from = -Math.PI / 2 + (noise(i, 34) - 0.5) * 1.6;
    wrapped(noise(i, 31) * size, noise(i, 32) * size, () => {
      ctx.lineWidth = 10 + noise(i, 35) * 26;
      ctx.strokeStyle = noise(i, 36) > 0.5 ? 'rgba(255,244,222,0.07)' : 'rgba(110,82,48,0.05)';
      ctx.beginPath();
      ctx.arc(0, radius, radius, from, from + 0.5 + noise(i, 37) * 0.6);
      ctx.stroke();
    });
  }
  for (let i = 0; i < 14000; i++) {
    ctx.fillStyle = noise(i, 43) > 0.45 ? 'rgba(104,78,46,0.22)' : 'rgba(255,248,232,0.26)';
    ctx.fillRect(noise(i, 41) * size, noise(i, 42) * size, 1.6, 1.6);
  }
  return canvas;
}
