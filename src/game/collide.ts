import { clamp } from '../core/math';
import type { Car } from './car';

/** Two circles per car: cheap, and long cars still behave like long cars. */
function circles(c: Car, out: number[]) {
  const d = c.spec.half[0] - c.spec.half[1];
  out[0] = c.pos.x + c.fx * d; out[1] = c.pos.z + c.fz * d;
  out[2] = c.pos.x - c.fx * d; out[3] = c.pos.z - c.fz * d;
}
/** Anything round and heavy: boulders, sign posts, tyre stacks. */
export interface Obstacle { x: number; y: number; z: number; r: number; /** Long walls: no near-miss bonus. */ quiet?: boolean }
const A = [0, 0, 0, 0], B = [0, 0, 0, 0];

export class Collisions {
  private readonly cells = new Map<number, Obstacle[]>();
  private static readonly CELL = 12;
  private static key(x: number, z: number) { return Math.floor(x / 12) * 4096 + Math.floor(z / 12); }
  /** Near misses this step: called with the car and how close it was. */
  onNearMiss: (car: Car, what: 'car' | 'rock') => void = () => {};
  /** A car with a star touched another one. */
  onRam: (star: Car, other: Car) => void = () => {};
  private readonly cooldown = new Map<string, number>();
  private time = 0;

  constructor(rocks: readonly Obstacle[]) {
    for (const r of rocks) {
      const k = Collisions.key(r.x, r.z);
      (this.cells.get(k) ?? this.cells.set(k, []).get(k)!).push(r);
    }
  }

  reset() { this.cooldown.clear(); this.time = 0; }

  step(cars: readonly Car[], dt: number) {
    this.time += dt;
    for (let i = 0; i < cars.length; i++) {
      if (!cars[i].net) this.rocks(cars[i]);
      for (let j = i + 1; j < cars.length; j++) this.pair(cars[i], cars[j]);
    }
  }

  private near(car: Car, id: string, what: 'car' | 'rock', gap: number, relSpeed: number) {
    const key = car.index + ':' + id;
    if (gap < 0.12) { this.cooldown.set(key, this.time + 3); return; }
    if (gap > 1.15 || relSpeed < 9 || (this.cooldown.get(key) ?? -1) > this.time) return;
    this.cooldown.set(key, this.time + 3);
    this.onNearMiss(car, what);
  }

  private pair(a: Car, b: Car) {
    const dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z;
    if (dx * dx + dz * dz > 60 || Math.abs(a.pos.y - b.pos.y) > 1.9) return;
    circles(a, A); circles(b, B);
    const ra = a.spec.half[1], rb = b.spec.half[1];
    let best = Infinity;
    for (let p = 0; p < 4; p += 2) for (let q = 0; q < 4; q += 2) {
      const ex = B[q] - A[p], ez = B[q + 1] - A[p + 1], d = Math.hypot(ex, ez) || 1e-3, gap = d - ra - rb;
      best = Math.min(best, gap);
      if (gap >= 0) continue;
      const nx = ex / d, nz = ez / d, ma = a.net ? 1e5 : a.spec.mass * (a.star > 0 ? 6 : 1), mb = b.net ? 1e5 : b.spec.mass * (b.star > 0 ? 6 : 1), inv = 1 / (ma + mb);
      a.pos.x += nx * gap * mb * inv; a.pos.z += nz * gap * mb * inv;
      b.pos.x -= nx * gap * ma * inv; b.pos.z -= nz * gap * ma * inv;
      const rv = (b.vel.x - a.vel.x) * nx + (b.vel.z - a.vel.z) * nz;
      if (rv < 0) {
        const j = (-(1 + 0.35) * rv) * inv;
        a.vel.x -= nx * j * mb; a.vel.z -= nz * j * mb;
        b.vel.x += nx * j * ma; b.vel.z += nz * j * ma;
        // Hits away from the centre turn the cars.
        const sa = p === 0 ? 1 : -1, sb = q === 0 ? 1 : -1;
        const ta = nx * a.fz - nz * a.fx, tb = nx * b.fz - nz * b.fx;
        a.yawRate -= clamp(sa * ta * j * mb * 0.07, -0.8, 0.8);
        b.yawRate += clamp(sb * tb * j * ma * 0.07, -0.8, 0.8);
        const hit = clamp(-rv / 14, 0, 1);
        if (hit > 0.06) { a.events.bump = Math.max(a.events.bump, hit); b.events.bump = Math.max(b.events.bump, hit); }
      }
    }
    if (best < 0.25 && a.star > 0 !== b.star > 0) { const [s, o] = a.star > 0 ? [a, b] : [b, a]; if (o.spin <= 0 && o.safe <= 0) { if (o.net || o.hit()) this.onRam(s, o); } }
    const rel = Math.hypot(a.vel.x - b.vel.x, a.vel.z - b.vel.z);
    const id = 'c' + a.index + b.index;
    this.near(a, id, 'car', best, a.speed > 22 ? rel + 3 : 0);
    this.near(b, id, 'car', best, b.speed > 22 ? rel + 3 : 0);
  }

  private rocks(c: Car) {
    circles(c, A);
    const R = c.spec.half[1];
    for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) {
      const cell = this.cells.get(Collisions.key(c.pos.x + u * Collisions.CELL, c.pos.z + v * Collisions.CELL));
      if (!cell) continue;
      for (const r of cell) {
        if (c.pos.y > r.y + r.r * 1.1) continue;
        let best = Infinity;
        for (let p = 0; p < 4; p += 2) {
          const ex = A[p] - r.x, ez = A[p + 1] - r.z, d = Math.hypot(ex, ez) || 1e-3, gap = d - r.r * 0.9 - R;
          best = Math.min(best, gap);
          if (gap >= 0) continue;
          const nx = ex / d, nz = ez / d;
          c.pos.x -= nx * gap; c.pos.z -= nz * gap;
          const vn = c.vel.x * nx + c.vel.z * nz;
          if (vn < 0) {
            c.vel.x -= nx * vn * 1.35; c.vel.z -= nz * vn * 1.35;
            const t = nx * c.fz - nz * c.fx;
            c.yawRate += clamp((p === 0 ? 1 : -1) * t * -vn * 0.07, -1.4, 1.4);
            c.vel.y += Math.min(2.5, -vn * 0.09);
            c.events.bump = Math.max(c.events.bump, clamp(-vn / 16, 0, 1));
          }
        }
        if (!r.quiet) this.near(c, 'r' + r.x, 'rock', best, c.speed > 20 ? c.speed : 0);
      }
    }
  }
}
