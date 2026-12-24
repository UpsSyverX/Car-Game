import type { Texture, WebGLRenderer } from 'three';
import { PARTICLE_HOOK } from '../fx/particles';
import { SKY_HOOK } from '../world/sky';
import { bakeTexture } from './bake';
import { BIOME } from './tech';
import { GROUND_NOISE } from './grounds';
import type { SurfaceModule } from './materials';

/**
 * 1. Procedural noise. One tiling RGBA texture holds four kinds of layered noise; the surfaces mix it at
 * several scales into sand, dunes, cliff strata, rust and dirt.
 *   r: broad fbm   g: fine grain   b: ridged   a: second fbm, uncorrelated with r
 */
export const uNoise = { value: null as Texture | null };

const STRATA_GLSL = /* glsl */ `
  vec3 strataAt(float y) {
    float broad = texture2D(uNoise, vec2(0.13, y * 0.0105)).r, thin = texture2D(uNoise, vec2(0.71, y * 0.045)).a, line = texture2D(uNoise, vec2(0.37, y * 0.13)).r;
    #if BIOME == 1
      const vec3 A = vec3(0.17, 0.18, 0.205), B = vec3(0.29, 0.30, 0.32), C = vec3(0.40, 0.40, 0.41), D = vec3(0.095, 0.105, 0.125);
    #elif BIOME == 2
      const vec3 A = vec3(0.14, 0.13, 0.09), B = vec3(0.25, 0.23, 0.155), C = vec3(0.33, 0.31, 0.22), D = vec3(0.07, 0.075, 0.05);
    #else
      const vec3 A = vec3(0.33, 0.092, 0.048), B = vec3(0.60, 0.225, 0.095), C = vec3(0.72, 0.42, 0.235), D = vec3(0.205, 0.070, 0.055);
    #endif
    vec3 c = mix(A, B, smoothstep(0.38, 0.62, broad));
    c = mix(c, C, smoothstep(0.58, 0.68, thin) * 0.8);
    c = mix(c, D, smoothstep(0.42, 0.33, thin) * 0.75);
    return c * (0.72 + 0.56 * line);
  }`;
/** The same layers as a lookup table over 256 m of height, for phones. */
const uStrata = { value: null as Texture | null };

export function bakeNoise(renderer: WebGLRenderer) {
  uNoise.value = bakeTexture(renderer, 1024, /* glsl */ `
    vec4 bake(vec2 uv) {
      return vec4(0.5 + 0.8 * fbm(uv, 4.0, 7, 1.0), 0.5 + 0.8 * fbm(uv, 48.0, 4, 2.0), ridged(uv, 6.0, 6, 3.0), 0.5 + 0.8 * fbm(uv, 7.0, 6, 4.0));
    }`);
}
/** Depends on the map's rock. */
export function bakeStrata(renderer: WebGLRenderer) {
  uStrata.value?.dispose();
  uStrata.value = bakeTexture(renderer, 2048, `#define BIOME ${BIOME}\nuniform sampler2D uNoise; ${STRATA_GLSL}\nvec4 bake(vec2 uv) { return vec4(strataAt(uv.x * 256.0 - 20.0), 1.0); }`, 4, { uNoise });
}

