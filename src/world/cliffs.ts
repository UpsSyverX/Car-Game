import { BufferAttribute, BufferGeometry, Group, LOD, Material, Mesh, Vector3 } from 'three';
import { clamp, fbm3, lerp, mod, noise2, noise3, rng, smoothstep, TAU } from '../core/math';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Terrain } from './terrain';
import { SHOULDER, type Track } from './track';
import type { SolidSource } from './solid';

/** Horizontal rock layers. Shared by every cliff and mesa so the strata line up across the canyon. */
interface Layer { y: number; out: number }
const LAYERS: Layer[] = (() => {
  const R = rng(77), list: Layer[] = [];
  for (let y = -4; y < 150; ) {
    list.push({ y, out: R() * 1.9 + (list.length % 3 === 1 ? 0.9 : 0) });
    y += 1.4 + R() * R() * 5.5;
  }
  return list;
})();

function ledge(y: number): number {
  let i = 0;
  while (i < LAYERS.length - 2 && LAYERS[i + 1].y <= y) i++;
  const a = LAYERS[i], b = LAYERS[i + 1];
  return lerp(a.out, b.out, smoothstep(b.y - 0.35, b.y, y));
}

/** Rows that hug each layer edge, for crisp ledges up close. */
const ROWS_NEAR = LAYERS.flatMap((l, i) => (i + 1 < LAYERS.length ? [l.y + 0.02, LAYERS[i + 1].y - 0.4] : [])).filter((y) => y < 72);
const everyNth = (n: number) => ROWS_NEAR.filter((_, i) => i % n === 0 || i === ROWS_NEAR.length - 1);
const LEVELS = [
  { rows: ROWS_NEAR, col: 2, dist: 0 },
  { rows: everyNth(3), col: 5, dist: 130 },
  { rows: everyNth(7), col: 12, dist: 300 },
];
const CHUNK = 60;

/** How far the face is carved back at a world position. Always >= 0, so walls never bulge into the road. */
function carve(x: number, y: number, z: number): number {
  const buttress = 0.5 + 0.5 * fbm3(x * 0.055, y * 0.012, z * 0.055, 2);
  const crack = (1 - Math.abs(noise3(x * 0.14, y * 0.02, z * 0.14))) ** 7;
  const rough = 0.5 + 0.5 * noise3(x * 0.5, y * 0.35, z * 0.5);
  return buttress * 6 + crack * 2.8 + rough * 0.7;
}

export class Cliffs {
  constructor(private readonly track: Track, private readonly terrain: Terrain) {}

  /** Skyline height above the road at sample i. Stepped, so the rim looks broken instead of wavy. */
  private rim(i: number, side: number): number {
    const t = this.track, x = t.x[i] + side * 900, z = t.z[i];
    const base = side > 0 ? t.hR[i] : t.hL[i];
    const block = Math.round(noise2(x * 0.045, z * 0.045) * 2.4) / 2.4;
    return base * (1 + 0.3 * block) + noise2(x * 0.2, z * 0.2) * 0.5;
  }

  private vertex(i: number, side: number, y: number, ring: number, out: Vector3): Vector3 {
    const t = this.track, w = t.wall(i, side), top = t.y[i] + this.rim(i, side);
    const nx = -t.tz[i] * side, nz = t.tx[i] * side;
    let off: number, h: number;
    const face = (yy: number) => {
      const bx = t.x[i] + nx * w, bz = t.z[i] + nz * w, up = Math.max(0, yy - t.y[i]);
      const talus = 1.6 * (1 - smoothstep(0, 3.5, up));
      return w + SHOULDER + 0.4 - talus * 0.2 + ledge(yy) + carve(bx, yy, bz) * smoothstep(-1, 5, up + 1.5) + up * 0.1;
    };
    if (ring === 0) {
      h = Math.min(y, top);
      off = face(h);
    } else {
      // Plateau and the back slope.
      const tall = top - t.y[i];
      const depth = [0, 5, 13 + tall * 0.12, 20 + tall * 0.3][ring];
      off = face(top) + depth;
      h = ring === 3 ? -2 : top + noise2(t.x[i] * 0.09 + ring * 7, t.z[i] * 0.09) * tall * 0.09 - (ring === 2 ? tall * 0.18 : 0);
    }
    out.set(t.x[i] + nx * off, h, t.z[i] + nz * off);
    return out;
  }

