import {
  Color, DepthTexture, DoubleSide, LessEqualCompare, LinearFilter, Matrix4, MeshBasicMaterial, OrthographicCamera, ShaderChunk,
  UnsignedIntType, Vector3, WebGLRenderTarget, type DirectionalLight, type Object3D, type Scene, type Texture, type WebGLRenderer,
} from 'three';
import type { Preset } from '../core/quality';
import { PARTICLE_HOOK } from '../fx/particles';
import type { SurfaceModule } from './materials';
import { SUN_DIR } from './tech';

/**
 * 5. Soft directional shadows, in two parts:
 *  - a sharp map that follows the player. Its centre moves in whole texels, so edges never shimmer;
 *  - one static sun-depth map of all the rock, rendered once. It carries the long cliff shadows into the
 *    distance and tells the volumetric fog where the light goes.
 */
export const uSunMap = { value: null as Texture | null };
export const uSunMatrix = { value: new Matrix4() };
export const uShadowTaps = { value: 12 };

const PENUMBRA = 0.24;
const RIGHT = new Vector3(), UP = new Vector3(), P = new Vector3();

export class SunShadows {
  /** Half size of the area covered around the player, metres. */
  private radius = 62;
  constructor(private readonly sun: DirectionalLight) {
    const s = sun.shadow, c = s.camera;
    sun.castShadow = true;
    c.near = 1; c.far = 260;
    s.bias = -0.0007;
    s.normalBias = 0.05;
    // A basis that matches the light camera's own lookAt.
    RIGHT.set(0, 1, 0).cross(SUN_DIR).normalize();
    UP.copy(SUN_DIR).cross(RIGHT).normalize();
  }

  configure(p: Preset) {
    const s = this.sun.shadow, c = s.camera, R = (this.radius = p.lite ? 36 : 62);
    c.left = c.bottom = -R; c.right = c.top = R;
    c.updateProjectionMatrix();
    s.mapSize.set(p.shadowSize, p.shadowSize);
    s.map?.dispose();
    s.map = null;
    s.radius = (PENUMBRA / (this.radius * 2)) * p.shadowSize;
    uShadowTaps.value = p.shadowTaps;
  }

  /** Centre the map ahead of the car, snapped to the texel grid in light space. */
  follow(pos: Vector3, forward: Vector3) {
    const texel = (this.radius * 2) / this.sun.shadow.mapSize.x;
    P.copy(pos).addScaledVector(forward, this.radius * 0.62);
    const r = Math.round(P.dot(RIGHT) / texel) * texel, u = Math.round(P.dot(UP) / texel) * texel, d = P.dot(SUN_DIR);
    this.sun.target.position.copy(RIGHT).multiplyScalar(r).addScaledVector(UP, u).addScaledVector(SUN_DIR, d);
    this.sun.position.copy(this.sun.target.position).addScaledVector(SUN_DIR, 130);
    this.sun.updateMatrixWorld(); this.sun.target.updateMatrixWorld();
  }

  /** Keep the current map for the next draw of the same frame. */
  reuse() { this.sun.shadow.autoUpdate = false; }

  enable(on: boolean) {
    this.sun.shadow.intensity = on ? 1 : 0;
    this.sun.shadow.autoUpdate = on;
  }
}

/** Render every rock mass once from the sun. */
let sunRT: WebGLRenderTarget | null = null;
export function bakeSunMap(renderer: WebGLRenderer, scene: Scene, casters: Object3D[], { cx, cz, hx, hz }: { cx: number; cz: number; hx: number; hz: number }) {
  sunRT?.depthTexture?.dispose(); sunRT?.dispose();
  const size = 2048, half = Math.hypot(hx, hz) + 170, tall = half * SUN_DIR.y + 110, cam = new OrthographicCamera(-half, half, tall, -tall, 1, 3400), centre = new Vector3(cx, 20, cz);
  cam.position.copy(centre).addScaledVector(SUN_DIR, 1700);
  cam.lookAt(centre);
  cam.updateMatrixWorld();
  const depth = new DepthTexture(size, size, UnsignedIntType);
  depth.compareFunction = LessEqualCompare;
  depth.minFilter = depth.magFilter = LinearFilter;
  const rt = (sunRT = new WebGLRenderTarget(size, size, { depthTexture: depth }));
  const hidden: Object3D[] = [];
  for (const o of scene.children) if (o.visible && !casters.includes(o)) { o.visible = false; hidden.push(o); }
  scene.overrideMaterial = new MeshBasicMaterial({ color: new Color(1, 1, 1), side: DoubleSide });
  const auto = renderer.shadowMap.enabled;
  renderer.shadowMap.enabled = false;
  renderer.setRenderTarget(rt);
  renderer.clear();
  renderer.render(scene, cam);
  renderer.setRenderTarget(null);
  renderer.shadowMap.enabled = auto;
  scene.overrideMaterial.dispose();
  scene.overrideMaterial = null;
  for (const o of hidden) o.visible = true;
  uSunMap.value = depth;
  uSunMatrix.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse);
}

