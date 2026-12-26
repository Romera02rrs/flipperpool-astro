/** Opciones del simulador. Las comparten la pantalla, el motor 3D y la API: aquí no se importa nada del navegador. */
import type { SimulatorTexts } from '../../i18n/simulator';

export const SHAPES = ['rectangular', 'oval', 'kidney', 'ell'] as const;
export const LEVELS = ['buried', 'raised'] as const;
export const TILES = ['sky', 'navy', 'white', 'green', 'grey', 'sand'] as const;
export const MOTIFS = ['none', 'dolphin', 'compass', 'initials'] as const;
export const LIGHTS = ['none', 'white', 'blue', 'green', 'purple', 'red'] as const;

export type Design = {
  shape: (typeof SHAPES)[number];
  /** «raised» es semienterrada: asoma del suelo con un murito alrededor */
  level: (typeof LEVELS)[number];
  tile: (typeof TILES)[number];
  motif: (typeof MOTIFS)[number];
  /** Solo se usa con el dibujo «initials» */
  initials: string;
  border: boolean;
  beach: boolean;
  bench: boolean;
  steps: boolean;
  /** Se apunta para el presupuesto; el dibujo no cambia */
  overflow: boolean;
  light: (typeof LIGHTS)[number];
};

/** Largo y ancho en metros de la piscina que se dibuja. En la foto se agranda o encoge a ojo. */
export const LENGTH = 8;
export const WIDTH = 4;

export const DEFAULT_DESIGN: Design = {
  shape: 'rectangular',
  level: 'buried',
  tile: 'sky',
  motif: 'none',
  initials: '',
  border: false,
  beach: false,
  bench: false,
  steps: true,
  overflow: false,
  light: 'none',
};

/** Dónde está la piscina en la foto. x, y y horizon van de 0 a 1, desde arriba a la izquierda. */
export type Placement = {
  x: number;
  y: number;
  /** Giro en grados */
  rotation: number;
  /** 1 = tamaño real si la foto se hizo de pie, a la altura de los ojos */
  scale: number;
  /** Altura del horizonte: cuanto más arriba, más «desde arriba» se ve la piscina */
  horizon: number;
};

export const DEFAULT_PLACEMENT: Placement = { x: 0.5, y: 0.76, rotation: 0, scale: 1, horizon: 0.42 };

/** Sube o baja el punto de vista sin que la piscina cambie de sitio ni de tamaño aparente. */
export function tilt(placement: Placement, horizon: number): Placement {
  const next = Math.min(placement.y - MIN_BELOW_HORIZON, Math.max(-0.4, horizon));
  const scale = (placement.scale * (placement.y - placement.horizon)) / (placement.y - next);
  return { ...placement, horizon: next, scale };
}

/** La piscina va siempre en el suelo: su centro no puede acercarse más al horizonte. */
export const MIN_BELOW_HORIZON = 0.08;

const OPTIONS = { shape: SHAPES, level: LEVELS, tile: TILES, motif: MOTIFS, light: LIGHTS } as const;
const SWITCHES = ['border', 'beach', 'bench', 'steps', 'overflow'] as const;

export const cleanInitials = (text: string) => (text.match(/\p{L}/gu) ?? []).slice(0, 2).join('').toUpperCase();

/** Comprueba un diseño llegado de fuera. Devuelve null si trae algo que el simulador no ofrece. */
export function parseDesign(input: unknown): Design | null {
  if (typeof input !== 'object' || input === null) return null;
  const data = input as Record<string, unknown>;
  const validOptions = Object.entries(OPTIONS).every(([key, values]) => (values as readonly unknown[]).includes(data[key]));
  const validSwitches = SWITCHES.every((key) => typeof data[key] === 'boolean');
  if (!validOptions || !validSwitches || typeof data.initials !== 'string') return null;
  const { shape, level, tile, motif, light, border, beach, bench, steps, overflow } = data as Design;
  return { shape, level, tile, motif, light, border, beach, bench, steps, overflow, initials: cleanInitials(data.initials) };
}

type SummaryTexts = Pick<SimulatorTexts, 'labels' | 'shape' | 'level' | 'tile' | 'motif' | 'light'>;

/** El diseño en palabras, para la pantalla final y para el correo. */
export function summarize(design: Design, t: SummaryTexts): { label: string; value: string }[] {
  const extras = SWITCHES.filter((key) => design[key]).map((key) => t.labels[key]);
  const initials = design.motif === 'initials' && design.initials ? ` (${design.initials})` : '';
  return [
    { label: t.labels.shape, value: t.shape[design.shape] },
    { label: t.labels.level, value: t.level[design.level] },
    { label: t.labels.tile, value: t.tile[design.tile] },
    { label: t.labels.motif, value: t.motif[design.motif] + initials },
    ...(extras.length ? [{ label: '+', value: extras.join(', ') }] : []),
    { label: t.labels.light, value: t.light[design.light] },
  ];
}
