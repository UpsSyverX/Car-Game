export const TAU = Math.PI * 2;
export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const saturate = (v: number) => clamp(v, 0, 1);
export const smoothstep = (a: number, b: number, v: number) => {
  const t = saturate((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
/** Frame-rate independent smoothing factor. */
export const damp = (rate: number, dt: number) => 1 - Math.exp(-rate * dt);
export const wrapAngle = (a: number) => {
  a = (a + Math.PI) % TAU;
  return (a < 0 ? a + TAU : a) - Math.PI;
};
export const mod = (a: number, n: number) => ((a % n) + n) % n;

export type Rng = () => number;
export function rng(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash3(x: number, y: number, z: number): number {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/** Value noise in -1..1. */
export function noise3(x: number, y: number, z: number): number {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const u = fade(x - xi), v = fade(y - yi), w = fade(z - zi);
  const c = (i: number, j: number, k: number) => hash3(xi + i, yi + j, zi + k);
  const a = lerp(lerp(c(0, 0, 0), c(1, 0, 0), u), lerp(c(0, 1, 0), c(1, 1, 0), u), v);
  const b = lerp(lerp(c(0, 0, 1), c(1, 0, 1), u), lerp(c(0, 1, 1), c(1, 1, 1), u), v);
  return lerp(a, b, w) * 2 - 1;
}
export const noise2 = (x: number, y: number) => noise3(x, y, 7.31);
export const noise1 = (x: number) => noise3(x, 3.17, 9.73);

export function fbm3(x: number, y: number, z: number, oct: number): number {
  let s = 0, a = 0.5, n = 0;
  for (let i = 0; i < oct; i++) {
    s += a * noise3(x, y, z);
    n += a;
    a *= 0.5;
    x = x * 2.03 + 11.7; y = y * 2.03 + 5.3; z = z * 2.03 + 3.9;
  }
  return s / n;
}
export const fbm2 = (x: number, y: number, oct: number) => fbm3(x, y, 0.5, oct);

/** Periodic, cosine-eased interpolation through (position 0..1, value) knots. */
export function knots(list: readonly (readonly [number, number])[], t: number): number {
  const n = list.length;
  t = mod(t, 1);
  for (let i = 0; i < n; i++) {
    const a = list[i], b = list[(i + 1) % n];
    const span = mod(b[0] - a[0], 1) || 1;
    const d = mod(t - a[0], 1);
    if (d <= span) {
      const k = d / span;
      return lerp(a[1], b[1], k * k * (3 - 2 * k));
    }
  }
  return list[0][1];
}
