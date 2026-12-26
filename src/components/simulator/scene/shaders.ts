/** Ondas del agua, compartidas por la superficie y por lo que se ve debajo. */
const WAVES = /* glsl */ `
  uniform float uTime;
  vec2 waveSlope(vec2 p) {
    vec2 s = vec2(0.0);
    s += vec2(0.8, 0.6) * cos(dot(p, vec2(0.8, 0.6)) * 3.1 + uTime * 1.1) * 0.5;
    s += vec2(-0.5, 0.86) * cos(dot(p, vec2(-0.5, 0.86)) * 4.7 - uTime * 1.4) * 0.45;
    s += vec2(0.95, -0.3) * cos(dot(p, vec2(0.95, -0.3)) * 8.3 + uTime * 1.9) * 0.35;
    s += vec2(0.2, 0.98) * cos(dot(p, vec2(0.2, 0.98)) * 13.0 + uTime * 2.3 + s.x * 2.0) * 0.3;
    s += vec2(-0.7, -0.7) * cos(dot(p, vec2(-0.7, -0.7)) * 21.0 + uTime * 2.9 + s.y * 2.0) * 0.22;
    return s;
  }
`;

const VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vPool;
  varying vec3 vNormalPool;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vPool = position;
    vNormalPool = normalize(mat3(modelMatrix) * normal);
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

/** Foto de fondo. De noche se oscurece aquí, y los focos tiñen un poco el suelo de alrededor. */
export const photo = {
  vertex: /* glsl */ `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }
  `,
  fragment: /* glsl */ `
    uniform sampler2D uPhoto;
    uniform float uNight;
    uniform vec3 uLamp;
    uniform vec2 uGlow;
    uniform vec2 uGlowSize;
    varying vec2 vUv;
    void main() {
      vec3 c = texture2D(uPhoto, vUv).rgb;
      float lum = dot(c, vec3(0.21, 0.72, 0.07));
      vec3 dark = mix(vec3(lum), c, 0.55) * vec3(0.055, 0.085, 0.16) / (1.0 + lum * 2.2);
      vec2 g = (vUv - uGlow) / uGlowSize;
      dark += c * uLamp * exp(-dot(g, g)) * 0.32;
      gl_FragColor = vec4(mix(c, dark, uNight), 1.0);
      #include <colorspace_fragment>
    }
  `,
};

export const LAMPS = 6;

/** Todo lo que lleva gresite: paredes, fondo, playa, escalera y banco. */
export const tiled = {
  vertex: VERTEX,
  fragment: /* glsl */ `
    ${WAVES}
    uniform sampler2D uMap;
    uniform vec2 uRepeat;
    uniform float uWater;
    uniform float uNight;
    uniform vec3 uAmbient;
    uniform vec3 uLamp;
    uniform vec3 uLamps[${LAMPS}];
    varying vec2 vUv;
    varying vec3 vPool;
    varying vec3 vNormalPool;

    float caustic(vec2 p) {
      p = mod(p * 2.6, 6.2831853) - 250.0;
      vec2 i = p;
      float c = 1.0;
      for (int n = 0; n < 4; n++) {
        float t = uTime * 0.55 * (1.0 - 3.5 / float(n + 1));
        i = p + vec2(cos(t - i.x) + sin(t + i.y), sin(t - i.y) + cos(t + i.x));
        c += 1.0 / length(vec2(p.x / (sin(i.x + t) / 0.005), p.y / (cos(i.y + t) / 0.005)));
      }
      c = 1.17 - pow(c / 4.0, 1.4);
      return clamp(pow(abs(c), 8.0), 0.0, 1.6);
    }

    void main() {
      float depth = max(0.0, uWater - vPool.y);
      float wet = step(0.001, depth);
      vec2 uv = vUv * uRepeat + waveSlope(vPool.xz) * 0.008 * min(depth, 1.0) * uRepeat;
      vec3 albedo = texture2D(uMap, uv).rgb;

      float facing = dot(vNormalPool, normalize(vec3(-0.35, 1.0, 0.45)));
      vec3 light = uAmbient * (0.62 + 0.42 * max(facing, 0.0));
      light += wet * uAmbient * caustic(vPool.xz + vPool.y * vec2(0.4, 0.3)) * 0.42 * (0.35 + 0.65 * vNormalPool.y);
      // El agua se come los rojos: cuanto más hondo, más azul
      vec3 day = albedo * light * exp(-depth * vec3(0.95, 0.17, 0.10)) + wet * (1.0 - exp(-depth * 0.5)) * vec3(0.0, 0.10, 0.17) * uAmbient;

      vec3 night = albedo * vec3(0.012, 0.022, 0.045);
      for (int i = 0; i < ${LAMPS}; i++) {
        float d = distance(vPool, uLamps[i]);
        float shine = 0.42 / (0.22 + d * d) + 0.09;
        // Las caras verticales y lo más hondo quedan en penumbra: así se distinguen playa y escalones
        shine *= (0.45 + 0.55 * vNormalPool.y) * (1.15 - 0.4 * min(depth, 1.5));
        night += (albedo * 0.85 + 0.15) * uLamp * shine;
        night += (uLamp + 0.55) * smoothstep(0.17, 0.09, d) * 2.0 * step(0.001, dot(uLamp, vec3(1.0)));
      }
      gl_FragColor = vec4(mix(day, night, uNight), 1.0);
      #include <colorspace_fragment>
    }
  `,
};