export const noiseModule: SurfaceModule = {
  uniforms: { uNoise, uStrata },
  pars: /* glsl */ `
    uniform sampler2D uNoise, uRockMap;
    #ifdef LITE
      vec3 gDx, gDy; // screen derivatives of sPos, taken once outside any branch
      // Drop the weak projections and skip their lookups: most pixels then read one texel instead of three.
      vec3 triSharp(vec3 w) { w = max(w / (w.x + w.y + w.z) - 0.2, 0.0); return w / (w.x + w.y + w.z); }
      vec4 triplanar(sampler2D t, vec3 p, vec3 w, float k) {
        vec3 dx = gDx * k, dy = gDy * k; vec4 c = vec4(0.0);
        if (w.x > 0.0) c += textureGrad(t, p.zy, dx.zy, dy.zy) * w.x;
        if (w.y > 0.0) c += textureGrad(t, p.xz, dx.xz, dy.xz) * w.y;
        if (w.z > 0.0) c += textureGrad(t, p.xy, dx.xy, dy.xy) * w.z;
        return c;
      }
    #else
      vec3 triSharp(vec3 w) { return w / (w.x + w.y + w.z); }
      vec4 triplanar(sampler2D t, vec3 p, vec3 w, float k) { return texture2D(t, p.zy) * w.x + texture2D(t, p.xz) * w.y + texture2D(t, p.xy) * w.z; }
    #endif
    vec3 triWeights(vec3 n) { return triSharp(pow(abs(n), vec3(5.0))); }
    /** Sedimentary layers by height, slightly folded. */
    #ifdef LITE
      uniform sampler2D uStrata;
      vec3 strata(vec3 p, float warp) { return texture2D(uStrata, vec2((p.y + warp * 3.2 + 0.012 * p.x + 20.0) / 256.0, 0.5)).rgb; }
    #else
      ${STRATA_GLSL}
      vec3 strata(vec3 p, float warp) { return strataAt(p.y + warp * 3.2 + 0.012 * p.x); }
    #endif`,
  slots: {
    albedo: {
      ground: /* glsl */ `
        if (uTNoise > 0.5) {
          ${GROUND_NOISE}
          #if BIOME == 0
          vec2 q = vWPos.xz;
          vec4 a = texture2D(uNoise, q * 0.0043), b = texture2D(uNoise, q * 0.037 + 0.3), c = texture2D(uNoise, q * 0.31);
          float lat = abs(vTrack.x), road = smoothstep(10.5, 6.5, lat + (b.r - 0.5) * 7.0);
          base = mix(vec3(0.47, 0.205, 0.095), vec3(0.73, 0.40, 0.21), smoothstep(0.3, 0.7, a.r * 0.6 + b.r * 0.4));
          // Wind-blown dunes: pale crests, dark lee sides, only on untouched sand.
          float dune = sin((q.x * 0.8 + q.y * 0.45) * 0.9 + (b.a - 0.5) * 13.0 + a.a * 20.0);
          base *= 1.0 + 0.13 * dune * (1.0 - road) * smoothstep(120.0, 20.0, viewDist);
          // Packed, lighter road with dirt patches.
          base = mix(base, mix(vec3(0.53, 0.285, 0.155), vec3(0.70, 0.43, 0.255), b.a), road * 0.8);
          base *= 0.80 + 0.40 * c.g;
          base = mix(base, base * vec3(0.62, 0.52, 0.48), smoothstep(0.60, 0.74, b.b) * 0.55);
          // Tyre tracks along the racing line.
          #ifdef LITE
            float w = vTrack.y + (a.a - 0.5) * 9.0, ruts = smoothstep(0.30, 0.16, abs(abs(w + 0.6) - 0.95)) * smoothstep(0.34, 0.55, b.a);
          #else
          float w = vTrack.y + (texture2D(uNoise, q * 0.011).r - 0.5) * 7.0, ruts = 0.0;
          for (int i = 0; i < 3; i++) {
            float o = float(i) * 2.3 - 2.6, d = abs(abs(w - o + float(i) * (a.a - 0.5) * 6.0) - 0.95);
            ruts = max(ruts, smoothstep(0.30, 0.16, d) * smoothstep(0.30, 0.52, texture2D(uNoise, q * 0.05 + float(i) * 0.37).a));
          }
          #endif
          base *= 1.0 - ruts * 0.38 * (0.75 + 0.5 * c.r);
          rutMask = ruts;
          // Damp margin around the water.
          wetness = smoothstep(0.42, 0.06, vWPos.y + (b.r - 0.5) * 0.3);
          base = mix(base, base * vec3(0.40, 0.34, 0.32), wetness);
          #endif
          // Grain underfoot, only where the eye can resolve it.
          float close = smoothstep(26.0, 5.0, viewDist);
          base *= 1.0 + close * (texture2D(uNoise, vWPos.xz * 1.35).g - 0.5) * 0.75;
        }`,
      rock: /* glsl */ `
        if (uTNoise > 0.5) {
          #ifdef LITE
            // Mapped along the face: five plain lookups in all.
            vec3 w = vec3(0.0, abs(sNor.y), 0.0);
            vec4 a = texture2D(uNoise, vFace * 0.016), b = vec4(a.a, texture2D(uRockMap, vFace * 0.085).a, a.b, a.r);
            broad = a.a;
            float streak = texture2D(uNoise, vFace * vec2(0.055, 0.0045)).b;
          #else
            vec3 w = triWeights(sNor);
            vec4 a = triplanar(uNoise, sPos * 0.016, w, 0.016), b = triplanar(uNoise, sPos * 0.13, w, 0.13);
            float streak = texture2D(uNoise, vec2((sPos.x + sPos.z) * 0.047, sPos.y * 0.0045)).b;
          #endif
          base = strata(sPos, a.r - 0.5 + (b.r - 0.5) * 0.18);
          // Thin layers shimmer in the distance; let them melt into the average there.
          #if BIOME == 1
            base = mix(base, vec3(0.24, 0.25, 0.28), smoothstep(200.0, 520.0, viewDist) * 0.85);
          #endif
          base *= 0.72 + 0.56 * b.g;
          // Desert varnish: dark streaks running down the faces.
          base = mix(base, base * vec3(0.42, 0.36, 0.38), smoothstep(0.58, 0.78, streak) * (1.0 - w.y) * 0.75);
          // Sand settles on ledges and tops.
          #if BIOME == 1
            float top = smoothstep(0.28, 0.50, sNor.y + (b.a - 0.5) * 0.45);
            base = mix(base, vec3(0.80, 0.86, 0.95) * (0.88 + 0.24 * b.g), top);
          #elif BIOME == 2
            float top = smoothstep(0.10, 0.60, sNor.y + (b.a - 0.5) * 0.9 + (a.a - 0.5) * 0.8);
            base = mix(base, vec3(0.085, 0.155, 0.030) * (0.6 + 0.8 * b.g), top * 0.92);
          #else
            float top = smoothstep(0.55, 0.85, sNor.y + (b.a - 0.5) * 0.5);
            base = mix(base, vec3(0.60, 0.31, 0.155) * (0.75 + 0.5 * b.g), top * 0.8);
          #endif
          sandTop = top;
        }`,
      car: /* glsl */ `
        if (uTNoise > 0.5) {
          vec3 w = triWeights(sNor);
          vec4 a = triplanar(uNoise, sPos * 0.23 + 0.17, w, 0.23), b = triplanar(uNoise, sPos * 1.15, w, 1.15);
          float eat = a.r * 0.62 + b.a * 0.38 + (0.35 - sPos.y * 0.10) * 0.35, need = 1.02 - rust * 0.60;
          rustMask = rust > 0.01 ? smoothstep(need - 0.015, need + 0.03, eat) : 0.0;
          // A chipped rim of bare primer around each rust patch.
          float rim = rust > 0.01 ? smoothstep(need - 0.05, need - 0.02, eat) * (1.0 - rustMask) : 0.0;
          vec3 oxide = mix(vec3(0.115, 0.036, 0.018), vec3(0.43, 0.145, 0.04), smoothstep(0.3, 0.7, b.r * 0.6 + b.g * 0.4));
          base *= 0.82 + 0.36 * b.g;
          base = mix(base, vec3(0.42, 0.36, 0.30), rim * 0.55);
          base = mix(base, oxide, rustMask);
          // Road dust, heavier low down and on top surfaces.
          dirt = clamp(smoothstep(1.35, 0.15, sPos.y) * 0.62 + sNor.y * 0.24, 0.0, 1.0) * smoothstep(0.32, 0.68, b.a * 0.55 + a.a * 0.45) * (glow > 0.0 ? 0.25 : 1.0) * (rough > 0.9 ? 0.55 : 1.0);
          base = mix(base, mix(uDust[0], uDust[1], 0.3), dirt * 0.72);
        }`,
      leaf: /* glsl */ `
        if (uTNoise > 0.5) {
          // Mapped on the two sides a crown shows, whichever the surface faces more: no stretched streaks.
          vec3 an = abs(sNor);
          vec2 lq = an.y > max(an.x, an.z) ? vWPos.xz : an.x > an.z ? vWPos.zy : vWPos.xy;
          vec4 n = texture2D(uNoise, lq * 0.21), f = texture2D(uNoise, lq * 0.62 + 0.4);
          if (vMat.x > 0.0) {
            // Clumps of leaves: dark gaps between lit tufts, and single leaves within them.
            base *= (0.55 + 0.9 * n.r) * mix(0.46, 1.32, smoothstep(0.36, 0.70, f.b)) * (0.62 + 0.76 * f.g);
          } else base *= 0.55 + 0.9 * n.r;
          #if BIOME == 1
            base = mix(base, vec3(0.80, 0.86, 0.94), smoothstep(0.20, 0.42, sNor.y + (f.a - 0.5) * 0.95 + (n.a - 0.5) * 0.4) * step(0.01, vMat.x) * 0.92);
          #endif
        }`,
      flag: /* glsl */ `
        if (uTNoise > 0.5) {
          vec4 a = texture2D(uNoise, vCloth * 0.35), b = texture2D(uNoise, vCloth * vec2(2.2, 1.4));
          base = mix(uFlag * 0.88, uFlag * 0.62 + 0.012, a.r);
          base *= 0.75 + 0.5 * b.g;
          base = mix(base, base * 0.35 + uDust[0] * 0.28, smoothstep(0.55, 0.75, a.a + 0.25 * vCloth.x) * 0.55);
        }`,
    },
  },
};

