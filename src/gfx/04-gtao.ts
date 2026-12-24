import { LinearFilter, RGBAFormat, UnsignedByteType, Vector2, WebGLRenderTarget, type PerspectiveCamera } from 'three';
import type { Preset } from '../core/quality';
import { passMaterial, type Pass } from './pipeline';
import { U } from './tech';

/** View-space helpers that read the scene depth texture. */
export const DEPTH_GLSL = /* glsl */ `
uniform sampler2D uDepth; uniform vec2 uRes; uniform float uNear, uFar; uniform vec2 uTan;
float viewZ(vec2 uv) { float d = texture2D(uDepth, uv).x; return uNear * uFar / (uFar - d * (uFar - uNear)); }
vec3 viewPos(vec2 uv, float z) { return vec3((uv * 2.0 - 1.0) * uTan * z, -z); }
/** Position at the centre of the depth texel under uv. Half-res pixels sit on texel borders, so this matters. */
vec3 scenePos(vec2 uv) { uv = (floor(uv * uRes + 0.25) + 0.5) / uRes; return viewPos(uv, viewZ(uv)); }
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
`;
export const uTan = { value: new Vector2(1, 1) };
export const depthUniforms = () => ({ uDepth: U.uDepth, uRes: U.uRes, uNear: U.uNear, uFar: U.uFar, uTan });

/**
 * 4. Ambient occlusion. Ground-truth AO (Jimenez et al. 2016) at half resolution: per slice, find the horizon
 * on both sides of the pixel and integrate the visible arc against the projected normal. A depth-aware blur
 * removes the noise.
 */
export class Gtao {
  readonly target = new WebGLRenderTarget(1, 1, { type: UnsignedByteType, format: RGBAFormat, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false });
  private readonly temp = this.target.clone();
  private readonly dir = { value: new Vector2() };
  private readonly tAo = { value: this.target.texture };
  private readonly main = passMaterial({ ...depthUniforms() }, /* glsl */ `
    ${DEPTH_GLSL}
    const float R = 1.9, PI = 3.14159265;
    vec3 normalAt(vec2 uv, vec3 p) {
      // Take the smaller of each pair of differences, so edges stay clean.
      vec2 e = 1.0 / uRes;
      vec3 l = p - scenePos(uv - vec2(e.x, 0.0)), r = scenePos(uv + vec2(e.x, 0.0)) - p;
      vec3 b = p - scenePos(uv - vec2(0.0, e.y)), t = scenePos(uv + vec2(0.0, e.y)) - p;
      return normalize(cross(abs(l.z) < abs(r.z) ? l : r, abs(b.z) < abs(t.z) ? b : t));
    }
    void main() {
      vec3 c = scenePos(vUv); float z = -c.z;
      if (z > 130.0) { gl_FragColor = vec4(1.0); return; }
      vec3 p = c * 0.9985, N = normalAt(vUv, c), V = normalize(-p);
      vec2 cell = floor(gl_FragCoord.xy);
      float n1 = ign(cell), n2 = ign(cell + 41.7), vis = 0.0;
      // World radius in uv units, capped so close-ups stay cache friendly.
      vec2 reach = min(R / (z * uTan * 2.0), vec2(0.16));
      for (int s = 0; s < AO_SLICES; s++) {
        float phi = (float(s) + n1) * PI / float(AO_SLICES);
        vec3 dir = vec3(cos(phi), sin(phi), 0.0);
        vec3 ortho = dir - dot(dir, V) * V, axis = normalize(cross(ortho, V));
        vec3 pn = N - axis * dot(N, axis); float len = length(pn) + 1e-5;
        float cosN = clamp(dot(pn, V) / len, 0.0, 1.0), n = sign(dot(ortho, pn)) * acos(cosN), h[2];
        for (int k = 0; k < 2; k++) {
          float side = k == 0 ? 1.0 : -1.0, low = cos(n + side * PI * 0.5), best = low;
          for (int i = 0; i < AO_STEPS; i++) {
            float t = (float(i) + n2) / float(AO_STEPS);
            vec2 uv = vUv + side * dir.xy * reach * (t * t + 0.012);
            if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) break;
            vec3 d = scenePos(uv) - p; float l = length(d);
            best = max(best, mix(low, dot(d / l, V), clamp(1.3 - l * l / (R * R) * 1.3, 0.0, 1.0)));
          }
          h[k] = n + clamp((k == 0 ? acos(best) : -acos(best)) - n, -PI * 0.5, PI * 0.5);
        }
        float a = 0.0;
        for (int k = 0; k < 2; k++) a += 0.25 * (cosN + 2.0 * h[k] * sin(n) - cos(2.0 * h[k] - n));
        vis += len * a;
      }
      vis = clamp(vis / float(AO_SLICES), 0.0, 1.0);
      gl_FragColor = vec4(mix(pow(vis, 1.7), 1.0, smoothstep(70.0, 125.0, z)));
    }`, { defines: { AO_SLICES: 2, AO_STEPS: 4 } });
  private readonly blur = passMaterial({ ...depthUniforms(), tAo: this.tAo, uDir: this.dir }, /* glsl */ `
    ${DEPTH_GLSL}
    uniform sampler2D tAo; uniform vec2 uDir;
    void main() {
      float z = -scenePos(vUv).z, s = texture2D(tAo, vUv).r, w = 1.0;
      for (int i = -3; i <= 3; i++) {
        if (i == 0) continue;
        vec2 uv = vUv + uDir * float(i);
        float k = exp(-abs(-scenePos(uv).z - z) * 9.0 / (0.4 + z * 0.12)) * (1.0 - abs(float(i)) * 0.2);
        s += texture2D(tAo, uv).r * k; w += k;
      }
      gl_FragColor = vec4(s / w);
    }`);

  configure(p: Preset) {
    this.main.defines = { AO_SLICES: Math.max(1, p.aoSlices), AO_STEPS: Math.max(1, p.aoSteps) };
    this.main.needsUpdate = true;
  }
  resize(w: number, h: number) {
    const a = Math.max(1, w >> 1), b = Math.max(1, h >> 1);
    this.target.setSize(a, b); this.temp.setSize(a, b);
  }
  render(pass: Pass) {
    pass(this.main, this.target);
    this.tAo.value = this.target.texture;
    this.dir.value.set(1 / this.target.width, 0);
    pass(this.blur, this.temp);
    this.tAo.value = this.temp.texture;
    this.dir.value.set(0, 1 / this.target.height);
    pass(this.blur, this.target);
  }
}

export function setCameraUniforms(c: PerspectiveCamera) {
  const t = Math.tan((c.fov * Math.PI) / 360);
  uTan.value.set(t * c.aspect, t);
  U.uNear.value = c.near; U.uFar.value = c.far;
}

/** Splice for the composite pass: occlude ambient light, spare pixels in direct sun, keep a little bounce. */
export const AO_COMPOSITE = /* glsl */ `
  if (uAoOn > 0.5) {
    float ao = texture2D(tAo, vUv).r;
    float lit = smoothstep(0.5, 2.2, dot(col, vec3(0.3, 0.55, 0.15)));
    vec3 bounce = clamp(col / (max(max(col.r, col.g), col.b) + 1e-3), 0.0, 1.0);
    vec3 occ = ao / (1.0 - (1.0 - ao) * bounce * 0.35);
    col *= mix(occ, vec3(1.0), lit * 0.55);
  }`;
