import type { BufferGeometry } from 'three';
import { clamp } from '../core/math';
import type { Terrain } from './terrain';

const CELL = 1;

/** Rock geometry with its position in the world. `low` keeps only what stands near the ground (arch feet, not the span). */
export interface SolidSource { geometry: BufferGeometry; x: number; z: number; low?: boolean }

/**
 * Where rock really stands: the visible cliffs and mesas are rasterised from above into a grid, which then
 * stores the signed distance to the nearest face. Cars and the camera collide with exactly what is drawn.
 */
export class Solid {
  private readonly nx: number; private readonly nz: number;
  private readonly d: Float32Array;

  constructor(private readonly terrain: Terrain, sources: SolidSource[]) {
    const nx = (this.nx = ((terrain.nx - 1) * terrain.cell) / CELL + 1), nz = (this.nz = ((terrain.nz - 1) * terrain.cell) / CELL + 1);
    const top = new Float32Array(nx * nz).fill(-1e3);
    for (const s of sources) this.raster(top, s);
    const out = new Float32Array(nx * nz), inn = new Float32Array(nx * nz);
    for (let r = 0; r < nz; r++) for (let c = 0; c < nx; c++) {
      const k = r * nx + c, solid = top[k] > -900 && top[k] > terrain.height(terrain.x0 + c * CELL, terrain.z0 + r * CELL) + 0.9;
      out[k] = solid ? 0 : 1e3; inn[k] = solid ? 1e3 : 0;
    }
    this.spread(out); this.spread(inn);
    for (let k = 0; k < out.length; k++) out[k] = out[k] > 0 ? out[k] - 0.5 : 0.5 - inn[k];
    this.d = out;
  }

  private raster(top: Float32Array, s: SolidSource) {
    const { nx, nz, terrain } = this, P = s.geometry.attributes.position, I = s.geometry.index!, ox = s.x - terrain.x0, oz = s.z - terrain.z0;
    for (let t = 0; t < I.count; t += 3) {
      const a = I.getX(t), b = I.getX(t + 1), c = I.getX(t + 2);
      const ax = (P.getX(a) + ox) / CELL, az = (P.getZ(a) + oz) / CELL, bx = (P.getX(b) + ox) / CELL, bz = (P.getZ(b) + oz) / CELL, cx = (P.getX(c) + ox) / CELL, cz = (P.getZ(c) + oz) / CELL;
      const x0 = Math.max(0, Math.ceil(Math.min(ax, bx, cx))), x1 = Math.min(nx - 1, Math.floor(Math.max(ax, bx, cx)));
      const z0 = Math.max(0, Math.ceil(Math.min(az, bz, cz))), z1 = Math.min(nz - 1, Math.floor(Math.max(az, bz, cz)));
      const area = (bx - ax) * (cz - az) - (cx - ax) * (bz - az);
      if (x1 < x0 || z1 < z0 || Math.abs(area) < 1e-6) continue;
      const ay = P.getY(a), by = P.getY(b), cy = P.getY(c);
      if (s.low && Math.min(ay, by, cy) > terrain.height(s.x + P.getX(a), s.z + P.getZ(a)) + 3) continue;
      for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) {
        const u = ((x - ax) * (cz - az) - (cx - ax) * (z - az)) / area, v = ((bx - ax) * (z - az) - (x - ax) * (bz - az)) / area;
        if (u < -1e-3 || v < -1e-3 || u + v > 1.001) continue;
        const y = ay + (by - ay) * u + (cy - ay) * v, k = z * nx + x;
        if (y > top[k]) top[k] = y;
      }
    }
  }

  /** Two-pass chamfer distance. */
  private spread(d: Float32Array) {
    const { nx, nz } = this, D = Math.SQRT2 * CELL;
    for (let r = 1; r < nz - 1; r++) for (let c = 1; c < nx - 1; c++) {
      const k = r * nx + c;
      d[k] = Math.min(d[k], d[k - 1] + CELL, d[k - nx] + CELL, d[k - nx - 1] + D, d[k - nx + 1] + D);
    }
    for (let r = nz - 2; r > 0; r--) for (let c = nx - 2; c > 0; c--) {
      const k = r * nx + c;
      d[k] = Math.min(d[k], d[k + 1] + CELL, d[k + nx] + CELL, d[k + nx + 1] + D, d[k + nx - 1] + D);
    }
  }

  /** Metres to the nearest rock face, negative inside. */
  distance(x: number, z: number): number {
    const fx = clamp((x - this.terrain.x0) / CELL, 0, this.nx - 1.001), fz = clamp((z - this.terrain.z0) / CELL, 0, this.nz - 1.001);
    const c = Math.floor(fx), r = Math.floor(fz), u = fx - c, v = fz - r, i = r * this.nx + c, d = this.d;
    return (d[i] * (1 - u) + d[i + 1] * u) * (1 - v) + (d[i + this.nx] * (1 - u) + d[i + this.nx + 1] * u) * v;
  }
  /** Unit vector away from the rock. */
  normal(x: number, z: number, out: [number, number]) {
    const e = 1.2, a = this.distance(x + e, z) - this.distance(x - e, z), b = this.distance(x, z + e) - this.distance(x, z - e), l = Math.hypot(a, b) || 1;
    out[0] = a / l; out[1] = b / l;
    return out;
  }
}
