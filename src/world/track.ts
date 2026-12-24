import { CatmullRomCurve3, Vector3 } from 'three';
import type { MapDef } from './maps';
import { clamp, knots, mod, noise1, noise2, rng, smoothstep } from '../core/math';

/** Free ground between the edge of the road and the foot of the cliffs, metres. */
export const SHOULDER = 7;
export interface WaterPatch { s: number; lat: number; halfLen: number; halfWid: number }

export interface TrackPos {
  /** Sample index, also usable as the hint for the next projection. */
  i: number;
  /** Distance along the lap in metres. */
  s: number;
  /** Signed distance from the centreline, positive to the driver's right. */
  lat: number;
}

/** Highest corner acceleration the racing line speeds assume, m/s^2. */
const LINE_GRIP = 27;
const LINE_BRAKE = 19;

export class Track {
  readonly n: number;
  readonly ds: number;
  readonly length: number;
  readonly x: Float32Array; readonly y: Float32Array; readonly z: Float32Array;
  /** Unit tangent. The right-hand normal is (-tz, tx). */
  readonly tx: Float32Array; readonly tz: Float32Array;
  readonly wL: Float32Array; readonly wR: Float32Array;
  readonly hL: Float32Array; readonly hR: Float32Array;
  /** Racing line offset and the speed it allows. */
  readonly line: Float32Array; readonly speed: Float32Array;
  readonly curv: Float32Array;
  readonly water: WaterPatch[];
  /** Centre and half size of the ground plan. */
  readonly bounds: { cx: number; cz: number; hx: number; hz: number };
  readonly archS: number | null;

  constructor(readonly def: MapDef) {
    const curve = new CatmullRomCurve3(def.control.map(([x, z]) => new Vector3(x, 0, z)), true, 'centripetal');
    const n = (this.n = Math.round(curve.getLength()));
    const pts = curve.getSpacedPoints(n).slice(0, n);
    let X = Float64Array.from(pts, (p) => p.x), Z = Float64Array.from(pts, (p) => p.z);
    // Relax the spline so curvature changes gradually.
    for (let k = 0; k < def.relax; k++) {
      const A = new Float64Array(n), B = new Float64Array(n);
      for (let i = 0; i < n; i++) {
        const a = (i + n - 1) % n, b = (i + 1) % n;
        A[i] = X[i] * 0.5 + (X[a] + X[b]) * 0.25;
        B[i] = Z[i] * 0.5 + (Z[a] + Z[b]) * 0.25;
      }
      X = A; Z = B;
    }
    const f = () => new Float32Array(n);
    this.x = Float32Array.from(X); this.z = Float32Array.from(Z);
    this.y = f(); this.tx = f(); this.tz = f();
    this.wL = f(); this.wR = f(); this.hL = f(); this.hR = f();
    this.line = f(); this.speed = f(); this.curv = f();

    let len = 0;
    for (let i = 0; i < n; i++) {
      const a = (i + n - 1) % n, b = (i + 1) % n;
      const dx = X[b] - X[a], dz = Z[b] - Z[a], l = Math.hypot(dx, dz);
      this.tx[i] = dx / l; this.tz[i] = dz / l;
      len += Math.hypot(X[b] - X[i], Z[b] - Z[i]);
    }
    this.length = len;
    this.ds = len / n;

    for (let i = 0; i < n; i++) {
      const t = i / n, s = i * this.ds;
      this.y[i] = knots(def.elevation, t);
      // Noise is evaluated on a circle so that it closes on itself.
      const c = Math.cos(t * Math.PI * 2) * 14, d = Math.sin(t * Math.PI * 2) * 14;
      const w = knots(def.width, t);
      const vary = def.biome === 3 ? 0 : 2.2;
      this.wL[i] = w + noise2(c + 9, d) * vary;
      this.wR[i] = w + noise2(c, d + 40) * vary;
      this.hL[i] = (def.cliffL ? knots(def.cliffL, t) : -20) * (1 + 0.22 * noise2(c * 2 + 3, d * 2));
      this.hR[i] = (def.cliffR ? knots(def.cliffR, t) : -20) * (1 + 0.22 * noise2(c * 2, d * 2 + 70));
      const j = (i + 6) % n, h = (i + n - 6) % n;
      const cross = this.tx[h] * this.tz[j] - this.tz[h] * this.tx[j];
      this.curv[i] = Math.asin(clamp(cross, -1, 1)) / (12 * this.ds);
      void s;
    }
    // Crests to jump from, on the open side of the lap.
    for (const [at, rise, half] of def.crests) {
      const c = Math.round(at * n);
      for (let k = -30; k <= 30; k++) {
        const v = k < 0 ? smoothstep(-half * 1.7, 0, k) : 1 - smoothstep(0, half, k);
        this.y[mod(c + k, n)] += rise * v;
      }
    }
    const lo = (a: Float32Array) => a.reduce((p, q) => Math.min(p, q)), hi = (a: Float32Array) => a.reduce((p, q) => Math.max(p, q));
    const [x0, x1, z0, z1] = [lo(this.x), hi(this.x), lo(this.z), hi(this.z)];
    this.bounds = { cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, hx: (x1 - x0) / 2, hz: (z1 - z0) / 2 };
    this.water = def.water.map(([at, lat, halfLen, halfWid]) => ({ s: at * len, lat, halfLen, halfWid }));
    this.archS = def.arch === undefined ? null : def.arch * len;
    this.buildLine();
  }

