import {
  CanvasTexture,
  Color,
  Group,
  Matrix3,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  RepeatWrapping,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  Texture,
  Vector2,
  Vector3,
  WebGLRenderer,
  type BufferGeometry,
  type IUniform,
} from 'three';
import { DEFAULT_DESIGN, DEFAULT_PLACEMENT, LENGTH, MIN_BELOW_HORIZON, WIDTH, type Design, type Placement } from '../design';
import { MeshBuilder } from './geometry';
import { clipOutline, offsetOutline, pointsAlong, poolOutline, type Outline } from './outline';
import * as shaders from './shaders';
import { borderTiles, copingStone, floorTiles, mortar, plainTiles } from './tiles';

/** Metros. La foto se supone hecha de pie con un móvil normal. */
const EYE_HEIGHT = 1.6;
const HALF_VIEW = 0.69; // tangente de medio ángulo de visión en el lado largo de la foto
const DEPTH = 1.5;
const COPING = 0.35;
const COPING_TOP = 0.03;
const WATER_LEVEL = -0.13;
/** Murito de la semienterrada: alto normal y tope en la escena, para que nunca llegue a la altura de los ojos */
const WALL = 0.55;
const MAX_WALL = 0.75;
const BORDER_HEIGHT = 0.32;
const PLAIN_SIZE = 2;

const LIGHT_COLORS: Record<Design['light'], [number, number, number]> = {
  none: [0, 0, 0],
  white: [1, 0.93, 0.78],
  blue: [0.06, 0.32, 1],
  green: [0.05, 0.95, 0.35],
  purple: [0.55, 0.1, 1],
  red: [1, 0.06, 0.08],
};

type Uniforms = Record<string, IUniform>;
export type Photo = HTMLImageElement | HTMLCanvasElement;

export class PoolScene {
  private renderer: WebGLRenderer;
  private scene = new Scene();
  private camera = new PerspectiveCamera(50, 1, 0.1, 400);
  private pool = new Group();
  /** Todo menos el suelo y su sombra: en la semienterrada sube entero */
  private body = new Group();
  private below = new Group();
  private plinth = new Group();
  private design: Design = DEFAULT_DESIGN;
  private placement: Placement = DEFAULT_PLACEMENT;
  private outline: Outline = [];
  /** Recuadro que ocupa en la foto, de 0 a 1 y desde arriba a la izquierda */
  private bounds = { left: 0, right: 0, top: 0, bottom: 0 };
  private aspect = 1.5;
  private frame = 0;
  private lastFrame = 0;
  private nightTarget = 0;
  private disposables: { dispose(): void }[] = [];
  private photoTexture = new Texture();
  private stoneTexture: CanvasTexture;
  private wallTexture: CanvasTexture | null = null;

  // Un solo objeto por valor: al cambiarlo, cambia en todos los materiales
  private shared = {
    uTime: { value: 2 },
    uNight: { value: 0 },
    uAmbient: { value: new Color(1, 1, 1) },
    uLamp: { value: new Vector3() },
    uPhoto: { value: this.photoTexture as Texture },
    uGlow: { value: new Vector2(0.5, 0.3) },
    uGlowSize: { value: new Vector2(0.3, 0.2) },
    uViewProjection: { value: new Matrix4() },
    uTurn: { value: new Matrix3() },
  };

  /** Lanza un error si el dispositivo no puede dibujar en 3D. */
  constructor(
    canvas: HTMLCanvasElement,
    private logo: HTMLImageElement | null,
    private still: boolean,
  ) {
    this.renderer = new WebGLRenderer({ canvas, antialias: true });
    this.stoneTexture = this.texture(copingStone(), true, false);

    const backdrop = new Mesh(new PlaneGeometry(2, 2), this.material(shaders.photo, {}, { depthTest: false, depthWrite: false }));
    backdrop.frustumCulled = false;
    backdrop.renderOrder = -10;
    this.scene.add(backdrop, this.pool);
    // El móvil puede retirar el 3D mientras se usa la cámara; al volver hay que redibujar
    canvas.addEventListener('webglcontextrestored', () => this.invalidate());
    this.build();
  }

  setPhoto(photo: Photo, aspect: number) {
    this.photoTexture.dispose();
    this.photoTexture = new Texture(photo);
    this.photoTexture.colorSpace = SRGBColorSpace;
    this.photoTexture.needsUpdate = true;
    this.shared.uPhoto.value = this.photoTexture;
    this.aspect = aspect;
    this.matchLight(photo);
    this.place();
  }

  setDesign(design: Design) {
    this.design = design;
    this.build();
  }

  setPlacement(placement: Placement) {
    this.placement = placement;
    this.place();
  }

