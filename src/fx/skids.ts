import { BufferAttribute, BufferGeometry, DynamicDrawUsage, Mesh, ShaderMaterial } from 'three';
import { COMMON_GLSL, commonUniforms, U } from '../gfx/tech';

/** Ruts left by sliding tyres: a ring buffer of ground quads that fade with age. */
export class Skids {
  readonly mesh: Mesh;
  private readonly pos: Float32Array; private readonly info: Float32Array;
  private readonly aPos: BufferAttribute; private readonly aInfo: BufferAttribute;
  private head = 0;
  private readonly last = new Map<number, [number, number, number, number, number, number]>();

  constructor(private readonly size = 900) {
    this.pos = new Float32Array(size * 12); this.info = new Float32Array(size * 12);
    this.info.fill(-99);
    const g = new BufferGeometry(), idx = new Uint16Array(size * 6);
    for (let i = 0; i < size; i++) idx.set([0, 1, 2, 2, 1, 3].map((k) => i * 4 + k), i * 6);
    this.aPos = new BufferAttribute(this.pos, 3).setUsage(DynamicDrawUsage);
    this.aInfo = new BufferAttribute(this.info, 3).setUsage(DynamicDrawUsage);
    g.setAttribute('position', this.aPos);
    g.setAttribute('aInfo', this.aInfo);
    g.setIndex(new BufferAttribute(idx, 1));
    this.mesh = new Mesh(g, new ShaderMaterial({
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
      uniforms: commonUniforms(),
      vertexShader: 'attribute vec3 aInfo; varying vec3 vI; void main() { vI = aInfo; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
        ${COMMON_GLSL} varying vec3 vI;
        void main() {
          float a = clamp(1.0 - (uTime - vI.x) / 14.0, 0.0, 1.0) * vI.z;
          if (uTNoise > 0.5) a *= smoothstep(1.0, 0.55, abs(vI.y));
          gl_FragColor = vec4(uTRough > 0.5 ? vec3(0.055, 0.025, 0.014) : vec3(0.42, 0.21, 0.12), a * 0.6);
        }`,
    }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 15;
  }

  /** Extend the rut of one wheel to a new ground point; strength 0 lifts the pen. */
  mark(id: number, x: number, y: number, z: number, dx: number, dz: number, width: number, strength: number) {
    if (strength <= 0) { this.last.delete(id); return; }
    const l = Math.hypot(dx, dz) || 1, sx = (dz / l) * width, sz = (-dx / l) * width, now: [number, number, number, number, number, number] = [x - sx, y, z - sz, x + sx, z + sz, strength];
    const p = this.last.get(id);
    if (!p) { this.last.set(id, now); return; }
    const d = Math.hypot(x - (p[0] + p[3]) / 2, z - (p[2] + p[4]) / 2);
    if (d < 0.45) return;
    this.last.set(id, now);
    if (d > 4) return;
    const i = this.head, k = i * 12, t = U.uTime.value;
    this.pos.set([p[0], p[1], p[2], p[3], p[1], p[4], now[0], y, now[2], now[3], y, now[4]], k);
    this.info.set([t, -1, p[5], t, 1, p[5], t, -1, strength, t, 1, strength], k);
    for (const a of [this.aPos, this.aInfo]) { a.addUpdateRange(k, 12); a.needsUpdate = true; }
    this.head = (i + 1) % this.size;
  }
  afterRender() { this.aPos.clearUpdateRanges(); this.aInfo.clearUpdateRanges(); }
  clear() { this.info.fill(-99); this.aInfo.clearUpdateRanges(); this.aInfo.needsUpdate = true; this.last.clear(); }
}