  private buildLine() {
    const { n, line } = this;
    const step = 6, m = Math.floor(n / step);
    const o = new Float64Array(m);
    const ix = (k: number) => Math.round((mod(k, m) / m) * n) % n;
    const px = (k: number) => this.x[ix(k)] - this.tz[ix(k)] * o[mod(k, m)];
    const pz = (k: number) => this.z[ix(k)] + this.tx[ix(k)] * o[mod(k, m)];
    for (let it = 0; it < 900; it++) {
      for (let k = 0; k < m; k++) {
        const i = ix(k);
        const mx = (px(k - 1) + px(k + 1)) / 2 - this.x[i], mz = (pz(k - 1) + pz(k + 1)) / 2 - this.z[i];
        const want = -mx * this.tz[i] + mz * this.tx[i];
        o[k] = clamp(o[k] + (want - o[k]) * 0.9, -this.def.line, this.def.line);
      }
    }
    for (let i = 0; i < n; i++) {
      const f = (i / n) * m, k = Math.floor(f), t = f - k;
      line[i] = o[k % m] * (1 - t) + o[(k + 1) % m] * t;
    }
    // Speed limit from the curvature of the line, then a backwards braking pass.
    const g = 9;
    for (let i = 0; i < n; i++) {
      const p = (j: number) => {
        const q = mod(j, n);
        return [this.x[q] - this.tz[q] * line[q], this.z[q] + this.tx[q] * line[q]];
      };
      const [ax, az] = p(i - g), [bx, bz] = p(i), [cx, cz] = p(i + g);
      const a1 = Math.atan2(bx - ax, bz - az), a2 = Math.atan2(cx - bx, cz - bz);
      let da = a2 - a1;
      if (da > Math.PI) da -= Math.PI * 2;
      if (da < -Math.PI) da += Math.PI * 2;
      const k = Math.abs(da) / (g * this.ds);
      this.speed[i] = Math.min(90, Math.sqrt((LINE_GRIP * Math.min(1.1, 0.4 + 0.6 * this.def.grip)) / Math.max(k, 1e-4)));
    }
    for (let pass = 0; pass < 2; pass++)
      for (let i = n - 1; i >= 0; i--) {
        const v = this.speed[(i + 1) % n];
        this.speed[i] = Math.min(this.speed[i], Math.sqrt(v * v + 2 * LINE_BRAKE * this.ds));
      }
  }

