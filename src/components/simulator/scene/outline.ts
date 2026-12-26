import type { Design } from '../design';

/** Punto en el suelo: x hacia la derecha, z hacia quien mira. */
export type Point = [number, number];
export type Outline = Point[];

const TAU = Math.PI * 2;

/** Contorno de la piscina vista desde arriba, centrado y siempre en el mismo sentido de giro. */
export function poolOutline(shape: Design['shape'], length: number, width: number): Outline {
  const a = length / 2;
  const b = width / 2;
  switch (shape) {
    case 'oval':
      return Array.from({ length: 72 }, (_, i) => {
        const t = (i / 72) * TAU;
        // Algo más llena que una elipse, como las ovaladas de obra
        const round = (v: number) => Math.sign(v) * Math.abs(v) ** 0.85;
        return [a * round(Math.cos(t)), b * round(Math.sin(t))];
      });
    case 'kidney':
      return Array.from({ length: 96 }, (_, i) => {
        const t = (i / 96) * TAU;
        const x = a * Math.cos(t);
        const side = Math.sin(t);
        const lobe = 1.12 - 0.12 * Math.cos(t); // un lado más ancho que el otro
        const waist = side > 0 ? 1 - 0.55 * Math.exp(-((x / (0.42 * a)) ** 2)) : 1;
        return [x, b * lobe * side * waist];
      });
    case 'ell': {
      const h = b * 1.35;
      const arm = h * 1.15; // ancho de cada brazo
      return [[-a, -h], [a, -h], [a, -h + arm], [-a + arm * 1.35, -h + arm], [-a + arm * 1.35, h], [-a, h]];
    }
    default:
      return [[-a, -b], [a, -b], [a, b], [-a, b]];
  }
}

/** Ensancha el contorno una distancia fija, para la coronación. */
export function offsetOutline(outline: Outline, distance: number): Outline {
  const n = outline.length;
  return outline.map(([x, z], i) => {
    const [px, pz] = outline[(i + n - 1) % n];
    const [nx, nz] = outline[(i + 1) % n];
    const l1 = Math.hypot(x - px, z - pz) || 1;
    const l2 = Math.hypot(nx - x, nz - z) || 1;
    // Normales hacia fuera de los dos lados que llegan a la esquina
    const n1 = [(z - pz) / l1, -(x - px) / l1];
    const n2 = [(nz - z) / l2, -(nx - x) / l2];
    const k = distance / Math.max(0.3, 1 + n1[0] * n2[0] + n1[1] * n2[1]);
    return [x + (n1[0] + n2[0]) * k, z + (n1[1] + n2[1]) * k];
  });
}

/** Trozo del contorno a la izquierda (side = -1) o a la derecha (side = 1) de una línea x = limit. */
export function clipOutline(outline: Outline, limit: number, side: 1 | -1): Outline {
  const inside = ([x]: Point) => (x - limit) * side >= 0;
  const result: Outline = [];
  outline.forEach((p, i) => {
    const q = outline[(i + 1) % outline.length];
    if (inside(p)) result.push(p);
    if (inside(p) !== inside(q)) {
      const t = (limit - p[0]) / (q[0] - p[0]);
      result.push([limit, p[1] + (q[1] - p[1]) * t]);
    }
  });
  return result;
}

/** Puntos repartidos por igual a lo largo del contorno, separados un poco de la pared. */
export function pointsAlong(outline: Outline, count: number, inset: number): Point[] {
  const lengths = outline.map(([x, z], i) => {
    const [qx, qz] = outline[(i + 1) % outline.length];
    return Math.hypot(qx - x, qz - z);
  });
  const total = lengths.reduce((s, l) => s + l, 0);
  return Array.from({ length: count }, (_, k) => {
    let d = ((k + 0.5) / count) * total;
    let i = 0;
    while (d > lengths[i]) d -= lengths[i++];
    const [x, z] = outline[i];
    const [qx, qz] = outline[(i + 1) % outline.length];
    const [ux, uz] = [(qx - x) / lengths[i], (qz - z) / lengths[i]];
    return [x + ux * d - uz * inset, z + uz * d + ux * inset] as Point;
  });
}
