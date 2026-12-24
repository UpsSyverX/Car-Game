import {
  DepthTexture, HalfFloatType, LinearFilter, NearestFilter, RGBAFormat, Scene, ShaderMaterial, UnsignedIntType,
  RGBFormat, UnsignedInt101111Type, WebGLRenderTarget, type IUniform, type PixelFormat, type TextureDataType, type PerspectiveCamera, type WebGLRenderer,
} from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import type { Preset } from '../core/quality';
import { AO_COMPOSITE, DEPTH_GLSL, depthUniforms, Gtao, setCameraUniforms } from './04-gtao';
import type { SunShadows } from './05-shadows';
import type { PlanarReflection } from './07-planar';
import { FOG_COMPOSITE, FOG_GLSL, VolumetricFog } from './09-fog';
import { Bloom } from './10-bloom';
import { ACES_GLSL } from './11-aces';
import { applyTech, commonUniforms, COMMON_GLSL, U, type TechState } from './tech';

export const PASS_VERT = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }';
export const passMaterial = (uniforms: Record<string, IUniform>, fragmentShader: string, extra: object = {}) =>
  new ShaderMaterial({ uniforms: { ...commonUniforms(), ...uniforms }, vertexShader: PASS_VERT, fragmentShader: `${COMMON_GLSL}\nvarying vec2 vUv;\n${fragmentShader}`, depthTest: false, depthWrite: false, ...extra });

export const hdrTarget = (w = 1, h = 1) => new WebGLRenderTarget(w, h, { type: HalfFloatType, format: RGBAFormat, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false });

export type Pass = (m: ShaderMaterial, target: WebGLRenderTarget | null) => void;
export interface Frame { renderer: WebGLRenderer; scene: Scene; fx: Scene; camera: PerspectiveCamera }
export interface Wipe { from: TechState; to: TechState; at: number }

export class Pipeline {
  private sceneRT!: WebGLRenderTarget;
  private readonly comp = hdrTarget();
  private readonly quad = new FullScreenQuad();
  private preset!: Preset;
  w = 1; h = 1;

