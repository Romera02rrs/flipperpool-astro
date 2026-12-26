import { BufferGeometry, Float32BufferAttribute, ShapeUtils, Vector2 } from 'three';
import type { Outline } from './outline';

type V3 = [number, number, number];
type V2 = [number, number];

/** Acumula caras orientándolas según su normal, para no depender del orden de los vértices. */
export class MeshBuilder {
  private position: number[] = [];
  private normal: number[] = [];
  private uv: number[] = [];

  private triangle(p: V3[], uv: V2[], n: V3) {
    const [a, b, c] = p;
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const facing =
      (u[1] * v[2] - u[2] * v[1]) * n[0] + (u[2] * v[0] - u[0] * v[2]) * n[1] + (u[0] * v[1] - u[1] * v[0]) * n[2];
    for (const i of facing >= 0 ? [0, 1, 2] : [0, 2, 1]) {
      this.position.push(...p[i]);
      this.normal.push(...n);
      this.uv.push(...uv[i]);
    }
  }

  /** Superficie horizontal, con agujero opcional. */
  flat(outline: Outline, y: number, uvOf: (x: number, z: number) => V2, hole?: Outline) {
    const vec = (o: Outline) => o.map(([x, z]) => new Vector2(x, z));
    const faces = ShapeUtils.triangulateShape(vec(outline), hole ? [vec(hole)] : []);
    const all = hole ? [...outline, ...hole] : outline;
    for (const face of faces) {
      const pts = face.map((i) => all[i]);
      this.triangle(pts.map(([x, z]) => [x, y, z]), pts.map(([x, z]) => uvOf(x, z)), [0, 1, 0]);
    }
    return this;
  }

  /** Pared vertical que sigue el contorno. Mira hacia dentro (1) o hacia fuera (-1). */
  wall(outline: Outline, top: number, bottom: number, facing: 1 | -1, uvOf: (along: number, y: number) => V2) {
    let along = 0;
    outline.forEach(([x, z], i) => {
      const [qx, qz] = outline[(i + 1) % outline.length];
      const length = Math.hypot(qx - x, qz - z);
      if (length < 1e-6) return;
      const n: V3 = [(-(qz - z) / length) * facing, 0, ((qx - x) / length) * facing];
      const [a, b, c, d]: V3[] = [[x, top, z], [qx, top, qz], [qx, bottom, qz], [x, bottom, z]];
      const [ua, ub, uc, ud] = [uvOf(along, top), uvOf(along + length, top), uvOf(along + length, bottom), uvOf(along, bottom)];
      this.triangle([a, b, c], [ua, ub, uc], n);
      this.triangle([a, c, d], [ua, uc, ud], n);
      along += length;
    });
    return this;
  }

  /** Banda horizontal entre dos contornos con los mismos puntos. */
  ring(inner: Outline, outer: Outline, y: number, uvOf: (along: number, across: 0 | 1) => V2) {
    let along = 0;
    inner.forEach((_, i) => {
      const j = (i + 1) % inner.length;
      const length = Math.hypot(outer[j][0] - outer[i][0], outer[j][1] - outer[i][1]);
      const at = (p: Outline, k: number): V3 => [p[k][0], y, p[k][1]];
      // Medido sobre el lado exterior, para que las juntas salgan perpendiculares también en las esquinas
      const u = (p: Outline, k: number) =>
        along + ((p[k][0] - outer[i][0]) * (outer[j][0] - outer[i][0]) + (p[k][1] - outer[i][1]) * (outer[j][1] - outer[i][1])) / length;
      const [ua, ub, uc, ud] = [uvOf(u(inner, i), 0), uvOf(u(inner, j), 0), uvOf(along + length, 1), uvOf(along, 1)];
      this.triangle([at(inner, i), at(inner, j), at(outer, j)], [ua, ub, uc], [0, 1, 0]);
      this.triangle([at(inner, i), at(outer, j), at(outer, i)], [ua, uc, ud], [0, 1, 0]);
      along += length;
    });
    return this;
  }

  build() {
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(this.position, 3));
    geometry.setAttribute('normal', new Float32BufferAttribute(this.normal, 3));
    geometry.setAttribute('uv', new Float32BufferAttribute(this.uv, 2));
    return geometry;
  }
}