  /** Project a world position onto the centreline. Without a usable hint the whole lap is searched. */
  project(x: number, z: number, hint: number, out: TrackPos): TrackPos {
    const { n } = this;
    let best = Infinity, bi = 0;
    if (hint >= 0) {
      for (let k = -12; k <= 12; k++) {
        const i = mod(hint + k, n), dx = x - this.x[i], dz = z - this.z[i], d = dx * dx + dz * dz;
        if (d < best) { best = d; bi = i; }
      }
    } else {
      for (let i = 0; i < n; i++) {
        const dx = x - this.x[i], dz = z - this.z[i], d = dx * dx + dz * dz;
        if (d < best) { best = d; bi = i; }
      }
    }
    const dx = x - this.x[bi], dz = z - this.z[bi];
    out.i = bi;
    out.s = mod(bi * this.ds + dx * this.tx[bi] + dz * this.tz[bi], this.length);
    out.lat = -dx * this.tz[bi] + dz * this.tx[bi];
    return out;
  }

  index(s: number) { return Math.floor(mod(s, this.length) / this.ds) % this.n; }

  /** World position at distance s and lateral offset. y is the road height, not the terrain height. */
  at(s: number, lat: number, out = new Vector3()): Vector3 {
    const f = mod(s, this.length) / this.ds, i = Math.floor(f) % this.n, j = (i + 1) % this.n, t = f - Math.floor(f);
    const m = (a: Float32Array) => a[i] + (a[j] - a[i]) * t;
    return out.set(m(this.x) - m(this.tz) * lat, m(this.y), m(this.z) + m(this.tx) * lat);
  }
  heading(s: number) { const i = this.index(s); return Math.atan2(this.tx[i], this.tz[i]); }

  /** Distance from the centreline to the foot of the wall on the given side. */
  wall(i: number, side: number) { return side > 0 ? this.wR[i] : this.wL[i]; }

  /** 0..1 depth factor of the nearest water patch. */
  waterMask(s: number, lat: number): number {
    let m = 0;
    for (const p of this.water) {
      let d = s - p.s;
      if (d > this.length / 2) d -= this.length;
      if (d < -this.length / 2) d += this.length;
      if (Math.abs(d) > p.halfLen * 1.6) continue;
      const wob = 1 + 0.3 * noise1(s * 0.12 + p.s) + 0.15 * noise1(s * 0.4);
      const r = Math.hypot(d / p.halfLen, (lat - p.lat) / (p.halfWid * wob));
      m = Math.max(m, 1 - smoothstep(0.55, 1.25, r));
    }
    return m;
  }
}

export interface Rock { x: number; z: number; y: number; r: number; s: number; lat: number; variant: number; rot: number; squash: number }

/** Boulders that cars can hit. Kept out of the racing line so corners stay fair. */
export function placeRocks(track: Track, seed = 11): Rock[] {
  const R = rng(seed), rocks: Rock[] = [], p = new Vector3();
  const add = (s: number, lat: number, r: number) => {
    const i = track.index(s);
    track.at(s, lat, p);
    rocks.push({ x: p.x, z: p.z, y: 0, r, s: mod(s, track.length), lat, variant: Math.floor(R() * 4), rot: R() * 6.28, squash: 0.75 + R() * 0.4 });
    void i;
  };
  for (let s = 0; s < track.length; s += 5) {
    const i = track.index(s);
    for (const side of [-1, 1]) {
      const w = track.wall(i, side);
      const gate = s < 40 || s > track.length - 70;
      if (R() < 0.42 * track.def.rocks) {
        // Rubble at the foot of the wall.
        const r = 0.5 + R() * R() * 2.2;
        add(s + R() * 5, side * (w + SHOULDER - 0.6 - R() * 1.8), r);
      }
      if (!gate && R() < 0.05 * track.def.rocks && w > 14) {
        const r = 0.7 + R() * 0.9, lat = side * (9.5 + R() * (w - 12.5));
        if (Math.abs(lat - track.line[i]) > 5.5) add(s, lat, r);
      }
    }
  }
  return rocks;
}