  private readonly gtao = new Gtao();
  private readonly fog = new VolumetricFog();
  private readonly bloom = new Bloom();
  private readonly composite = passMaterial({
    tScene: { value: null }, tAo: { value: this.gtao.target.texture }, uAoOn: { value: 0 },
    tFog: { value: this.fog.target.texture }, uFogOn: { value: 0 }, ...depthUniforms(), ...this.fog.camera,
  }, /* glsl */ `
    ${DEPTH_GLSL} ${FOG_GLSL}
    uniform sampler2D tScene, tAo, tFog; uniform float uAoOn, uFogOn; uniform vec3 uCamPos; uniform mat4 uCamMat;
    void main() {
      vec3 col = texture2D(tScene, vUv).rgb;
      ${AO_COMPOSITE}
      ${FOG_COMPOSITE}
      gl_FragColor = vec4(col, 1.0);
    }`);
  private readonly output = passMaterial({ tHdr: { value: null }, tBloom: { value: null }, uRes: U.uRes, uFxaa: { value: 0 }, uSharp: { value: 0 } }, /* glsl */ `
    uniform sampler2D tHdr, tBloom; uniform vec2 uRes; uniform float uFxaa, uSharp;
    ${ACES_GLSL}
    vec3 tap(vec2 o) { return min(texture2D(tHdr, vUv + o / uRes).rgb, vec3(8.0)); }
    float luma(vec3 c) { float l = dot(c, vec3(0.3, 0.59, 0.11)); return sqrt(l / (1.0 + l)); }
    // FXAA for presets without multisampling: blur along the edge, judged on roughly display-like brightness.
    vec3 fxaa(vec3 c) {
      float nw = luma(tap(vec2(-1.0, 1.0))), ne = luma(tap(vec2(1.0))), sw = luma(tap(vec2(-1.0))), se = luma(tap(vec2(1.0, -1.0))), m = luma(min(c, vec3(8.0)));
      float lo = min(m, min(min(nw, ne), min(sw, se))), hi = max(m, max(max(nw, ne), max(sw, se)));
      if (hi - lo < max(0.03, hi * 0.11)) return c;
      vec2 d = vec2(sw + se - nw - ne, nw + sw - ne - se);
      d = clamp(d / (min(abs(d.x), abs(d.y)) + max((nw + ne + sw + se) * 0.03, 0.008)), -8.0, 8.0);
      vec3 a = 0.5 * (tap(d * (1.0 / 3.0 - 0.5)) + tap(d * (2.0 / 3.0 - 0.5))), b = a * 0.5 + 0.25 * (tap(d * -0.5) + tap(d * 0.5));
      float l = luma(b);
      return l < lo || l > hi ? a : b;
    }
    vec3 fold(vec3 c) { return c / (1.0 + max(c.r, max(c.g, c.b))); }
    // Scaled up to a denser screen: sharpen against the four neighbours, but never past their range, so nothing rings.
    vec3 sharpen(vec3 c) {
      vec3 m = fold(c), n = fold(tap(vec2(0.0, 1.0))), s = fold(tap(vec2(0.0, -1.0))), e = fold(tap(vec2(1.0, 0.0))), w = fold(tap(vec2(-1.0, 0.0)));
      vec3 lo = min(m, min(min(n, s), min(e, w))), hi = max(m, max(max(n, s), max(e, w)));
      m = clamp(m + (m - (n + s + e + w) * 0.25) * uSharp, lo, hi);
      return m / max(1.0 - max(m.r, max(m.g, m.b)), 0.02);
    }
    void main() {
      vec3 col = texture2D(tHdr, vUv).rgb;
      if (uFxaa > 0.5) col = fxaa(col);
      else if (uSharp > 0.0 && max(col.r, max(col.g, col.b)) < 6.0) col = sharpen(col);
      if (uTBloom > 0.5) col += texture2D(tBloom, vUv).rgb * 0.13;
      if (uTAces > 0.5) col = aces(col);
      gl_FragColor = vec4(toSRGB(col) + dither(gl_FragCoord.xy), 1.0);
    }`);

  private shadows!: SunShadows; private planar!: PlanarReflection;
  constructor(private readonly renderer: WebGLRenderer) {}
  /** Take the per-map passes of a newly loaded world. Call configure() afterwards. */
  attach(shadows: SunShadows, planar: PlanarReflection) { this.shadows = shadows; this.planar = planar; }

  configure(p: Preset) {
    this.preset = p;
    this.sceneRT?.depthTexture?.dispose();
    this.sceneRT?.dispose();
    let depthTexture: DepthTexture | null = null;
    if (!p.lite) {
      depthTexture = new DepthTexture(1, 1, UnsignedIntType);
      depthTexture.minFilter = depthTexture.magFilter = NearestFilter;
    }
    this.sceneRT = new WebGLRenderTarget(1, 1, { ...(p.lite ? this.compact() : { type: HalfFloatType, format: RGBAFormat }), samples: p.msaa, ...(depthTexture ? { depthTexture } : { depthBuffer: true }) });
    U.uDirect.value = +p.lite;
    this.output.uniforms.uFxaa.value = +(p.msaa === 0);
    this.output.uniforms.uSharp.value = p.lite && p.msaa ? 0.9 : 0;
    this.gtao.configure(p);
    this.fog.configure(p);
    this.bloom.configure(p.bloomLevels, p.lite);
    this.planar.configure(p.reflection);
    this.resize(this.w, this.h);
  }

  /** 32 bits per pixel instead of 64: half the memory traffic, which is what phones run out of first. */
  private compact(): { type: TextureDataType; format: PixelFormat } {
    return this.renderer.extensions.has('EXT_color_buffer_float') ? { type: UnsignedInt101111Type, format: RGBFormat } : { type: HalfFloatType, format: RGBAFormat };
  }

