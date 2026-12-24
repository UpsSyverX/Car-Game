import { Vector3, type Material } from 'three';
import type { Car } from '../game/car';
import type { Terrain } from '../world/terrain';
import { Particles, Puff } from './particles';
import { Skids } from './skids';

const V = new Vector3(), D = new Vector3();
const rnd = (a: number) => (Math.random() - 0.5) * 2 * a;

/** Turns car state into dust, ruts, spray, smoke and sparks. */
export class Effects {
  readonly particles = new Particles();
  readonly skids = new Skids();
  private readonly due = new Map<number, number>();

  private readonly paved: boolean; private readonly muddy: boolean;
  /** `biome` as in maps.ts: asphalt gives no dust, only tyre smoke; the swamp throws mud instead. */
  constructor(private readonly terrain: Terrain, biome = 0) { this.paved = biome === 3; this.muddy = biome === 2; this.particles.breeze.value = this.muddy ? 0.1 : 1; }

  update(cars: readonly Car[], eye: Vector3, dt: number) {
    for (const c of cars) {
      const far = c.pos.distanceToSquared(eye) > 170 * 170;
      const W = c.spec.wheels;
      const slide = Math.min(1, Math.abs(c.slip) * 2.2), ground = c.grounded > 1;
      // Dust from the rear wheels, about one puff per 1.3 m of travel.
      const clean = this.paved && Math.abs(c.track.lat) < 8.5;
      let budget = (this.due.get(c.index) ?? 0) + (ground && !far ? dt * (c.speed * (clean ? 0.02 : c.index ? 0.85 : 0.55) + slide * 26 + (c.braking ? 14 : 0)) : 0);
      while (budget >= 1) {
        budget--;
        const w = W[W.length - 1 - (Math.random() < 0.5 ? 0 : 1)];
        V.set(w.x + rnd(0.2), 0.12, w.z - 0.3).applyQuaternion(c.quat).add(c.pos);
        const k = Math.min(1, c.speed / 40);
        if (c.wet > 0.3) {
          this.particles.spawn(Puff.Spray, V.x, V.y, V.z, c.vel.x * 0.45 + rnd(3), 2 + Math.random() * 5 * k, c.vel.z * 0.45 + rnd(3), 0.35 + Math.random() * 0.45, 0.07, 0.34);
          this.particles.spawn(Puff.Spray, V.x, V.y, V.z, c.vel.x * 0.3 + rnd(4), 1 + Math.random() * 6 * k, c.vel.z * 0.3 + rnd(4), 0.3 + Math.random() * 0.5, 0.05, 0.2);
        } else if (this.muddy) {
          for (let n = 0; n < 2; n++) this.particles.spawn(Puff.Mud, V.x, V.y, V.z, c.vel.x * 0.4 + rnd(2.2), 1.5 + Math.random() * 4.5 * k, c.vel.z * 0.4 + rnd(2.2), 0.35 + Math.random() * 0.45, 0.028 + Math.random() * 0.035, 0.02);
          if (Math.random() < 0.3) this.particles.spawn(Puff.Spray, V.x, V.y, V.z, c.vel.x * 0.35 + rnd(2), 0.8 + Math.random() * 2 * k, c.vel.z * 0.35 + rnd(2), 0.25 + Math.random() * 0.3, 0.06, 0.4);
        } else {
          const s = 0.5 + k * 0.7 + slide * 0.7;
          this.particles.spawn(Puff.Dust, V.x, V.y + 0.1, V.z, c.vel.x * 0.24 + rnd(1.6), 0.7 + Math.random() * 1.5, c.vel.z * 0.24 + rnd(1.6), 0.9 + Math.random() * 1.3 + slide * 0.5, 0.2, 0.75 + s * (0.7 + 0.8 * Math.random()));
        }
      }
      if (c.star > 0 && dt && Math.random() < dt * 30) this.sparks(c, 1);
      this.due.set(c.index, budget);

      W.forEach((w, i) => {
        const cut = ground && c.wet < 0.3 && c.speed > 7 && Math.abs(c.pos.y - this.terrain.height(c.pos.x, c.pos.z)) < 0.4 ? Math.max(slide * (w.z < 0 ? 1 : 0.4) - 0.22, c.braking ? 0.35 : 0, c.controls.drift ? 0.4 : 0) : 0;
        if (cut <= 0 || far) { this.skids.mark(c.index * 8 + i, 0, 0, 0, 0, 0, 0, 0); return; }
        V.set(w.x, 0, w.z).applyQuaternion(c.quat).add(c.pos);
        this.skids.mark(c.index * 8 + i, V.x, this.terrain.height(V.x, V.z) + 0.03, V.z, c.vel.x, c.vel.z, w.w * 0.42, Math.min(1, cut));
      });

      if (!far) for (const e of c.spec.exhausts) {
        const p = c.boosting ? dt * 55 : dt * (c.controls.throttle > 0 ? 7 : 2);
        if (Math.random() > p) continue;
        V.set(...e.p).applyQuaternion(c.quat).add(c.pos);
        D.set(...e.d).applyQuaternion(c.quat).multiplyScalar(c.boosting ? 9 : 2);
        if (c.boosting) this.particles.spawn(Puff.Fire, V.x, V.y, V.z, c.vel.x * 0.82 + D.x + rnd(0.8), c.vel.y + D.y + rnd(0.6), c.vel.z * 0.82 + D.z + rnd(0.8), 0.13 + Math.random() * 0.16, 0.13, 0.03);
        else this.particles.spawn(Puff.Smoke, V.x, V.y, V.z, c.vel.x * 0.5 + D.x, D.y + 0.5, c.vel.z * 0.5 + D.z, 0.35 + Math.random() * 0.4, 0.05, 0.36);
      }
    }
  }