  private chunk(from: number, to: number, side: number, rows: number[], col: number): BufferGeometry {
    const cols: number[] = [];
    for (let i = from; i < to; i += col) cols.push(i);
    cols.push(to);
    const nr = rows.length + 3, pos = new Float32Array(cols.length * nr * 3), uv = new Float32Array(cols.length * nr * 2), idx: number[] = [];
    const v = new Vector3(), tp = { i: 0, s: 0, lat: 0 }, t = this.track;
    cols.forEach((ci, c) => {
      const i = mod(ci, t.n);
      for (let r = 0; r < nr; r++) {
        const ring = r < rows.length ? 0 : r - rows.length + 1;
        this.vertex(i, side, rows[r] ?? 0, ring, v);
        if (ring > 0) {
          // Never let a ridge cover another part of the lap.
          t.project(v.x, v.z, -1, tp);
          const clear = Math.abs(tp.lat) - t.wall(tp.i, tp.lat);
          if (clear < SHOULDER + 2) v.y = Math.min(v.y, this.terrain.height(v.x, v.z) - 3);
        }
        const k = (c * nr + r) * 3;
        pos[k] = v.x; pos[k + 1] = v.y; pos[k + 2] = v.z;
        // Metres along and up the face; over the rim it runs on with the depth.
        uv[(c * nr + r) * 2] = ci * t.ds + side * 300; uv[(c * nr + r) * 2 + 1] = ring ? 80 + ring * 9 : v.y;
        if (c && r) {
          const a = (c - 1) * nr + r - 1, b = a + nr;
          // Counter-clockwise as seen from the road.
          if (side > 0) idx.push(a, a + 1, b, b, a + 1, b + 1);
          else idx.push(a, b, a + 1, a + 1, b, b + 1);
        }
      }
    });
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(pos, 3));
    g.setAttribute('aFace', new BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  /** Full-detail rock, for collision. */
  readonly solids: SolidSource[] = [];

  build(material: Material): Group {
    const g = new Group(), t = this.track, count = Math.round(t.n / CHUNK);
    for (const side of [-1, 1])
      for (let k = 0; k < count; k++) {
        const from = Math.round((k * t.n) / count), to = Math.round(((k + 1) * t.n) / count);
        const mid = Math.floor((from + to) / 2) % t.n, w = t.wall(mid, side) + 6;
        // Open land: nothing to build where the whole stretch stays under the ground.
        let high = -Infinity;
        for (let i = from; i <= to; i++) high = Math.max(high, side > 0 ? t.hR[i % t.n] : t.hL[i % t.n]);
        if (high < -3) continue;
        const lod = new LOD();
        lod.position.set(t.x[mid] - t.tz[mid] * side * w, 0, t.z[mid] + t.tx[mid] * side * w);
        for (const l of LEVELS) {
          const geo = this.chunk(from, to, side, l.rows, l.col).translate(-lod.position.x, 0, -lod.position.z);
          geo.computeBoundingSphere();
          if (l === LEVELS[0]) this.solids.push({ geometry: geo, x: lod.position.x, z: lod.position.z });
          const m = new Mesh(geo, material);
          m.castShadow = m.receiveShadow = true;
          lod.addLevel(m, l.dist, 0.05);
        }
        g.add(lod);
      }
    if (t.archS !== null) {
      const arch = this.arch(material, t.archS);
      this.solids.push({ geometry: arch.geometry, x: 0, z: 0, low: true });
      g.add(arch);
    }
    return g;
  }

  /** A natural rock arch across the canyon. */
  private arch(material: Material, at: number): Mesh {
    const t = this.track, i = t.index(at), rad = 26, seg = 40, ringN = 16;
    const pos: number[] = [], idx: number[] = [], uv: number[] = [];
    const span = Math.max(t.wL[i], t.wR[i]) + SHOULDER + 3;
    const rx = -t.tz[i], rz = t.tx[i];
    for (let a = 0; a <= seg; a++) {
      const th = (a / seg) * Math.PI, cx = Math.cos(th) * span, cy = Math.sin(th) * rad * 0.62 - 1;
      const thick = 3.2 + 3.4 * Math.abs(Math.cos(th)) ** 1.5;
      for (let b = 0; b <= ringN; b++) {
        const ph = (b / ringN) * TAU, rr = Math.cos(ph) * thick, along = Math.sin(ph) * thick * 1.25;
        const lat = cx + Math.cos(th) * rr, y = t.y[i] + cy + Math.sin(th) * rr;
        const x = t.x[i] + rx * lat + t.tx[i] * along, z = t.z[i] + rz * lat + t.tz[i] * along;
        const n = fbm3(x * 0.22, y * 0.3, z * 0.22, 3) * 1.1 + ledge(y) * 0.35;
        pos.push(x + rx * Math.cos(th) * Math.cos(ph) * n + t.tx[i] * Math.sin(ph) * n, y + Math.sin(th) * Math.cos(ph) * n, z + rz * Math.cos(th) * Math.cos(ph) * n + t.tz[i] * Math.sin(ph) * n);
        uv.push(cx, y + along);
        if (a && b) {
          const p = (a - 1) * (ringN + 1) + b - 1, q = p + ringN + 1;
          idx.push(p, p + 1, q, q, p + 1, q + 1);
        }
      }
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    g.setAttribute('aFace', new BufferAttribute(new Float32Array(uv), 2));
    const m = new Mesh(g, material);
    m.castShadow = m.receiveShadow = true;
    return m;
  }
}

/** Free-standing mesas and buttes, from the infield out to the hazy horizon. */
export function buildMesas(track: Track, material: Material): Group {
  const R = rng(5), parts: BufferGeometry[] = [];
  const mesa = (x: number, z: number, radius: number, height: number) => {
    const seg = 44, rows = everyNth(radius > 90 ? 4 : 2).filter((y) => y < height);
    const pos: number[] = [], idx: number[] = [], uv: number[] = [], nr = rows.length + 2, sx = 0.7 + R() * 0.6, scale = height > 72 ? height / 72 : 1;
    for (let a = 0; a <= seg; a++) {
      const th = (a / seg) * TAU, cx = Math.cos(th), cz = Math.sin(th);
      const shape = 1 + 0.34 * noise2(cx * 1.7 + x, cz * 1.7 + z) + 0.12 * noise2(cx * 6 + x, cz * 6 + z);
      for (let r = 0; r < nr; r++) {
        const y = r < rows.length ? rows[r] * scale : height + noise2(cx * 2 + x, cz * 2) * 2.5;
        const u = clamp(y / height, 0, 1);
        // Scree slope at the foot, then a near-vertical cap.
        const taper = 1 + 0.75 * (1 - smoothstep(0, 0.5, u)) - u * 0.08;
        let rad = radius * shape * taper - (ledge(y / scale) + carve(x + cx * radius, y, z + cz * radius) * 0.7) * scale * smoothstep(0.1, 0.5, u);
        if (r === nr - 1) rad = 0;
        pos.push(x + cx * rad * sx, r === 0 ? -4 : y, z + (cz * rad) / sx);
        uv.push(th * radius, r === nr - 1 ? y + radius : y);
        if (a && r) {
          const p = (a - 1) * nr + r - 1, q = p + nr;
          idx.push(p, p + 1, q, q, p + 1, q + 1);
        }
      }
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    g.setAttribute('aFace', new BufferAttribute(new Float32Array(uv), 2));
    parts.push(g);
  };
  const tp = { i: 0, s: 0, lat: 0 }, { cx, cz, hx, hz } = track.bounds;
  const free = (x: number, z: number, r: number) => {
    track.project(x, z, -1, tp);
    return Math.hypot(x - track.x[tp.i], z - track.z[tp.i]) > r * 2.1 + 62;
  };
  for (let k = 0; k < 90; k++) {
    const x = cx + (R() - 0.5) * 2 * hx, z = cz + (R() - 0.5) * 2 * hz, r = 7 + R() * 22;
    if (free(x, z, r)) mesa(x, z, r, 24 + R() * 44);
  }
  // The horizon. Low where the sun sets, so the light reaches the canyon.
  for (let k = 0; k < 44; k++) {
    const a = (k / 44) * TAU + R() * 0.1, d = 560 + R() * 900, r = 40 + R() * 110;
    const x = cx + Math.sin(a) * d, z = cz + Math.cos(a) * d;
    const toSun = Math.atan2(x - cx, z - cz), low = Math.abs(toSun + 0.17) < 0.2;
    if (free(x, z, r)) mesa(x, z, low ? r * 0.7 : r, (low ? 0.05 : 0.1) * d * (0.6 + R() * 0.5) + 14);
  }
  return clusters(parts, material);
}

/** One mesh per 260 m square, so what is behind the camera costs nothing. */
export function clusters(parts: BufferGeometry[], material: Material): Group {
  const cells = new Map<string, BufferGeometry[]>(), g = new Group();
  for (const p of parts) {
    p.computeBoundingSphere();
    const c = p.boundingSphere!.center, k = `${Math.floor(c.x / 260)},${Math.floor(c.z / 260)}`;
    (cells.get(k) ?? cells.set(k, []).get(k)!).push(p);
  }
  for (const list of cells.values()) { const m = new Mesh(mergeGeometries(list)!, material); m.receiveShadow = true; g.add(m); }
  return g;
}
