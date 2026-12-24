import { DynamicDrawUsage, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, PlaneGeometry, ShaderMaterial, CustomBlending, OneFactor, OneMinusSrcAlphaFactor, type IUniform } from 'three';
import { COMMON_GLSL, commonUniforms, U } from '../gfx/tech';

export const PARTICLE_HOOK: { vertPars: string; vert: string; pars: string; body: string; uniforms: Record<string, IUniform> } = { vertPars: '', vert: '', pars: '', body: '', uniforms: {} };
export const enum Puff { Dust = 0, Smoke = 1, Fire = 2, Spray = 3, Spark = 4, Mud = 5, Glitter = 6 }

/**
 * Fixed pool of GPU-simulated billboards. Spawning writes one slot of a ring buffer; the vertex shader
 * integrates motion from the birth time, so living particles cost no CPU.
 */
export class Particles {
  readonly mesh: Mesh;
  private readonly a: Float32Array; private readonly b: Float32Array; private readonly c: Float32Array;
  private readonly attrs: InstancedBufferAttribute[];
  private readonly geo = new InstancedBufferGeometry();
  private head = 0;
  private from = -1;
  private wrote = 0;
  /** Share of requested particles that is really spawned; set by the quality preset. */
  density = 1;
  /** Wind that carries dust off; still air in the swamp. */
  readonly breeze = { value: 1 };
  /** Slots in use; fewer on phones, so fewer instances are drawn. */
  set limit(n: number) { n = Math.min(n, this.size); if (n === this.geo.instanceCount) return; this.geo.instanceCount = n; this.head = 0; this.clear(); }

