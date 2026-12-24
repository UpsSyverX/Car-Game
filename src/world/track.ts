import { CatmullRomCurve3, Vector3 } from 'three';
import { clamp, knots, mod, noise1, noise2, rng, smoothstep } from '../core/math';

/** Centreline control points (x, z). Index 0 is the start line, heading +z towards the sun. */
const CONTROL: [number, number][] = [
  [0, -150], [0, -30], [2, 80], [30, 180], [112, 238], [206, 222], [262, 150], [300, 66],
  [372, 2], [452, 16], [520, 62], [596, 34], [606, -48], [548, -100], [466, -96], [404, -150],
  [420, -238], [372, -306], [286, -290], [256, -206], [196, -170], [140, -216], [150, -312], [120, -400], [34, -390], [2, -290],
];

/** Fraction of the lap -> value. Y is the road height; water sits at y = 0. */
const ELEVATION = [
  [0.0, 1.4], [0.045, 0.45], [0.09, 0.4], [0.15, 2.2], [0.24, 6], [0.32, 9], [0.39, 3], [0.44, 0.45],
  [0.48, 0.45], [0.56, 7], [0.63, 11], [0.7, 6], [0.745, 0.5], [0.79, 0.5], [0.87, 5], [0.94, 2.6],
] as const;
/** Cliff height left and right. Below zero there is no cliff: the land is open. */
const HEIGHT_L = [
  [0.0, 13], [0.05, 22], [0.1, 26], [0.16, 18], [0.24, 34], [0.31, 46], [0.38, 34], [0.44, 24],
  [0.5, -4], [0.54, -16], [0.61, -18], [0.65, 6], [0.72, 40], [0.8, 44], [0.88, 24], [0.95, 14],
] as const;
const HEIGHT_R = [
  [0.0, 24], [0.045, 26], [0.075, 6], [0.095, -9], [0.17, -10], [0.205, 6], [0.27, 38], [0.34, 44], [0.41, 20],
  [0.47, 30], [0.525, 9], [0.56, -16], [0.625, -18], [0.68, 22], [0.75, 38], [0.82, 32], [0.9, 38], [0.96, 28],
] as const;
/** Free ground between the edge of the road and the foot of the cliffs, metres. */
export const SHOULDER = 7;
const WIDTH = [
  [0.0, 17], [0.06, 19], [0.12, 21], [0.22, 17], [0.3, 13.5], [0.37, 15], [0.45, 21], [0.55, 24],
  [0.64, 22], [0.72, 14.5], [0.8, 16], [0.9, 15],
] as const;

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
  readonly archS: number;

  constructor() {
    const curve = new CatmullRomCurve3(CONTROL.map(([x, z]) => new Vector3(x, 0, z)), true, 'centripetal');
    const n = (this.n = Math.round(curve.getLength()));
    const pts = curve.getSpacedPoints(n).slice(0, n);
    let X = Float64Array.from(pts, (p) => p.x), Z = Float64Array.from(pts, (p) => p.z);
    // Relax the spline so curvature changes gradually.
    for (let k = 0; k < 170; k++) {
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
      this.y[i] = knots(ELEVATION, t);
      // Noise is evaluated on a circle so that it closes on itself.
      const c = Math.cos(t * Math.PI * 2) * 14, d = Math.sin(t * Math.PI * 2) * 14;
      const w = knots(WIDTH, t);
      this.wL[i] = w + noise2(c + 9, d) * 2.2;
      this.wR[i] = w + noise2(c, d + 40) * 2.2;
      this.hL[i] = knots(HEIGHT_L, t) * (1 + 0.22 * noise2(c * 2 + 3, d * 2));
      this.hR[i] = knots(HEIGHT_R, t) * (1 + 0.22 * noise2(c * 2, d * 2 + 70));
      const j = (i + 6) % n, h = (i + n - 6) % n;
      const cross = this.tx[h] * this.tz[j] - this.tz[h] * this.tx[j];
      this.curv[i] = Math.asin(clamp(cross, -1, 1)) / (12 * this.ds);
      void s;
    }
    // Crests to jump from, on the open side of the lap.
    for (const [at, rise, half] of [[0.545, 1.5, 11], [0.6, 1.9, 12], [0.885, 1.2, 10]] as const) {
      const c = Math.round(at * n);
      for (let k = -30; k <= 30; k++) {
        const v = k < 0 ? smoothstep(-half * 1.7, 0, k) : 1 - smoothstep(0, half, k);
        this.y[mod(c + k, n)] += rise * v;
      }
    }
    this.water = [
      { s: 0.071 * len, lat: 4.5, halfLen: 34, halfWid: 8.5 },
      { s: 0.462 * len, lat: -4, halfLen: 36, halfWid: 11 },
      { s: 0.768 * len, lat: 1.5, halfLen: 30, halfWid: 8 },
    ];
    this.archS = 0.325 * len;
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
        o[k] = clamp(o[k] + (want - o[k]) * 0.9, -6.5, 6.5);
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
      this.speed[i] = Math.min(90, Math.sqrt(LINE_GRIP / Math.max(k, 1e-4)));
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
      if (R() < 0.42) {
        // Rubble at the foot of the wall.
        const r = 0.5 + R() * R() * 2.2;
        add(s + R() * 5, side * (w + SHOULDER - 0.6 - R() * 1.8), r);
      }
      if (!gate && R() < 0.05 && w > 14) {
        const r = 0.7 + R() * 0.9, lat = side * (9.5 + R() * (w - 12.5));
        if (Math.abs(lat - track.line[i]) > 5.5) add(s, lat, r);
      }
    }
  }
  return rocks;
}
