import { InstancedMesh, Matrix4, Quaternion, Vector3, type Material } from 'three';
import { Builder, finish } from '../vehicles/kit';
import { rng } from '../core/math';
import type { Terrain } from '../world/terrain';

const COUNT = 9, M = new Matrix4(), Q = new Quaternion(), P = new Vector3(), S = new Vector3(), AXIS = new Vector3();
const WIND = new Vector3(4.6, 0, -2.6);

/** Dry bushes bowling over the desert in front of the wind. */
export class Tumbleweeds {
  readonly mesh: InstancedMesh;
  private readonly items = Array.from({ length: COUNT }, () => ({ x: 0, z: 0, roll: Math.random() * 6, size: 0.45 + Math.random() * 0.4, phase: Math.random() * 6, live: false }));
  constructor(mat: Material, private readonly terrain: Terrain) {
    const b = new Builder(), R = rng(9), twig = finish(0x9a7a48, 0, 0.95), dark = finish(0x6f5430, 0, 0.95);
    for (let i = 0; i < 26; i++) {
      // Short chords of a ball make a tangle.
      const p = () => { const a = R() * 6.283, y = R() * 2 - 1, r = Math.sqrt(1 - y * y); return [Math.cos(a) * r, y, Math.sin(a) * r] as [number, number, number]; };
      b.bar(i % 2 ? twig : dark, p(), p(), 0.022, 3);
    }
    this.mesh = new InstancedMesh(b.build(), mat, COUNT);
    this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false;
  }
  update(eye: Vector3, ahead: Vector3, dt: number, time: number) {
    AXIS.set(WIND.z, 0, -WIND.x).normalize();
    this.items.forEach((t, i) => {
      const gust = 0.6 + 0.5 * Math.sin(time * 0.7 + t.phase), dx = t.x - eye.x, dz = t.z - eye.z;
      if (!t.live || dx * dx + dz * dz > 120 * 120) {
        // Back in somewhere ahead, upwind, so they cross the view.
        const d = 35 + Math.random() * 70, side = (Math.random() - 0.7) * 80;
        t.x = eye.x + ahead.x * d - WIND.x * 6 + ahead.z * side; t.z = eye.z + ahead.z * d - WIND.z * 6 - ahead.x * side; t.live = true;
      }
      t.x += WIND.x * gust * dt; t.z += WIND.z * gust * dt; t.roll += (gust * 5.3 * dt) / t.size;
      const hop = Math.abs(Math.sin(t.roll * 0.5 + t.phase)) * 0.35 * gust;
      this.mesh.setMatrixAt(i, M.compose(P.set(t.x, this.terrain.height(t.x, t.z) + t.size * 0.9 + hop, t.z), Q.setFromAxisAngle(AXIS, -t.roll), S.setScalar(t.size)));
    });
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
