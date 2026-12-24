import { Vector3, type WebGLRenderer, UnsignedByteType, WebGLRenderTarget } from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { uNoise } from './01-noise';
import { ENVIRONMENT_GLSL } from './03-roughness';
import { passMaterial } from './pipeline';

/** Sky light arriving from +x, -x, +y, -y, +z, -z. Phones read ground and rock ambient from this instead of the environment map. */
export const uAmbient = { value: Array.from({ length: 6 }, () => new Vector3(1, 1, 1)) };

export function bakeAmbient(renderer: WebGLRenderer) {
  const rt = new WebGLRenderTarget(6, 1, { type: UnsignedByteType, depthBuffer: false });
  const m = passMaterial({ uNoise }, /* glsl */ `
    uniform sampler2D uNoise; ${ENVIRONMENT_GLSL}
    void main() {
      float k = floor(gl_FragCoord.x), s = mod(k, 2.0) < 0.5 ? 1.0 : -1.0;
      vec3 n = k < 2.0 ? vec3(s, 0.0, 0.0) : k < 4.0 ? vec3(0.0, s, 0.0) : vec3(0.0, 0.0, s), sum = vec3(0.0);
      vec3 t = normalize(cross(n, vec3(0.31, 0.52, 0.79))), b = cross(n, t);
      for (int i = 0; i < 512; i++) {
        float u = (float(i) + 0.5) / 512.0, a = float(i) * 2.3999632, r = sqrt(u);
        sum += min(environment(normalize(t * cos(a) * r + b * sin(a) * r + n * sqrt(1.0 - u))), vec3(20.0));
      }
      gl_FragColor = vec4(sqrt(sum / 512.0 / 4.0), 1.0);
    }`);
  const q = new FullScreenQuad(m), px = new Uint8Array(24);
  renderer.setRenderTarget(rt); q.render(renderer);
  renderer.readRenderTargetPixels(rt, 0, 0, 6, 1, px);
  renderer.setRenderTarget(null);
  uAmbient.value.forEach((v, i) => { const f = (k: number) => (px[i * 4 + k] / 255) ** 2 * 4; v.set(f(0), f(1), f(2)); });
  rt.dispose(); m.dispose(); q.dispose();
}