SKY_HOOK.uniforms.uNoise = uNoise;
SKY_HOOK.pars += 'uniform sampler2D uNoise;';
SKY_HOOK.clouds += /* glsl */ `
  // High, streaky cloud lit from below by the sun.
  if (d.y > 0.01) {
    vec2 q = d.xz / (d.y + 0.16);
    float n = texture2D(uNoise, q * vec2(0.055, 0.12) + uTime * 0.0004).r * 0.65 + texture2D(uNoise, q * vec2(0.19, 0.33)).a * 0.35;
    float k = smoothstep(0.50, 0.74, n) * smoothstep(0.02, 0.22, d.y);
    c = mix(c, mix(uLow * 0.8 + 0.05, uGlow * 1.4 + 0.25, pow(max(s, 0.0), 5.0)), k * uCloud);
  }`;

PARTICLE_HOOK.uniforms.uNoise = uNoise;
PARTICLE_HOOK.pars += 'uniform sampler2D uNoise;';
PARTICLE_HOOK.body += /* glsl */ `
  if (uTNoise > 0.5 && !fire && !spark && !mud && !glitter) {
    // Billowing puffs: noise eats the disc from the edge inwards as it ages.
    float n = texture2D(uNoise, vUv * 0.13 + vSeed * 7.0 + vAge * 0.03).r * 0.65 + texture2D(uNoise, vUv * 0.33 + vSeed * 3.0).a * 0.35;
    float body = smoothstep(1.0, 0.1, d + (0.5 - n) * 1.5) * smoothstep(1.0, 0.65, d);
    alpha = body * (1.0 - vAge) * smoothstep(0.0, 0.08, vAge) * (spray ? 0.55 : smoke ? 0.3 : 0.44);
    if (!spray && !smoke) col = mix(uDust[0], uDust[1], n);
  }`;