/** 1 where the sun reaches a world position past the big rocks. */
export const SUN_VIS_GLSL = /* glsl */ `
  uniform highp sampler2DShadow uSunMap; uniform mat4 uSunMatrix;
  float sunTap(vec3 p, float bias) {
    vec3 c = (uSunMatrix * vec4(p, 1.0)).xyz;
    if (c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0) return 1.0;
    return texture(uSunMap, vec3(c.xy, c.z - bias / 3399.0));
  }`;
export const sunVisUniforms = () => ({ uSunMap, uSunMatrix });

export const shadowModule: SurfaceModule = {
  uniforms: { ...sunVisUniforms(), uShadowTaps },
  pars: /* glsl */ `
    ${SUN_VIS_GLSL}
    float farShadow(vec3 p) {
      // Four bilinear taps 1.3 texels apart add up to a smooth tent, with no dither to show in wide borders.
      vec3 c = (uSunMatrix * vec4(p, 1.0)).xyz;
      if (c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0) return 1.0;
      c.z -= 3.2 / 3399.0;
      #ifdef LITE
        vec2 h = vec2(0.5, 0.9) / 2048.0;
        return 0.5 * (texture(uSunMap, c + vec3(h, 0.0)) + texture(uSunMap, c - vec3(h, 0.0)));
      #endif
      vec2 o = vec2(0.65) / 2048.0; o.y *= 1.8;
      float s = texture(uSunMap, c + vec3(o, 0.0)) + texture(uSunMap, c + vec3(-o, 0.0))
        + texture(uSunMap, c + vec3(o.x, -o.y, 0.0)) + texture(uSunMap, c + vec3(-o.x, o.y, 0.0));
      return s * 0.25;
    }`,
  slots: {
    light: 'if (uTShadow > 0.5) { float far = farShadow(vWPos + normalize(vWNor) * (1.4 + viewDist * 0.014)); reflectedLight.directDiffuse *= far; reflectedLight.directSpecular *= far; }',
  },
  patch: (f) => {
    // More taps than three.js uses, and a soft border instead of a hard cut at the edge of the map.
    let chunk: string = ShaderChunk.shadowmap_pars_fragment;
    const a = chunk.indexOf('shadow = (\n'), b = chunk.indexOf('* 0.2;', a);
    if (a < 0 || b < 0) throw new Error('three.js shadow chunk changed: update 05-shadows.ts');
    chunk = `uniform int uShadowTaps;\n${chunk.slice(0, a)}
      shadow = 0.0;
      for (int i = 0; i < uShadowTaps; i++) shadow += texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, uShadowTaps, phi) * radius, shadowCoord.z));
      vec2 border = smoothstep(vec2(0.0), vec2(0.06), min(shadowCoord.xy, 1.0 - shadowCoord.xy));
      shadow = mix(1.0, shadow / float(uShadowTaps), border.x * border.y);
      ${chunk.slice(b + 6)}`;
    return f.replace('#include <shadowmap_pars_fragment>', chunk);
  },
};

// Dust is lit by the same sun: dim in the shade of a cliff, glowing when it hangs between you and the light.
Object.assign(PARTICLE_HOOK.uniforms, sunVisUniforms());
PARTICLE_HOOK.vertPars += SUN_VIS_GLSL;
PARTICLE_HOOK.vert += 'if (uTShadow > 0.5) vLit = 0.5 * (sunTap(p, 0.5) + sunTap(p + vec3(0.0, 1.5, 0.0), 0.5));';
PARTICLE_HOOK.body += /* glsl */ `
  if (lit && uTRough > 0.5) {
    float toSun = max(dot(normalize(vWPos - cameraPosition), uSunDir), 0.0);
    col *= mix(vec3(0.50, 0.42, 0.42), vec3(1.0, 0.92, 0.80) * (1.0 + 1.3 * pow(toSun, 10.0)), vLit);
  }`;
