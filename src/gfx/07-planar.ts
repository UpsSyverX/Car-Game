import { Frustum, HalfFloatType, LinearFilter, Matrix4, PerspectiveCamera, Plane, Sphere, Vector3, Vector4, WebGLRenderTarget, type Object3D, type Scene, type WebGLRenderer } from 'three';
import { WATER_HOOK } from '../world/water';
import { uNoise } from './01-noise';
import { uGroundMap } from './02-normal';
import { sunVisUniforms, SUN_VIS_GLSL } from './05-shadows';
import { U } from './tech';

/**
 * 7. Planar reflection. All water lies on y = 0, so one mirrored camera draws the cliffs, sky and cars for
 * every patch, at reduced resolution and only while water is in view. The water bends the lookup with ripples.
 */
const uMirrorTex = { value: null as WebGLRenderTarget['texture'] | null };
const uMirrorMatrix = { value: new Matrix4() };
/** Car positions for wakes: x, z, strength. */
export const uWakes = { value: Array.from({ length: 8 }, () => new Vector4()) };

const Q = new Vector4(), C = new Vector4(), PL = new Plane(), N = new Vector3(0, 1, 0), LOOK = new Vector3(), PV = new Matrix4();

export class PlanarReflection {
  private readonly target = new WebGLRenderTarget(1, 1, { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter });
  private readonly cam = new PerspectiveCamera();
  private readonly frustum = new Frustum();
  private scale = 0.5;
  /** Not worth mirroring: small, flat, or the water itself. */
  readonly skip: Object3D[] = [];

  constructor(private readonly patches: Sphere[]) { uMirrorTex.value = this.target.texture; }

  configure(scale: number) { this.scale = scale; }
  resize(w: number, h: number) { this.target.setSize(Math.max(1, Math.round(w * this.scale)), Math.max(1, Math.round(h * this.scale))); }

  dispose() { this.target.dispose(); }

