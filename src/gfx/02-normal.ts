import type { Texture, WebGLRenderer } from 'three';
import { bakeTexture } from './bake';
import { GROUND_NORMAL } from './grounds';
import type { SurfaceModule } from './materials';

/**
 * 2. Normal mapping. Height fields are baked once and stored as slopes. There are no UVs, so rocks and cars
 * are mapped triplanar and the slopes bend the interpolated normal directly.
 *   uRockMap:   rg slope, b height, a roughness variation
 *   uGroundMap: rg mud-crack slope, ba sand-ripple slope
 *   uMetalMap:  rg dents + scratches, b scratch mask, a smudges
 */
export const uRockMap = { value: null as Texture | null };
export const uGroundMap = { value: null as Texture | null };
export const uMetalMap = { value: null as Texture | null };

export function bakeNormals(renderer: WebGLRenderer) {
  const slope = (fn: string, strength: number, size: number) => `vec2 ${fn}Slope(vec2 uv) { float e = ${(1 / size).toFixed(8)}, h = ${fn}(uv); return clamp(vec2(h - ${fn}(uv + vec2(e, 0.0)), h - ${fn}(uv + vec2(0.0, e))) * ${strength.toFixed(1)}, -0.94, 0.94); }`;
  uRockMap.value = bakeTexture(renderer, 1024, /* glsl */ `
    float rock(vec2 uv) {
      vec2 w = uv + 0.018 * vec2(fbm(uv, 6.0, 4, 20.0), fbm(uv, 6.0, 4, 25.0));
      float big = smoothstep(0.0, 0.075, cells(w, 5.0, 3.0).x), small = smoothstep(0.0, 0.10, cells(w * 1.0 + 0.31, 15.0, 8.0).x);
      // Bedding planes: thin horizontal ledges.
      float bed = 0.5 + 0.5 * gnoise(vec2(uv.x * 0.25, uv.y), 32.0, 31.0);
      return big * 0.42 + small * 0.13 + bed * 0.09 + 0.30 * ridged(uv, 8.0, 5, 11.0) + 0.16 * fbm(uv, 40.0, 4, 14.0);
    }
    ${slope('rock', 26, 1024)}
    vec4 bake(vec2 uv) { return vec4(rockSlope(uv) * 0.5 + 0.5, rock(uv), 0.5 + 0.8 * fbm(uv, 10.0, 5, 42.0)); }`);
  uGroundMap.value = bakeTexture(renderer, 1024, /* glsl */ `
    float mud(vec2 uv) {
      vec2 w = uv + 0.010 * vec2(fbm(uv, 12.0, 3, 20.0), fbm(uv, 12.0, 3, 25.0));
      vec2 a = cells(w, 9.0, 3.0), b = cells(w, 23.0, 5.0);
      // Plates curl up slightly at their rims.
      return smoothstep(0.0, 0.055, a.x) * (0.55 + 0.25 * smoothstep(0.5, 0.0, a.x)) + 0.16 * smoothstep(0.0, 0.08, b.x) + 0.06 * fbm(uv, 60.0, 3, 9.0);
    }
    float sand(vec2 uv) {
      float r = 0.5 + 0.5 * sin(6.2831853 * (uv.y * 14.0 + 0.55 * fbm(uv, 5.0, 4, 6.0)));
      return 0.30 * r * r * (0.6 + 0.4 * gnoise(uv, 7.0, 2.0)) + 0.16 * fbm(uv, 90.0, 3, 17.0);
    }
    ${slope('mud', 17, 1024)} ${slope('sand', 26, 1024)}
    vec4 bake(vec2 uv) { return vec4(mudSlope(uv), sandSlope(uv)) * 0.5 + 0.5; }`);
  uMetalMap.value = bakeTexture(renderer, 1024, /* glsl */ `
    float scratches(vec2 uv) {
      // Long thin lines at a few angles; integer directions keep them tiling.
      float s = 0.0;
      vec2 dirs[4] = vec2[4](vec2(1, 3), vec2(-2, 5), vec2(3, 1), vec2(5, -2));
      for (int i = 0; i < 4; i++) {
        vec2 d = dirs[i]; float across = dot(uv, vec2(d.y, -d.x)) * 9.0, along = dot(uv, d) * 2.0;
        float id = floor(across), f = abs(fract(across) - 0.2 - 0.6 * h1(vec2(id, float(i)), 512.0, 4.0));
        float cut = smoothstep(0.35, 0.6, gnoise(vec2(along / 8.0, (id + 0.5) / 64.0), 16.0, 60.0 + float(i)) + 0.35);
        s = max(s, smoothstep(0.022, 0.004, f) * cut * h1(vec2(id, float(i) + 9.0), 512.0, 7.0));
      }
      return s;
    }
    float metal(vec2 uv) {
      float dent = -0.55 * smoothstep(0.42, 0.75, gnoise(uv, 7.0, 71.0) + 0.5 * gnoise(uv, 3.0, 75.0) + 0.18);
      return dent + 0.10 * gnoise(uv, 9.0, 80.0) - 0.05 * scratches(uv) + 0.004 * fbm(uv, 120.0, 2, 5.0);
    }
    ${slope('metal', 24, 1024)}
    vec4 bake(vec2 uv) { return vec4(metalSlope(uv) * 0.5 + 0.5, scratches(uv), 0.5 + 0.8 * fbm(uv, 5.0, 6, 33.0)); }`);
}