  /** Escala con la que una piscina rectangular ocupa bien la foto: el punto de partida de una foto nueva. */
  fittedScale(placement: Placement) {
    const { design, placement: current } = this;
    const share = this.aspect < 1 ? 0.8 : 0.72;
    this.setDesign({ ...design, shape: 'rectangular', level: 'buried' });
    let [low, high] = [0.1, 4];
    for (let i = 0; i < 14; i++) {
      const scale = (low + high) / 2;
      this.placement = { ...placement, scale };
      this.place();
      // uGlowSize guarda el ancho y el alto que ocupa en la foto (con su propio margen)
      const { x, y } = this.shared.uGlowSize.value;
      if (x / 0.75 > share || y / 0.95 > 0.36) high = scale;
      else low = scale;
    }
    this.placement = current;
    this.setDesign(design);
    return low;
  }

  /** Si ese punto de la foto (de 0 a 1) cae en la piscina, con un margen para dedos poco finos. */
  hits(x: number, y: number, margin = 0.03) {
    const { left, right, top, bottom } = this.bounds;
    return x > left - margin && x < right + margin && y > top - margin && y < bottom + margin;
  }

  setNight(night: boolean) {
    this.nightTarget = night ? 1 : 0;
    if (this.still) this.shared.uNight.value = this.nightTarget;
    this.invalidate();
  }

  /** Tamaño en píxeles reales del lienzo. */
  resize(width: number, height: number) {
    const { width: before, height: tall } = this.renderer.domElement;
    if (width === before && height === tall) return;
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(width, height, false);
    // Cambiar el tamaño borra el lienzo: sin esperar al siguiente fotograma, o parpadea
    this.render();
  }

  start() {
    if (this.still || this.frame) return this.invalidate();
    const tick = (now: number) => {
      this.frame = requestAnimationFrame(tick);
      if (now - this.lastFrame < 30) return; // 30 imágenes por segundo bastan y gastan menos batería
      const step = Math.min((now - this.lastFrame) / 1000, 0.1);
      this.lastFrame = now;
      this.shared.uTime.value += step;
      const night = this.shared.uNight;
      night.value += (this.nightTarget - night.value) * Math.min(1, step * 5);
      this.render();
    };
    this.frame = requestAnimationFrame(tick);
  }

  stop() {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
  }

  /** Dibuja a la resolución pedida y devuelve el lienzo; hay que copiarlo en el momento. */
  snapshot(width: number, height: number, draw: (canvas: HTMLCanvasElement) => void) {
    const size = this.renderer.getSize(new Vector2());
    this.shared.uNight.value = this.nightTarget;
    this.renderer.setSize(width, height, false);
    this.render();
    draw(this.renderer.domElement);
    this.renderer.setSize(size.x, size.y, false);
    this.render();
  }

  dispose() {
    this.stop();
    this.clear();
    this.stoneTexture.dispose();
    this.wallTexture?.dispose();
    this.photoTexture.dispose();
    this.renderer.dispose();
  }

  private invalidate() {
    if (!this.frame) this.render();
  }

  private render() {
    this.renderer.render(this.scene, this.camera);
  }

  private material(source: { vertex: string; fragment: string }, own: Uniforms, options = {}) {
    return new ShaderMaterial({
      vertexShader: source.vertex,
      fragmentShader: source.fragment,
      uniforms: { ...this.shared, ...own },
      ...options,
    });
  }

  private texture(canvas: HTMLCanvasElement, repeat: boolean, disposable = true) {
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
    if (repeat) texture.wrapS = texture.wrapT = RepeatWrapping;
    if (disposable) this.disposables.push(texture);
    return texture;
  }

  private add(parent: Group, geometry: BufferGeometry, material: ShaderMaterial | MeshBasicMaterial, order = 0) {
    const mesh = new Mesh(geometry, material);
    mesh.renderOrder = order;
    parent.add(mesh);
    this.disposables.push(geometry, material);
  }

  private clear() {
    this.pool.clear();
    this.body.clear();
    this.below.clear();
    this.plinth.clear();
    this.disposables.forEach((d) => d.dispose());
    this.disposables = [];
  }

