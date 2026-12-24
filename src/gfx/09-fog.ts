import { HalfFloatType, LinearFilter, Matrix4, RGBAFormat, Vector3, WebGLRenderTarget, type PerspectiveCamera } from 'three';
import type { Preset } from '../core/quality';
import { PARTICLE_HOOK } from '../fx/particles';
import { SKY_HOOK } from '../world/sky';
import { WATER_HOOK } from '../world/water';
import { uNoise } from './01-noise';
import { DEPTH_GLSL, depthUniforms } from './04-gtao';
import { sunVisUniforms, SUN_VIS_GLSL } from './05-shadows';
import type { SurfaceModule } from './materials';
import { passMaterial, type Pass } from './pipeline';
import { SUN_DIR } from './tech';

/**
 * 9. Volumetric fog. Dust that is densest on the canyon floor, integrated in closed form for the haze and
 * marched at half resolution against the sun map for the shafts between the cliffs. The result is stored as
 * light added (rgb) and light let through (a).
 */
export const FOG_GLSL = /* glsl */ `
  /** Optical depth from ro along rd over distance t. */
  float fogDepth(vec3 ro, vec3 rd, float t) {
    float k = abs(rd.y) < 1e-4 ? 1e-4 : rd.y, x = clamp(k * t / uFog.y, -30.0, 30.0);
    return uFog.x * exp(-max(ro.y, 0.0) / uFog.y) * t * (abs(x) < 1e-3 ? 1.0 : (1.0 - exp(-x)) / x) + uFog.z * t;
  }
  float hg(float c, float g) { return (1.0 - g * g) / (12.566 * pow(1.0 + g * g - 2.0 * g * c, 1.5)); }
  vec3 fogSun(vec3 rd) { float c = dot(rd, uSunDir); return uSunColor * uFogTint * (0.11 * hg(c, 0.66) + 1.15 * hg(c, 0.10)); }
  vec3 fogColor(vec3 rd) { return uFogLight + fogSun(rd) * 0.75; }
`;

export class VolumetricFog {
  readonly target = new WebGLRenderTarget(1, 1, { type: HalfFloatType, format: RGBAFormat, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false });
  private readonly sun = { value: new Vector3() };
  readonly camera = { uCamPos: { value: new Vector3() }, uCamMat: { value: new Matrix4() } };
  marched = false;
  private readonly mat = passMaterial({ ...depthUniforms(), ...this.camera, uSunUv: this.sun, uNoise, ...sunVisUniforms() }, /* glsl */ `
    ${DEPTH_GLSL} ${SUN_VIS_GLSL} ${FOG_GLSL}
    uniform vec3 uCamPos, uSunUv; uniform mat4 uCamMat; uniform sampler2D uNoise;
    void main() {
      vec3 v = scenePos(vUv); float z = -v.z, len = length(v);
      vec3 rd = mat3(uCamMat) * (v / len);
      float t = z > uFar * 0.98 ? 1500.0 : len, T = min(t, 340.0);
      float j = ign(gl_FragCoord.xy), tr = 1.0, prev = 0.0;
      vec3 sum = vec3(0.0), sunL = fogSun(rd);
      bool shade = uTShadow > 0.5;
      for (int i = 0; i < FOG_STEPS; i++) {
        // Steps grow with distance: shafts near the car matter most.
        float k = (float(i) + 1.0) / float(FOG_STEPS), next = T * k * k, mid = mix(prev, next, 0.15 + 0.7 * j);
        vec3 p = uCamPos + rd * mid;
        float n = texture2D(uNoise, p.xz * 0.006 + uTime * vec2(0.0035, -0.002) + p.y * 0.01).a;
        float d = (uFog.x * exp(-max(p.y, 0.0) / uFog.y) * mix(0.35, 1.65, smoothstep(0.32, 0.68, n)) + uFog.z) * (next - prev);
        float vis = shade ? sunTap(p, 0.0) : 1.0, a = 1.0 - exp(-d);
        sum += tr * a * (uFogLight + sunL * vis);
        tr *= 1.0 - a; prev = next;
      }
      if (t > T) {
        float a = 1.0 - exp(-fogDepth(uCamPos + rd * T, rd, t - T));
        sum += tr * a * fogColor(rd); tr *= 1.0 - a;
      }
      // Beams around silhouettes: how much open sky lies between this pixel and the sun.
      if (uSunUv.z > 0.0) {
        vec2 step2 = (uSunUv.xy - vUv) / float(FOG_STEPS), q = vUv + step2 * j; float open = 0.0, w = 1.0, ws = 0.0;
        for (int i = 0; i < FOG_STEPS; i++) {
          if (q.x > 0.0 && q.y > 0.0 && q.x < 1.0 && q.y < 1.0) open += w * step(0.99995, texture2D(uDepth, q).x);
          ws += w; w *= 0.94; q += step2;
        }
        vec2 r = (uSunUv.xy - vUv) * vec2(uRes.x / uRes.y, 1.0);
        sum += uSunColor * uFogTint * vec3(1.0, 0.95, 0.84) * pow(open / ws, 2.2) * exp(-dot(r, r) * 3.4) * 0.050 * uSunUv.z * (1.0 - tr * 0.45);
      }
      gl_FragColor = vec4(sum, tr);
    }`, { defines: { FOG_STEPS: 16 } });