export const normalModule: SurfaceModule = {
  uniforms: { uRockMap, uGroundMap, uMetalMap },
  pars: /* glsl */ `
    uniform sampler2D uGroundMap, uMetalMap;
    vec3 triW(vec3 n) { return triSharp(pow(abs(n), vec3(4.0))); }
    /** Slopes from three projections, back in the space of p. The fourth value is the map's blue channel. */
    vec4 triSlope(sampler2D t, vec3 p, vec3 w, float k) {
      vec3 a = vec3(0.5), b = a, c = a;
      #ifdef LITE
        vec3 dx = gDx * k, dy = gDy * k;
        if (w.x > 0.0) a = textureGrad(t, p.zy, dx.zy, dy.zy).rgb;
        if (w.y > 0.0) b = textureGrad(t, p.xz, dx.xz, dy.xz).rgb;
        if (w.z > 0.0) c = textureGrad(t, p.xy, dx.xy, dy.xy).rgb;
      #else
        a = texture2D(t, p.zy).rgb; b = texture2D(t, p.xz).rgb; c = texture2D(t, p.xy).rgb;
      #endif
      float blue = a.b * w.x + b.b * w.y + c.b * w.z;
      a = a * 2.0 - 1.0; b = b * 2.0 - 1.0; c = c * 2.0 - 1.0;
      return vec4(vec3(0.0, a.y, a.x) * w.x + vec3(b.x, 0.0, b.y) * w.y + vec3(c.x, c.y, 0.0) * w.z, blue);
    }`,
  slots: {
    normal: {
      ground: /* glsl */ `
        if (uTNormal > 0.5) {
          ${GROUND_NORMAL}
          #if BIOME == 0
          vec2 q = vWPos.xz;
          vec4 g = texture2D(uGroundMap, q * 0.21) * 2.0 - 1.0;
          #ifdef LITE
            vec4 f = g.yxwz;
          #else
            vec4 f = texture2D(uGroundMap, q.yx * 0.055) * 2.0 - 1.0;
          #endif
          float lat = abs(vTrack.x);
          // Mud plates near water and in patches along the road, wind ripples on open sand.
          float plate = smoothstep(1.7, 0.35, vWPos.y) * 0.9;
          plate = max(plate, smoothstep(0.1, 0.5, sin(q.x * 0.043) + sin(q.y * 0.051 + q.x * 0.02)) * smoothstep(13.0, 8.0, lat));
          vec2 s = g.xy * plate * 0.95 + g.zw * mix(0.62, 0.22, plate) * (lat < 9.0 ? 0.6 : 1.0) + f.zw * 0.42 * smoothstep(7.0, 11.0, lat) + f.xy * 0.25 * plate;
          bent = normalize(sNor + vec3(s.x, 0.0, s.y) * smoothstep(0.03, 0.12, vWPos.y));
          float gap = plate * smoothstep(0.25, 0.75, length(g.xy)) * smoothstep(90.0, 25.0, viewDist);
          base *= 1.0 - 0.45 * gap; diffuseColor.rgb = base; cavity = 1.0 - gap * 0.6;
          #endif
        }`,
      rock: /* glsl */ `
        if (uTNormal > 0.5) {
          float soft = 1.0 - 0.65 * sandTop;
          #ifdef LITE
            soft *= mix(0.35, 1.0, smoothstep(0.36, 0.62, broad));
            vec4 big = texture2D(uRockMap, vFace * 0.085);
            vec2 e = (big.rg * 2.0 - 1.0) * 0.85;
            if (viewDist < 40.0) e += (texture2D(uRockMap, vFace * 0.41 + 0.37).rg * 2.0 - 1.0) * 0.5;
            vec3 T = normalize(vec3(sNor.z, 1e-3, -sNor.x)), B = cross(sNor, T);
            bent = normalize(sNor + (T * e.x + B * e.y) * soft);
            float high = big.b;
          #else
            vec3 w = triW(sNor);
            soft *= mix(0.35, 1.0, smoothstep(0.36, 0.62, triplanar(uNoise, sPos * 0.021 + 0.4, w, 0.021).a));
            vec4 big = triSlope(uRockMap, sPos * 0.085, w, 0.085);
            bent = normalize(sNor + (big.xyz * 0.85 + triSlope(uRockMap, sPos * 0.41 + 0.37, w, 0.41).xyz * 0.5) * soft);
            float high = big.w;
          #endif
          cavity = mix(0.55, 1.05, smoothstep(0.18, 0.55, high));
          base *= mix(1.0, cavity, soft); diffuseColor.rgb = base;
        }`,
      car: /* glsl */ `
        if (uTNormal > 0.5) {
          vec3 w = triW(sNor);
          float sheet = rough > 0.9 ? 0.0 : metal > 0.9 ? 0.16 : 0.5;
          vec4 m = triSlope(uMetalMap, sPos * 0.62, w, 0.62); vec3 s = m.xyz * sheet;
          // Rust is pitted: borrow the rock map at a fine scale.
          #ifndef LITE
          s += triSlope(uRockMap, sPos * 1.9, w, 1.9).xyz * (rustMask * 0.55 + (rough > 0.9 ? 0.18 : 0.0));
          #endif
          bent = normalize(sNor + s);
          float scr = m.w * step(rough, 0.9) * (1.0 - rustMask) * step(glow, 0.01);
          base = mix(base, vec3(0.55, 0.53, 0.50), scr * 0.5 * step(metal, 0.9)); diffuseColor.rgb = base;
        }`,
      flag: /* glsl */ `
        if (uTNormal > 0.5) {
          // Coarse weave plus creases.
          vec2 k = cos(vCloth * vec2(330.0, 200.0)) * 0.10 * smoothstep(9.0, 3.0, viewDist) + (texture2D(uRockMap, vCloth * 0.5).rg - 0.5) * 0.7;
          vec3 up = vec3(0.0, 1.0, 0.0);
          bent = normalize(sNor + cross(up, sNor) * k.x + up * k.y);
        }`,
    },
  },
};