  /** Size in device pixels. */
  resize(w: number, h: number) {
    this.w = Math.max(1, Math.round(w)); this.h = Math.max(1, Math.round(h));
    this.sceneRT.setSize(this.w, this.h);
    // The direct path never touches these; keep them tiny there to save memory.
    const [pw, ph] = this.preset.lite ? [2, 2] : [this.w, this.h];
    this.comp.setSize(pw, ph);
    this.gtao.resize(pw, ph);
    this.fog.resize(pw, ph);
    this.bloom.resize(this.w, this.h);
    this.planar.resize(this.w, this.h);
    U.uRes.value.set(this.w, this.h);
  }

  render(f: Frame, tech: TechState, wipe: Wipe | null) {
    const r = this.renderer;
    if (!wipe) { this.draw(f, tech); return; }
    // Both sides are full frames; only the last pass is cut at the line.
    const x = Math.round(wipe.at * r.domElement.width);
    r.setScissorTest(false);
    this.draw(f, wipe.to, [0, x]);
    this.draw(f, wipe.from, [x, r.domElement.width]);
    r.setScissorTest(false);
  }

  private effective(t: TechState): TechState {
    const e = { ...t };
    for (const id of this.preset.off) e[id] = false;
    return e;
  }

  private draw(f: Frame, wanted: TechState, slice?: [number, number]) {
    const r = this.renderer, t = this.effective(wanted);
    applyTech(t);
    this.shadows.enable(t.shadow);
    if (t.planar && this.planar.visible(f.camera)) {
      this.planar.render(r, f.scene, f.camera);
      // The mirrored view already refreshed the shadow map for this frame.
      this.shadows.reuse();
    }
    setCameraUniforms(f.camera);
    U.uDepth.value = null;
    r.setRenderTarget(this.sceneRT);
    r.clear();
    if (this.preset.lite) {
      // Effects join the scene for one single render: a second one would make a phone write out and reload its tiles.
      f.scene.add(f.fx); r.render(f.scene, f.camera); f.scene.remove(f.fx);
    } else { r.render(f.scene, f.camera); this.compose(f, t); }
    const hdr = this.preset.lite ? this.sceneRT.texture : this.comp.texture;

    if (t.bloom) this.bloom.render(this.pass, hdr, this.w, this.h);
    this.output.uniforms.tBloom.value = this.bloom.texture;
    this.output.uniforms.tHdr.value = hdr;
    if (slice) {
      const pr = r.getPixelRatio(), h = r.domElement.height;
      r.setRenderTarget(null);
      r.setScissorTest(true);
      r.setScissor(slice[0] / pr, 0, (slice[1] - slice[0]) / pr, h / pr);
    }
    this.pass(this.output, null);
    if (slice) r.setScissorTest(false);
  }

  /** Occlusion, fog and particles on top of the finished scene, using its depth. */
  private compose(f: Frame, t: TechState) {
    const r = this.renderer;
    U.uDepth.value = this.sceneRT.depthTexture;
    if (t.ao) this.gtao.render(this.pass);
    this.composite.uniforms.uAoOn.value = +t.ao;
    this.fog.update(f.camera);
    if (t.fog && this.fog.marched) this.fog.render(this.pass);
    this.composite.uniforms.uFogOn.value = t.fog ? (this.fog.marched ? 2 : 1) : 0;
    this.composite.uniforms.tScene.value = this.sceneRT.texture;
    this.pass(this.composite, this.comp);

    r.setRenderTarget(this.comp);
    r.render(f.fx, f.camera);
  }

  private readonly pass: Pass = (m, target) => {
    this.renderer.setRenderTarget(target);
    this.quad.material = m;
    this.quad.render(this.renderer);
  };
}