/** Superficie: refleja la propia foto, más cuanto más rasante se mira. */
export const water = {
  vertex: VERTEX,
  fragment: /* glsl */ `
    ${WAVES}
    uniform sampler2D uPhoto;
    uniform float uNight;
    uniform vec3 uAmbient;
    uniform mat4 uViewProjection;
    uniform mat3 uTurn;
    varying vec3 vPool;
    varying vec3 vWorld;
    void main() {
      vec3 view = normalize(vWorld - cameraPosition);
      vec2 slope = waveSlope(vPool.xz);
      vec3 n = normalize(uTurn * vec3(-slope.x * 0.035, 1.0, -slope.y * 0.035));
      vec3 r = reflect(view, n);
      r.y = abs(r.y);
      vec4 clip = uViewProjection * vec4(r, 0.0);
      vec2 uv = clamp(clip.xy / max(clip.w, 0.001) * 0.5 + 0.5, 0.01, 0.99);
      vec3 sky = texture2D(uPhoto, uv, 2.5).rgb;
      float fresnel = 0.03 + 0.97 * pow(1.0 - max(dot(-view, n), 0.0), 5.0);
      float glint = pow(max(dot(r, normalize(vec3(-0.45, 0.42, -0.75))), 0.0), 240.0);
      float alpha = clamp(fresnel * 0.85, 0.0, 0.7);
      vec3 day = sky + glint * uAmbient;
      vec3 night = sky * vec3(0.05, 0.08, 0.15);
      alpha = max(alpha * mix(1.0, 0.55, uNight), glint * 0.6 * (1.0 - uNight));
      gl_FragColor = vec4(mix(day, night, uNight), alpha);
      #include <colorspace_fragment>
    }
  `,
};

/** Piedra de la coronación, canaleta y sombra de contacto con el suelo. */
export const stone = {
  vertex: VERTEX,
  fragment: /* glsl */ `
    uniform sampler2D uMap;
    uniform float uNight;
    uniform float uShadow;
    uniform vec3 uAmbient;
    uniform vec3 uLamp;
    varying vec2 vUv;
    varying vec3 vNormalPool;
    void main() {
      if (uShadow > 0.0) {
        gl_FragColor = vec4(0.0, 0.0, 0.0, uShadow * (1.0 - vUv.y) * (1.0 - vUv.y));
        return;
      }
      vec3 albedo = texture2D(uMap, vUv).rgb;
      float facing = max(dot(vNormalPool, normalize(vec3(-0.35, 1.0, 0.45))), 0.0);
      vec3 day = albedo * uAmbient * (0.42 + 0.62 * facing);
      vec3 night = albedo * (vec3(0.035, 0.05, 0.09) + uLamp * 0.16 * (0.25 + 0.75 * max(vNormalPool.y, 0.0)));
      gl_FragColor = vec4(mix(day, night, uNight), 1.0);
      #include <colorspace_fragment>
    }
  `,
};