  constructor(readonly size = 3000) {
    const quad = new PlaneGeometry(2, 2);
    this.geo.setAttribute('position', quad.attributes.position);
    this.geo.setIndex(quad.index);
    const make = (name: string) => {
      const at = new InstancedBufferAttribute(new Float32Array(size * 4), 4).setUsage(DynamicDrawUsage);
      this.geo.setAttribute(name, at);
      return at as InstancedBufferAttribute;
    };
    this.attrs = [make('aPos'), make('aVel'), make('aLook')];
    [this.a, this.b, this.c] = this.attrs.map((x) => x.array as Float32Array);
    for (let i = 0; i < size; i++) this.a[i * 4 + 3] = -99;
    this.geo.instanceCount = size;
    const mat = new ShaderMaterial({
      transparent: true, depthTest: false, depthWrite: false,
      blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
      uniforms: { ...commonUniforms(), uBreeze: this.breeze, uDepth: U.uDepth, uRes: U.uRes, uNear: U.uNear, uFar: U.uFar, ...PARTICLE_HOOK.uniforms },
      vertexShader: /* glsl */ `
        ${COMMON_GLSL}
        uniform float uBreeze;
        attribute vec4 aPos, aVel, aLook; // xyz+birth, velocity+life, size0, size1, type, seed
        varying vec2 vUv; varying float vAge, vType, vSeed, vZ; varying vec3 vWPos; varying float vLit, vRise;
        ${PARTICLE_HOOK.vertPars}
        void main() {
          vLit = 1.0;
          float t = uTime - aPos.w, k = t / max(aVel.w, 0.001);
          vAge = k; vType = aLook.z; vSeed = aLook.w; vUv = position.xy; vZ = 0.0; vRise = 1.0; vWPos = aPos.xyz;
          if (k < 0.0 || k >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
          bool fire = vType > 1.5 && vType < 2.5, wet = vType > 2.5;
          float drag = fire ? 5.0 : wet ? 0.5 : 2.1;
          vec3 p = aPos.xyz + aVel.xyz * (1.0 - exp(-drag * t)) / drag;
          p.y += wet ? -7.0 * t * t : fire ? 0.6 * t : 0.32 * t;
          if (!wet) p += vec3(1.5, 0.0, -0.8) * uBreeze * t * (fire ? 0.2 : 1.0);
          ${PARTICLE_HOOK.vert}
          vec4 v = viewMatrix * vec4(p, 1.0);
          float size = mix(aLook.x, aLook.y, wet ? k : sqrt(k));
          float r = vSeed * 6.28 + (vSeed - 0.5) * t * 1.4;
          vec2 q = mat2(cos(r), sin(r), -sin(r), cos(r)) * position.xy;
          v.xy += q * size;
          vZ = -v.z; vWPos = p + vec3(q * size, 0.0) * mat3(viewMatrix);
          vRise = vWPos.y - aPos.y;
          gl_Position = projectionMatrix * v;
        }`,
      fragmentShader: /* glsl */ `
        ${COMMON_GLSL}
        #include <packing>
        uniform sampler2D uDepth; uniform vec2 uRes; uniform float uNear, uFar;
        varying vec2 vUv; varying float vAge, vType, vSeed, vZ, vLit, vRise; varying vec3 vWPos;
        ${PARTICLE_HOOK.pars}
        void main() {
          float d = length(vUv);
          if (d > 1.0) discard;
          float scene = -perspectiveDepthToViewZ(texture2D(uDepth, gl_FragCoord.xy / uRes).x, uNear, uFar);
          if (uDirect < 0.5 && scene < vZ - 0.02) discard;
          // Without a depth texture the height above where the puff was born stands in for the distance to the ground.
          float soft = (uDirect > 0.5 ? (vType > 2.5 ? 1.0 : smoothstep(0.0, 0.6, vRise)) : clamp((scene - vZ) / 0.7, 0.0, 1.0)) * smoothstep(3.0, 9.0, vZ);
          bool smoke = vType > 0.5 && vType < 1.5, fire = vType > 1.5 && vType < 2.5, spray = vType > 2.5 && vType < 3.5, spark = vType > 3.5 && vType < 4.5, mud = vType > 4.5 && vType < 5.5, glitter = vType > 5.5;
          vec3 col = vec3(0.86, 0.56, 0.34);
          if (smoke) col = vec3(0.24, 0.20, 0.19);
          if (spray) col = vec3(0.75, 0.88, 0.9);
          // Flat look: solid discs that shrink away.
          float alpha = step(d, 1.0 - vAge * vAge) * 0.42 * (1.0 - vAge);
          if (mud) { col = uDust[0] * 1.3; alpha = step(d, 0.9); }
          if (glitter) { col = 0.5 + 0.5 * cos(6.2832 * (vSeed + vec3(0.0, 0.33, 0.67))); col *= col * 1.5; vec2 g = abs(vUv); alpha = step(pow(g.x, 0.6) + pow(g.y, 0.6), 0.9) * step(vAge, 0.92); }
          if (spray) alpha *= 1.6;
          if (fire || spark) { col = mix(vec3(1.0, 0.8, 0.2), vec3(0.95, 0.25, 0.05), step(0.35, vAge)); alpha = step(d, 1.0 - vAge); }
          // With bloom, sparks and fire are light: they add up softly instead of covering what is behind.
          if (uTBloom > 0.5 && fire) { col = mix(vec3(1.0, 0.30, 0.05), vec3(1.0, 0.10, 0.01), vAge) * 1.3; alpha = pow(1.0 - d, 1.5) * (1.0 - vAge); }
          if (uTBloom > 0.5 && spark) col = vec3(9.0, 3.2, 0.6);
          bool lit = !fire && !spark && !glitter;
          ${PARTICLE_HOOK.body}
          alpha *= lit ? soft : 1.0;
          gl_FragColor = vec4(col * alpha, lit || glitter ? alpha : (uTBloom > 0.5 ? 0.0 : alpha));
        }`,
    });
    this.mesh = new Mesh(this.geo, mat);
    this.mesh.frustumCulled = false;
  }

  spawn(type: Puff, x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, s0: number, s1: number) {
    if (this.density < 1 && Math.random() > this.density) return;
    const i = this.head, k = i * 4;
    this.a[k] = x; this.a[k + 1] = y; this.a[k + 2] = z; this.a[k + 3] = U.uTime.value;
    this.b[k] = vx; this.b[k + 1] = vy; this.b[k + 2] = vz; this.b[k + 3] = life;
    this.c[k] = s0; this.c[k + 1] = s1; this.c[k + 2] = type; this.c[k + 3] = Math.random();
    if (this.from < 0) this.from = i;
    this.wrote++;
    this.head = (i + 1) % this.geo.instanceCount;
  }

  /** Upload only the slots written since the last frame. */
  flush() {
    if (this.from < 0) return;
    const size = this.geo.instanceCount, n = Math.min(this.wrote, size), end = this.from + n;
    for (const at of this.attrs) {
      at.clearUpdateRanges();
      at.addUpdateRange(this.from * 4, (Math.min(end, size) - this.from) * 4);
      if (end > size) at.addUpdateRange(0, (end - size) * 4);
      at.needsUpdate = true;
    }
    this.from = -1; this.wrote = 0;
  }

  clear() {
    for (let i = 0; i < this.size; i++) this.a[i * 4 + 3] = -99;
    this.from = 0; this.wrote = this.size;
  }
}