  visible(cam: PerspectiveCamera) {
    this.frustum.setFromProjectionMatrix(PV.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    return this.patches.some((s) => s.center.distanceTo(cam.position) < 320 && this.frustum.intersectsSphere(s));
  }

  render(r: WebGLRenderer, scene: Scene, main: PerspectiveCamera) {
    const c = this.cam;
    c.position.set(main.position.x, -main.position.y, main.position.z);
    main.getWorldDirection(LOOK);
    c.up.set(0, 1, 0).transformDirection(main.matrixWorld);
    c.up.y *= -1;
    c.lookAt(main.position.x + LOOK.x, -main.position.y - LOOK.y, main.position.z + LOOK.z);
    c.near = main.near; c.far = main.far;
    c.updateMatrixWorld();
    c.projectionMatrix.copy(main.projectionMatrix);
    uMirrorMatrix.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    // Oblique near plane at the water surface, so nothing below it leaks in.
    PL.setFromNormalAndCoplanarPoint(N, LOOK.set(0, -0.02, 0)).applyMatrix4(c.matrixWorldInverse);
    C.set(PL.normal.x, PL.normal.y, PL.normal.z, PL.constant);
    const m = c.projectionMatrix.elements;
    Q.set((Math.sign(C.x) + m[8]) / m[0], (Math.sign(C.y) + m[9]) / m[5], -1, (1 + m[10]) / m[14]);
    C.multiplyScalar(2 / C.dot(Q));
    m[2] = C.x; m[6] = C.y; m[10] = C.z + 1; m[14] = C.w;
    c.projectionMatrixInverse.copy(c.projectionMatrix).invert();

    const was = this.skip.map((o) => o.visible), normal = U.uTNormal.value;
    for (const o of this.skip) o.visible = false;
    // Blurred by ripples anyway: skip normal maps, and fog in the surface shader instead of a post pass.
    U.uMirror.value = 1; U.uTNormal.value = 0;
    r.setRenderTarget(this.target);
    r.clear();
    r.render(scene, c);
    U.uMirror.value = 0; U.uTNormal.value = normal;
    this.skip.forEach((o, i) => { o.visible = was[i]; });
  }
}

Object.assign(WATER_HOOK.uniforms, { uNoise, uGroundMap, uMirrorTex, uMirrorMatrix, uWakes }, sunVisUniforms());
WATER_HOOK.pars += /* glsl */ `
  uniform sampler2D uNoise, uMirrorTex, uGroundMap; uniform mat4 uMirrorMatrix; uniform vec4 uWakes[8];
  ${SUN_VIS_GLSL}
  /** Sky above a dark rim of rock or trees: what still water would show if nothing is mirrored. */
  vec3 around(vec3 r) {
    vec3 wall = mix(uWallShade, uWall, 0.5 - 0.5 * dot(normalize(r.xz + 1e-4), normalize(uSunDir.xz))) * 0.55;
    float rim = 0.20 + 0.16 * (texture2D(uNoise, vec2(atan(r.x, r.z) * 0.5, 0.31)).r - 0.5);
    return mix(wall, skyGradient(r), smoothstep(rim - 0.05, rim + 0.07, r.y));
  }
  float ripple(vec2 p) {
    float t = uTime, h = (texture2D(uNoise, p * 0.021 + t * vec2(0.012, 0.007)).a + texture2D(uNoise, p.yx * 0.047 - t * vec2(0.011, 0.016)).r - 1.0) * 0.5 + (texture2D(uNoise, p * 0.13 + t * 0.03).g - 0.5) * 0.045;
    for (int i = 0; i < 8; i++) {
      float d = distance(p, uWakes[i].xy);
      if (d < 14.0) h += uWakes[i].z * 0.22 * sin(d * 4.2 - t * 13.0) * exp(-d * 0.33);
    }
    return h;
  }`;
// Frozen lakes: still, cracked, dusted with snow, and a duller mirror than water.
const ICE = /* glsl */ `
  vec3 V = cameraPosition - vWPos; float dist = length(V); V /= dist;
  vec4 cr = texture2D(uGroundMap, vWPos.xz * 0.045) * 2.0 - 1.0, fine = texture2D(uGroundMap, vWPos.zx * 0.13 + 0.4) * 2.0 - 1.0;
  float n1 = texture2D(uNoise, vWPos.xz * 0.021).r, n2 = texture2D(uNoise, vWPos.xz * 0.11 + 0.3).a;
  vec3 n = normalize(vec3((n2 - 0.5) * 0.05 + cr.x * 0.03, 1.0, (n1 - 0.5) * 0.05 + cr.y * 0.03));
  float F = 0.05 + 0.75 * pow(1.0 - max(dot(n, V), 0.0), 4.0);
  vec3 R = reflect(-V, n); R.y = abs(R.y);
  vec3 mirror = around(normalize(R));
  if (uTPlanar > 0.5) {
    vec4 q = uMirrorMatrix * vec4(vWPos, 1.0);
    vec2 uv = q.xy / q.w + n.xz * 0.22 * clamp(9.0 / dist, 0.1, 0.6), e = vec2(0.006, 0.010);
    mirror = (texture2D(uMirrorTex, clamp(uv, 0.002, 0.998)).rgb * 2.0 + texture2D(uMirrorTex, clamp(uv + e, 0.002, 0.998)).rgb + texture2D(uMirrorTex, clamp(uv - e, 0.002, 0.998)).rgb) * 0.25;
  }
  float sunny = uTShadow > 0.5 ? sunTap(vWPos, 1.0) : 1.0, crack = smoothstep(0.3, 0.8, length(cr.xy)), hair = smoothstep(0.35, 0.8, length(fine.xy)) * 0.5;
  vec3 light = uMid * 0.75 + uSunColor * 0.10 * sunny;
  vec3 ice = mix(vec3(0.10, 0.27, 0.36), vec3(0.33, 0.55, 0.66), n1) + (crack * 0.4 + hair * 0.3) * vec3(0.55, 0.66, 0.70);
  float dusted = smoothstep(0.52, 0.70, n2 * 0.6 + n1 * 0.4 + smoothstep(0.12, 0.0, vDepth) * 0.25);
  col = mix(ice * light, mirror, clamp(F, 0.0, 1.0) * (1.0 - dusted));
  col = mix(col, vec3(0.82, 0.87, 0.95) * light * 1.25, dusted);
  col += uSunColor * sunny * pow(max(dot(R, uSunDir), 0.0), 260.0) * 0.9 * (1.0 - dusted);
  alpha = smoothstep(0.0, 0.03, vDepth);`;
WATER_HOOK.body += /* glsl */ `
  #if BIOME == 1
  if (uTRough > 0.5 || uTPlanar > 0.5) { ${ICE} }
  #else
  if (uTRough > 0.5 || uTPlanar > 0.5) {
    vec3 V = cameraPosition - vWPos; float dist = length(V); V /= dist;
    float e = 0.06 + dist * 0.004, h = ripple(vWPos.xz);
    vec2 g = vec2(ripple(vWPos.xz + vec2(e, 0.0)) - h, ripple(vWPos.xz + vec2(0.0, e)) - h) / e;
    vec3 n = normalize(vec3(-g.x * 0.16, 1.0, -g.y * 0.16));
    float F = 0.045 + 0.955 * pow(1.0 - max(dot(n, V), 0.0), 4.0);
    vec3 R = reflect(-V, n); R.y = abs(R.y);
    vec3 mirror = around(normalize(R));
    if (uTPlanar > 0.5) {
      vec4 q = uMirrorMatrix * vec4(vWPos, 1.0);
      vec2 uv = q.xy / q.w + n.xz * vec2(0.55, 0.9) * clamp(9.0 / dist, 0.12, 0.6);
      mirror = texture2D(uMirrorTex, clamp(uv, 0.002, 0.998)).rgb;
    }
    float sunny = uTShadow > 0.5 ? sunTap(vWPos, 1.0) : 1.0;
    // Silty shallows: the bottom shows through near the shore.
    float deep = smoothstep(0.0, 0.3, vDepth);
    vec3 silt = mix(vec3(0.20, 0.115, 0.065), vec3(0.075, 0.075, 0.055), deep) * (0.35 + 0.75 * sunny);
    col = mix(silt, mirror, clamp(F, 0.0, 1.0));
    col += uSunColor * sunny * pow(max(dot(R, uSunDir), 0.0), 900.0) * 2.5;
    alpha = smoothstep(0.0, 0.045, vDepth) * mix(mix(0.45, 0.93, deep), 1.0, F);
  }
  #endif`;