  configure(p: Preset) {
    this.marched = p.shafts && p.fogSteps > 0;
    this.mat.defines = { FOG_STEPS: Math.max(1, p.fogSteps) };
    this.mat.needsUpdate = true;
  }
  resize(w: number, h: number) { this.target.setSize(Math.max(1, w >> 1), Math.max(1, h >> 1)); }

  update(cam: PerspectiveCamera) {
    this.camera.uCamPos.value.copy(cam.position);
    this.camera.uCamMat.value.copy(cam.matrixWorld);
    const s = this.sun.value.copy(cam.position).addScaledVector(SUN_DIR, 1000).project(cam), facing = V.set(0, 0, -1).transformDirection(cam.matrixWorld).dot(SUN_DIR);
    const off = Math.max(Math.abs(s.x), Math.abs(s.y));
    s.set(s.x * 0.5 + 0.5, s.y * 0.5 + 0.5, facing > 0 ? Math.max(0, Math.min(1, (1.7 - off) / 0.7)) : 0);
  }
  render(pass: Pass) { pass(this.mat, this.target); }
}
const V = new Vector3();

/** Composite splice. uFogOn: 0 off, 1 closed form only, 2 marched. */
export const FOG_COMPOSITE = /* glsl */ `
  if (uFogOn > 1.5) {
    // Joint bilateral upsample: pick the half-res neighbours that lie at this pixel's depth.
    vec2 hr = uRes * 0.5, b = vUv * hr - 0.5, i = floor(b), f = b - i;
    float z = viewZ(vUv), ws = 1e-4; vec4 fog = vec4(0.0);
    for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) {
      vec2 o = vec2(x, y), uv = (i + o + 0.5) / hr;
      float w = mix(1.0 - f.x, f.x, o.x) * mix(1.0 - f.y, f.y, o.y) + 0.02;
      w *= 1.0 / (0.02 + abs(-scenePos(uv).z - z) / z);
      fog += texture2D(tFog, uv) * w; ws += w;
    }
    fog /= ws;
    col = col * fog.a + fog.rgb;
  } else if (uFogOn > 0.5) {
    vec3 v = scenePos(vUv), rd = mat3(uCamMat) * normalize(v);
    float a = 1.0 - exp(-fogDepth(uCamPos, rd, -v.z > uFar * 0.98 ? 1500.0 : length(v)));
    col = mix(col, fogColor(rd), a);
  }`;

/** The mirrored view and the direct path have no post passes, so surfaces fog themselves there. */
export const fogModule: SurfaceModule = {
  pars: FOG_GLSL,
  slots: {
    final: `if (uMirror + uDirect > 0.5 && uTFog > 0.5) {
      vec3 rd = -wView; float a = 1.0 - exp(-fogDepth(cameraPosition * vec3(1.0, uMirror > 0.5 ? -1.0 : 1.0, 1.0), rd, distance(cameraPosition, vWPos)));
      // Two looks at the sun along the way: haze in the shade of a cliff or tree stays dark.
      float open = 1.0;
      if (uTShadow > 0.5 && uMirror < 0.5) open = 0.5 * (sunTap(mix(cameraPosition, vWPos, 0.3), 0.0) + sunTap(mix(cameraPosition, vWPos, 0.72), 0.0));
      outgoingLight = mix(outgoingLight, uFogLight + fogSun(rd) * 0.75 * (0.18 + 0.82 * open), a);
    }`,
  },
};

SKY_HOOK.pars += FOG_GLSL;
SKY_HOOK.final += 'if (uDirect > 0.5 && uTFog > 0.5) c = mix(c, fogColor(d), 1.0 - exp(-fogDepth(cameraPosition, d, 1500.0)));';
WATER_HOOK.pars += FOG_GLSL;
WATER_HOOK.body += /* glsl */ `
  if (uDirect > 0.5 && uTFog > 0.5) {
    vec3 rd = vWPos - cameraPosition; float l = length(rd); rd /= l;
    col = mix(col, fogColor(rd), 1.0 - exp(-fogDepth(cameraPosition, rd, l)));
  }`;

PARTICLE_HOOK.pars += FOG_GLSL;
PARTICLE_HOOK.body += /* glsl */ `
  if (lit && uTFog > 0.5) {
    vec3 rd = vWPos - cameraPosition; float l = length(rd); rd /= l;
    float a = 1.0 - exp(-fogDepth(cameraPosition, rd, l));
    col = mix(col, uFogLight + fogSun(rd) * mix(0.3, 0.9, vLit), a);
  }`;
