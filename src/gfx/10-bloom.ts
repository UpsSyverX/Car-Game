import { AdditiveBlending, Vector2, type Texture } from 'three';
import { hdrTarget, passMaterial, type Pass } from './pipeline';

const THRESHOLD = 4.2;

/**
 * 10. Emissive bloom. Everything the sun merely lights stays under the threshold; only sources pass it: the sun,
 * nitro flames, lamps. The bright part is shrunk level by level and tent-filtered back up, starting at half size.
 */
export class Bloom {
  private levels = [hdrTarget()];
  private readonly src = { value: null as Texture | null };
  private readonly px = { value: new Vector2() };
  private readonly bright = passMaterial({ tSrc: this.src, uPx: this.px }, /* glsl */ `
    uniform sampler2D tSrc; uniform vec2 uPx;
    vec4 tap(vec2 o) {
      vec3 c = min(texture2D(tSrc, vUv + o * uPx).rgb, vec3(200.0));
      float l = max(c.r, max(c.g, c.b)), k = clamp(l - ${(THRESHOLD - 1).toFixed(1)}, 0.0, 2.0);
      c *= max(k * k * 0.25, l - ${THRESHOLD.toFixed(1)}) / max(l, 1e-3);
      return vec4(c, 1.0) / (1.0 + 0.03 * l);   // one hot pixel must not flicker
    }
    void main() {
      vec4 s = tap(vec2(-1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0)) + tap(vec2(0.0)) * 2.0;
      gl_FragColor = vec4(s.rgb / s.a, 1.0);
    }`);
  private readonly down = passMaterial({ tSrc: this.src, uPx: this.px }, /* glsl */ `
    uniform sampler2D tSrc; uniform vec2 uPx;
    vec3 t(float x, float y) { return texture2D(tSrc, vUv + vec2(x, y) * uPx).rgb; }
    void main() {
      vec3 c = t(0.0, 0.0) * 0.125 + (t(-1.0, -1.0) + t(1.0, -1.0) + t(-1.0, 1.0) + t(1.0, 1.0)) * 0.125
        + (t(-2.0, 0.0) + t(2.0, 0.0) + t(0.0, -2.0) + t(0.0, 2.0)) * 0.0625
        + (t(-2.0, -2.0) + t(2.0, -2.0) + t(-2.0, 2.0) + t(2.0, 2.0)) * 0.03125;
      gl_FragColor = vec4(c, 1.0);
    }`);
  private readonly up = passMaterial({ tSrc: this.src, uPx: this.px }, /* glsl */ `
    uniform sampler2D tSrc; uniform vec2 uPx;
    vec3 t(float x, float y) { return texture2D(tSrc, vUv + vec2(x, y) * uPx).rgb; }
    void main() {
      vec3 c = t(0.0, 0.0) * 4.0 + (t(-1.0, 0.0) + t(1.0, 0.0) + t(0.0, -1.0) + t(0.0, 1.0)) * 2.0
        + t(-1.0, -1.0) + t(1.0, -1.0) + t(-1.0, 1.0) + t(1.0, 1.0);
      gl_FragColor = vec4(c / 16.0 * 0.8, 1.0);
    }`, { blending: AdditiveBlending, transparent: true });

  get texture() { return this.levels[0].texture; }

  private shift = 1;
  configure(count: number, lite: boolean) {
    this.shift = lite ? 2 : 1;
    this.levels.forEach((l) => l.dispose());
    this.levels = Array.from({ length: count }, () => hdrTarget());
  }
  resize(w: number, h: number) {
    this.levels.forEach((l, i) => l.setSize(Math.max(1, w >> (i + this.shift)), Math.max(1, h >> (i + this.shift))));
  }

  render(pass: Pass, hdr: Texture, w: number, h: number) {
    this.src.value = hdr; this.px.value.set(this.shift / w, this.shift / h);
    pass(this.bright, this.levels[0]);
    for (let i = 1; i < this.levels.length; i++) { this.from(i - 1); pass(this.down, this.levels[i]); }
    for (let i = this.levels.length - 1; i > 0; i--) { this.from(i); pass(this.up, this.levels[i - 1]); }
  }
  private from(i: number) {
    const l = this.levels[i];
    this.src.value = l.texture; this.px.value.set(1 / l.width, 1 / l.height);
  }
}