  /** Ajusta la luz de la piscina a la de la foto: en un jardín en sombra no puede brillar. */
  private matchLight(photo: Photo) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 8;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(photo, 0, 0, 8, 8);
    const { data } = ctx.getImageData(0, 0, 8, 8);
    const sum = [0, 0, 0];
    data.forEach((v, i) => i % 4 < 3 && (sum[i % 4] += v / 255 / 64));
    const lum = (sum[0] + sum[1] + sum[2]) / 3;
    const level = Math.min(1.12, Math.max(0.6, 0.62 + lum * 0.85));
    const tint = (v: number) => level * (1 + (v / Math.max(lum, 0.05) - 1) * 0.25);
    this.shared.uAmbient.value.setRGB(tint(sum[0]), tint(sum[1]), tint(sum[2]));
  }

  private build() {
    this.clear();
    const { design, pool, body, below, plinth } = this;
    const raised = design.level === 'raised';
    const [length, width, w] = [LENGTH, WIDTH, WATER_LEVEL];
    const outline = poolOutline(design.shape, length, width);
    this.outline = outline;
    this.shared.uLamp.value.set(...LIGHT_COLORS[design.light]);

    const xs = outline.map((p) => p[0]);
    const zs = outline.map((p) => p[1]);
    const [left, right] = [Math.min(...xs), Math.max(...xs)];
    const [back, front] = [Math.min(...zs), Math.max(...zs)];

    // --- Suelo invisible con el hueco de la piscina: tapa todo lo que queda bajo tierra
    const far = 150;
    const ground: Outline = [[-far, -far], [far, -far], [far, far], [-far, far]];
    this.add(
      pool,
      new MeshBuilder().flat(ground, -0.004, () => [0, 0], outline).build(),
      new MeshBasicMaterial({ colorWrite: false, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }),
      -5,
    );

    // --- Gresite
    const lamps = pointsAlong(outline, shaders.LAMPS, 0.02).map(([x, z]) => new Vector3(x, -0.62, z));
    const tiled = (map: Texture) =>
      this.material(shaders.tiled, {
        uMap: { value: map },
        uRepeat: { value: new Vector2(1, 1) },
        uWater: { value: w },
        uLamps: { value: lamps },
      });
    const plain = tiled(this.texture(plainTiles(design.tile), true));
    const flatUv = (x: number, z: number): [number, number] => [x / PLAIN_SIZE, z / PLAIN_SIZE];
    const wallUv = (along: number, y: number): [number, number] => [along / PLAIN_SIZE, y / PLAIN_SIZE];

    // La cenefa va solo arriba, pegada al borde: parte fuera y parte dentro del agua
    const vessel = new MeshBuilder().wall(outline, design.border ? -BORDER_HEIGHT : w, -DEPTH, 1, wallUv);
    if (design.border) {
      const border = tiled(this.texture(borderTiles(design.tile), true));
      const uv = (along: number, y: number): [number, number] => [along / (BORDER_HEIGHT * 1.5), y / BORDER_HEIGHT + 1];
      this.add(body, new MeshBuilder().wall(outline, 0, w, 1, uv).build(), border);
      this.add(below, new MeshBuilder().wall(outline, w, -BORDER_HEIGHT, 1, uv).build(), border);
    } else {
      this.add(body, new MeshBuilder().wall(outline, 0, w, 1, wallUv).build(), plain);
    }

    // --- Playa, escalera y banco: trozos del contorno con el suelo más alto
    const block = (part: Outline, top: number) => vessel.flat(part, top, flatUv).wall(part, top, -DEPTH, -1, wallUv);
    const round = design.shape === 'oval' || design.shape === 'kidney';
    let from = left + (round ? 0.35 : 0);
    if (design.beach) {
      from = left + length * (round ? 0.3 : 0.24);
      block(clipOutline(outline, from, -1), w - 0.16);
    }
    if (design.steps) {
      const tops = design.beach ? [w - 0.5, w - 0.85] : [w - 0.25, w - 0.55, w - 0.85];
      tops.forEach((top, i) => block(clipOutline(outline, from + (i + 1) * 0.36, -1), top));
    }
    if (design.bench) block(clipOutline(outline, right - (round ? 0.95 : 0.5), 1), w - 0.42);
    this.add(below, vessel.build(), plain);

    // --- Fondo con el dibujo, centrado en la parte honda
    const ell = design.shape === 'ell';
    const motifBox = ell ? Math.min(width * 0.62, 2.6) : Math.min(width * 0.8, 3.4);
    const shallow = left + (design.beach ? length * 0.24 : 0) + (design.steps ? 1.1 : 0);
    const deep = right - (design.bench ? 0.5 : 0);
    const center = {
      x: Math.min((shallow + deep) / 2, deep - motifBox / 2 - 0.2),
      z: ell ? back + (width / 2) * 1.35 * 1.15 * 0.5 : design.shape === 'kidney' ? -width * 0.1 : 0,
      size: motifBox,
    };
    const box = { width: right - left, depth: front - back };
    const mid = { x: (left + right) / 2, z: (back + front) / 2 };
    const floor = floorTiles(design, box, { ...center, x: center.x - mid.x, z: center.z - mid.z }, this.logo);
    this.add(
      below,
      new MeshBuilder().flat(outline, -DEPTH, (x, z) => [(x - left) / box.width, 1 - (z - back) / box.depth]).build(),
      tiled(this.texture(floor, false)),
    );
    body.add(below);
    pool.add(body, plinth);

    // --- Agua
    this.add(
      body,
      new MeshBuilder().flat(outline, w, () => [0, 0]).build(),
      this.material(shaders.water, {}, { transparent: true, depthWrite: false }),
      5,
    );

    // --- Coronación y sombra en el suelo
    const stone = (shadow: number, map: Texture = this.stoneTexture) =>
      this.material(
        shaders.stone,
        { uMap: { value: map }, uShadow: { value: shadow } },
        shadow ? { transparent: true, depthWrite: false } : {},
      );
    const outer = offsetOutline(outline, COPING);
    const slab = (along: number, across: number): [number, number] => [along / 0.5, across * 0.7];
    // En la semienterrada, la corona se ve algo más gruesa y sobresale un poco del murito
    const lip = raised ? -0.05 : -0.004;
    this.add(
      body,
      new MeshBuilder()
        .ring(outline, outer, COPING_TOP, slab)
        .wall(outline, COPING_TOP, -0.004, 1, slab)
        .wall(outer, COPING_TOP, lip, -1, slab)
        .build(),
      stone(0),
    );
    if (raised) {
      this.wallTexture ??= this.texture(mortar(), true, false); // solo si alguien la elige
      const face = offsetOutline(outline, COPING - 0.05);
      this.add(plinth, new MeshBuilder().wall(face, WALL, -0.004, -1, (along, y) => [along / 2.2, y / 2.2]).build(), stone(0, this.wallTexture));
    }
    this.add(
      pool,
      new MeshBuilder().ring(outer, offsetOutline(outer, raised ? 0.5 : 0.28), 0.002, (_, across) => [0, across]).build(),
      stone(0.42),
      2,
    );
    this.place();
  }

  /** Coloca la cámara y la piscina según la foto. */
  private place() {
    const { camera, placement: p, aspect, pool } = this;
    const half = aspect >= 1 ? HALF_VIEW / aspect : HALF_VIEW;
    camera.fov = (Math.atan(half) * 360) / Math.PI;
    camera.aspect = aspect;
    camera.position.set(0, EYE_HEIGHT, 0);
    const pitch = Math.atan((1 - 2 * p.horizon) * half);
    camera.rotation.set(-pitch, 0, 0);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();

    const y = Math.max(p.y, p.horizon + MIN_BELOW_HORIZON);
    const ray = new Vector3(p.x * 2 - 1, 1 - y * 2, 0.5).unproject(camera).sub(camera.position);
    const spot = ray.multiplyScalar(EYE_HEIGHT / -ray.y).add(camera.position);
    pool.position.copy(spot);
    pool.rotation.y = (p.rotation * Math.PI) / 180;
    pool.scale.setScalar(p.scale);

    const lift = this.design.level === 'raised' ? Math.min(WALL, MAX_WALL / p.scale) : 0;
    this.body.position.y = lift;
    this.plinth.scale.y = lift / WALL || 1;

    // Refracción: visto de lado, el fondo parece mucho menos hondo. Sin esto apenas se vería.
    const distance = Math.hypot(spot.x, spot.z);
    const elevation = Math.atan((EYE_HEIGHT - lift * p.scale) / Math.max(distance, 0.5));
    const refracted = Math.acos(Math.cos(elevation) / 1.33);
    // Se exagera un poco a propósito, para que el dibujo del fondo se distinga.
    const squash = Math.max(0.1, (Math.tan(elevation) / Math.tan(refracted)) * 0.5);
    this.below.scale.y = squash;
    this.below.position.y = WATER_LEVEL * (1 - squash);
    pool.updateMatrixWorld(true);

    this.shared.uViewProjection.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    this.shared.uTurn.value.setFromMatrix4(new Matrix4().makeRotationY(pool.rotation.y));
    const levels = lift ? [0, lift] : [0];
    const corners = levels.flatMap((h) => this.outline.map(([x, z]) => pool.localToWorld(new Vector3(x, h, z)).project(camera)));
    const range = (axis: 'x' | 'y') => {
      const values = corners.map((c) => Math.min(2, Math.max(-2, c[axis] * 0.5 + 0.5)));
      return [Math.min(...values), Math.max(...values)];
    };
    const [x0, x1] = range('x');
    const [y0, y1] = range('y');
    this.bounds = { left: x0, right: x1, top: 1 - y1, bottom: 1 - y0 };
    this.shared.uGlow.value.set((x0 + x1) / 2, (y0 + y1) / 2);
    this.shared.uGlowSize.value.set((x1 - x0) * 0.75, (y1 - y0) * 0.95);
    this.invalidate();
  }
}