  /** Embers around a car with star power. */
  sparks(c: Car, n: number) { for (let i = 0; i < n; i++) this.particles.spawn(Puff.Spark, c.pos.x + rnd(1.2), c.pos.y + 0.7 + rnd(0.6), c.pos.z + rnd(1.6), c.vel.x * 0.6 + rnd(2.5), 1 + Math.random() * 4, c.vel.z * 0.6 + rnd(2.5), 0.35 + Math.random() * 0.5, 0.05, 0.01); }
  /** Coloured splinters of a cube. */
  glitter(x: number, y: number, z: number, vx: number, vz: number, n: number, spread = 5) {
    for (let i = 0; i < n; i++) this.particles.spawn(Puff.Glitter, x + rnd(0.7), y + rnd(0.6), z + rnd(0.7), vx + rnd(spread), 1.5 + Math.random() * 5, vz + rnd(spread), 0.45 + Math.random() * 0.5, 0.17 + Math.random() * 0.12, 0.05);
  }
  burst(c: Car, strength: number) {
    for (let i = 0; i < 6 + strength * 18; i++)
      this.particles.spawn(Puff.Spark, c.pos.x + c.fx * 1.6 + rnd(0.8), c.pos.y + 0.6 + rnd(0.3), c.pos.z + c.fz * 1.6 + rnd(0.8), c.vel.x * 0.6 + rnd(6), 2 + Math.random() * 5, c.vel.z * 0.6 + rnd(6), 0.25 + Math.random() * 0.4, 0.045, 0.01);
    this.cloud(c, 0.4 + strength);
  }
  cloud(c: Car, strength: number) {
    if (this.muddy) { this.splash(c, strength * 0.4); return; }
    for (let i = 0; i < 5 + strength * 12; i++)
      this.particles.spawn(Puff.Dust, c.pos.x + rnd(1.3), c.pos.y + 0.2, c.pos.z + rnd(1.8), c.vel.x * 0.4 + rnd(3.4), 0.6 + Math.random() * 1.8, c.vel.z * 0.4 + rnd(3.4), 0.9 + Math.random(), 0.4, 1.6 + Math.random() * strength);
  }
  splash(c: Car, strength: number) {
    for (let i = 0; i < 24 + strength * 50; i++) {
      const k = Math.random() < 0.5 ? -1 : 1;
      this.particles.spawn(Puff.Spray, c.pos.x + c.fz * k * 0.9, c.pos.y + 0.1, c.pos.z - c.fx * k * 0.9, c.vel.x * 0.6 + c.fz * k * (2 + Math.random() * 5), 2 + Math.random() * 7 * strength, c.vel.z * 0.6 - c.fx * k * (2 + Math.random() * 5), 0.4 + Math.random() * 0.6, 0.08, 0.42);
    }
  }
  dispose() { for (const m of [this.particles.mesh, this.skids.mesh]) { m.removeFromParent(); m.geometry.dispose(); (m.material as Material).dispose(); } }
  clear() { this.particles.clear(); this.skids.clear(); this.due.clear(); }
}
