import {
  DepthTexture, HalfFloatType, LinearFilter, NearestFilter, RGBAFormat, Scene, ShaderMaterial, UnsignedIntType,
  WebGLRenderTarget, type IUniform, type PerspectiveCamera, type WebGLRenderer,
} from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import type { Preset } from '../core/quality';
import { AO_COMPOSITE, DEPTH_GLSL, depthUniforms, Gtao, setCameraUniforms } from './04-gtao';
import type { SunShadows } from './05-shadows';
import type { PlanarReflection } from './07-planar';
import { FOG_COMPOSITE, FOG_GLSL, VolumetricFog } from './09-fog';
import { Bloom } from './10-bloom';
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
  private w = 1; private h = 1;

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
  private readonly output = passMaterial({ tHdr: { value: null }, tBloom: { value: null } }, /* glsl */ `
    uniform sampler2D tHdr, tBloom;
    vec3 toSRGB(vec3 c) { c = clamp(c, 0.0, 1.0); return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
    void main() {
      vec3 col = texture2D(tHdr, vUv).rgb;
      if (uTBloom > 0.5) col += texture2D(tBloom, vUv).rgb * 0.13;
      gl_FragColor = vec4(toSRGB(col), 1.0);
    }`);

  constructor(private readonly renderer: WebGLRenderer, private readonly shadows: SunShadows, private readonly planar: PlanarReflection) {}

  configure(p: Preset) {
    this.preset = p;
    this.sceneRT?.depthTexture?.dispose();
    this.sceneRT?.dispose();
    const depthTexture = new DepthTexture(1, 1, UnsignedIntType);
    depthTexture.minFilter = depthTexture.magFilter = NearestFilter;
    this.sceneRT = new WebGLRenderTarget(1, 1, { type: HalfFloatType, format: RGBAFormat, samples: p.msaa, depthTexture });
    this.gtao.configure(p);
    this.fog.configure(p);
    this.bloom.configure(p.bloomLevels);
    this.planar.configure(p.reflection);
    this.resize(this.w, this.h);
  }

  /** Size in device pixels. */
  resize(w: number, h: number) {
    this.w = Math.max(1, Math.round(w)); this.h = Math.max(1, Math.round(h));
    this.sceneRT.setSize(this.w, this.h);
    this.comp.setSize(this.w, this.h);
    this.gtao.resize(this.w, this.h);
    this.fog.resize(this.w, this.h);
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
    r.setRenderTarget(this.sceneRT);
    r.clear();
    r.render(f.scene, f.camera);
    setCameraUniforms(f.camera);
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

    if (t.bloom) this.bloom.render(this.pass, this.comp.texture, this.w, this.h);
    this.output.uniforms.tBloom.value = this.bloom.texture;
    this.output.uniforms.tHdr.value = this.comp.texture;
    if (slice) {
      const pr = r.getPixelRatio(), h = r.domElement.height;
      r.setRenderTarget(null);
      r.setScissorTest(true);
      r.setScissor(slice[0] / pr, 0, (slice[1] - slice[0]) / pr, h / pr);
    }
    this.pass(this.output, null);
    if (slice) r.setScissorTest(false);
  }

  private readonly pass: Pass = (m, target) => {
    this.renderer.setRenderTarget(target);
    this.quad.material = m;
    this.quad.render(this.renderer);
  };
}
