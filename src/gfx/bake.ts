import { LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, RGBAFormat, UnsignedByteType, WebGLRenderTarget, type IUniform, type Texture, type WebGLRenderer } from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { passMaterial } from './pipeline';

/** Tiling noise primitives. `per` is the period in lattice cells, so every octave wraps at the texture edge. */
export const TILE_NOISE_GLSL = /* glsl */ `
uint hashu(uvec3 v) { v = v * 1664525u + 1013904223u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; v ^= v >> 16u; v.x += v.y * v.z; v.y += v.z * v.x; return v.x ^ (v.y >> 3u); }
float h1(vec2 c, float per, float seed) { vec2 w = mod(c, per); return float(hashu(uvec3(w, seed)) & 0xffffffu) / 16777215.0; }
vec2 h2(vec2 c, float per, float seed) { return vec2(h1(c, per, seed), h1(c, per, seed + 57.0)); }
float gnoise(vec2 uv, float per, float seed) {
  vec2 p = uv * per, i = floor(p), f = p - i, u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  #define GR(o) dot(normalize(h2(i + o, per, seed) * 2.0 - 1.0 + 1e-4), f - o)
  return mix(mix(GR(vec2(0, 0)), GR(vec2(1, 0)), u.x), mix(GR(vec2(0, 1)), GR(vec2(1, 1)), u.x), u.y) * 1.5;
}
float fbm(vec2 uv, float per, int oct, float seed) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < oct; i++) { s += a * gnoise(uv, per, seed + float(i) * 13.0); per *= 2.0; a *= 0.5; }
  return s;
}
float ridged(vec2 uv, float per, int oct, float seed) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < oct; i++) { float n = 1.0 - abs(gnoise(uv, per, seed + float(i) * 13.0)); s += a * n * n; per *= 2.0; a *= 0.5; }
  return s;
}
/** x: distance to the nearest cell border, y: random value of the cell. */
vec2 cells(vec2 uv, float per, float seed) {
  vec2 p = uv * per, i = floor(p), f = p - i, mr = vec2(0.0), mg = vec2(0.0); float md = 8.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(x, y), r = g + 0.1 + 0.8 * h2(i + g, per, seed) - f; float d = dot(r, r);
    if (d < md) { md = d; mr = r; mg = g; }
  }
  float e = 8.0;
  for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) {
    vec2 g = mg + vec2(x, y), r = g + 0.1 + 0.8 * h2(i + g, per, seed) - f;
    if (dot(mr - r, mr - r) > 1e-5) e = min(e, dot(0.5 * (mr + r), normalize(r - mr)));
  }
  return vec2(e, h1(i + mg, per, seed + 99.0));
}
`;

/** Render a texture once on the GPU. `body` must define `vec4 bake(vec2 uv)`. */
export function bakeTexture(renderer: WebGLRenderer, size: number, body: string, height = size, uniforms: Record<string, IUniform> = {}): Texture {
  const rt = new WebGLRenderTarget(size, height, {
    type: UnsignedByteType, format: RGBAFormat, depthBuffer: false, generateMipmaps: true,
    minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, wrapS: RepeatWrapping, wrapT: RepeatWrapping, anisotropy: matchMedia('(pointer: coarse)').matches ? 4 : 8,
  });
  const m = passMaterial(uniforms, `${TILE_NOISE_GLSL}\n${body}\nvoid main() { gl_FragColor = bake(vUv); }`);
  const q = new FullScreenQuad(m);
  renderer.setRenderTarget(rt);
  q.render(renderer);
  renderer.setRenderTarget(null);
  m.dispose(); q.dispose();
  // Letting go of the picture must let go of the target that holds it, or its memory stays taken.
  rt.texture.addEventListener('dispose', () => rt.dispose());
  return rt.texture;
}
