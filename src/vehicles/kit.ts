import {
  BoxGeometry, BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, CylinderGeometry, Euler,
  Matrix4, Quaternion, SphereGeometry, TorusGeometry, TubeGeometry, Vector3,
} from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/** Per-vertex material: one draw call covers paint, chrome, rubber and lamps. */
export interface Finish {
  color: number;
  metal: number;
  rough: number;
  /** 0 = clean, 1 = eaten away. */
  rust: number;
  /** Emissive strength; the colour is the finish colour. */
  glow?: number;
}
export const finish = (color: number, metal = 0, rough = 0.7, rust = 0, glow = 0): Finish => ({ color, metal, rough, rust, glow });

export const F = {
  chrome: finish(0xe4e4e4, 1, 0.09, 0),
  steel: finish(0x8b8782, 1, 0.38, 0.3),
  iron: finish(0x35302d, 0.8, 0.55, 0.45),
  rusty: finish(0x7d4526, 0.35, 0.85, 1),
  rubber: finish(0x191716, 0, 0.93, 0),
  black: finish(0x1a1a1c, 0.1, 0.6, 0.1),
  glass: finish(0x141c22, 0.2, 0.06, 0),
  leather: finish(0x4a2f20, 0, 0.8, 0),
  tail: finish(0xff1a08, 0, 0.35, 0, 1),
  head: finish(0xffe6b8, 0, 0.2, 0, 0.55),
  bone: finish(0xd8c9a6, 0, 0.8, 0.1),
};

type V3 = [number, number, number];
const UP = new Vector3(0, 1, 0);

export class Builder {
  /** While true, parts are built with far fewer triangles. */
  static light = false;
  private parts: BufferGeometry[] = [];

  add(geo: BufferGeometry, f: Finish, pos: V3 = [0, 0, 0], rot: V3 = [0, 0, 0]): this {
    let g = geo.index ? geo.toNonIndexed() : geo;
    g.deleteAttribute('uv');
    g.applyMatrix4(new Matrix4().compose(new Vector3(...pos), new Quaternion().setFromEuler(new Euler(...rot)), new Vector3(1, 1, 1)));
    const n = g.attributes.position.count, col = new Float32Array(n * 3), mat = new Float32Array(n * 4), c = new Color(f.color);
    for (let i = 0; i < n; i++) {
      col.set([c.r, c.g, c.b], i * 3);
      mat.set([f.metal, f.rough, f.rust, f.glow ?? 0], i * 4);
    }
    g.setAttribute('color', new BufferAttribute(col, 3));
    g.setAttribute('aMat', new BufferAttribute(mat, 4));
    this.parts.push(g);
    return this;
  }

  /** Box with bevelled edges, so every panel catches a highlight. */
  box(f: Finish, size: V3, pos: V3, rot: V3 = [0, 0, 0], bevel = 0.025): this {
    if (!bevel || Builder.light) return this.add(new BoxGeometry(...size), f, pos, rot);
    return this.add(bevelBox(size, Math.min(bevel, Math.min(...size) * 0.35)), f, pos, rot);
  }

  /** Bevelled box whose top face is scaled and shifted: hoods, cabs, scoops. */
  wedge(f: Finish, size: V3, top: [number, number], shift: [number, number], pos: V3, rot: V3 = [0, 0, 0]): this {
    const g = bevelBox(size, 0.03), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const t = p.getY(i) / size[1] + 0.5;
      p.setX(i, p.getX(i) * (1 + (top[0] - 1) * t) + shift[0] * t);
      p.setZ(i, p.getZ(i) * (1 + (top[1] - 1) * t) + shift[1] * t);
    }
    g.computeVertexNormals();
    return this.add(g, f, pos, rot);
  }

  cyl(f: Finish, r: number | [number, number], h: number, pos: V3, rot: V3 = [0, 0, 0], seg = 14): this {
    const [a, b] = typeof r === 'number' ? [r, r] : r;
    return this.add(new CylinderGeometry(a, b, h, Builder.light ? Math.max(4, seg >> 1) : seg), f, pos, rot);
  }

  sphere(f: Finish, r: number, pos: V3, seg = 12): this {
    return this.add(new SphereGeometry(r, seg, Math.ceil(seg * 0.7)), f, pos);
  }

  torus(f: Finish, r: number, tube: number, pos: V3, rot: V3 = [0, 0, 0]): this {
    return this.add(new TorusGeometry(r, tube, Builder.light ? 5 : 8, Builder.light ? 12 : 18), f, pos, rot);
  }

  /** Straight bar between two points. */
  bar(f: Finish, a: V3, b: V3, r = 0.03, seg = 8): this {
    const A = new Vector3(...a), B = new Vector3(...b), d = B.clone().sub(A), l = d.length();
    const g = new CylinderGeometry(r, r, l, Builder.light ? 4 : seg);
    g.applyQuaternion(new Quaternion().setFromUnitVectors(UP, d.normalize()));
    return this.add(g, f, A.add(B).multiplyScalar(0.5).toArray() as V3);
  }

  /** The same bar on both sides of the car. */
  bars(f: Finish, a: V3, b: V3, r = 0.03): this {
    return this.bar(f, a, b, r).bar(f, [-a[0], a[1], a[2]], [-b[0], b[1], b[2]], r);
  }

  tube(f: Finish, pts: V3[], r: number, seg = 18, sides = 9): this {
    return this.add(new TubeGeometry(new CatmullRomCurve3(pts.map((p) => new Vector3(...p))), seg, r, sides), f);
  }

  /** Spikes, bolts and similar small repeated parts. */
  cone(f: Finish, r: number, h: number, pos: V3, rot: V3 = [0, 0, 0], seg = 8): this {
    return this.cyl(f, [0.002, r], h, pos, rot, seg);
  }

  build(): BufferGeometry {
    // Share corners between triangles: a phone has to store every vertex of every frame, so each one counts.
    const g = mergeVertices(mergeGeometries(this.parts)!, 1e-4);
    g.computeBoundingSphere();
    return g;
  }
}

function bevelBox([w, h, d]: V3, b: number): BufferGeometry {
  const g = new BoxGeometry(w, h, d, 3, 3, 3), p = g.attributes.position;
  const fix = (v: number, half: number) => {
    // Three segments: pull the two inner loops out to the bevel line.
    const a = Math.abs(v);
    return a > half * 0.9 ? v : Math.sign(v) * (half - b);
  };
  const H = [w / 2, h / 2, d / 2], v = new Vector3();
  for (let i = 0; i < p.count; i++) {
    v.set(fix(p.getX(i), H[0]), fix(p.getY(i), H[1]), fix(p.getZ(i), H[2]));
    const e = [Math.abs(v.x) > H[0] - 1e-4, Math.abs(v.y) > H[1] - 1e-4, Math.abs(v.z) > H[2] - 1e-4];
    // Edge and corner vertices move in, which leaves a chamfer.
    if (+e[0] + +e[1] + +e[2] > 1) {
      if (e[0]) v.x -= Math.sign(v.x) * b * 0.55;
      if (e[1]) v.y -= Math.sign(v.y) * b * 0.55;
      if (e[2]) v.z -= Math.sign(v.z) * b * 0.55;
    }
    p.setXYZ(i, v.x, v.y, v.z);
  }
  const out = g.toNonIndexed();
  out.computeVertexNormals();
  return out;
}

/** Off-road wheel along the x axis: knobbly tyre, rim, bolts. Radius 1, width 1; scaled per car. */
export function wheelGeometry(rim: Finish, spokes: number, knobs = 16): BufferGeometry {
  const b = new Builder(), side: V3 = [0, 0, Math.PI / 2];
  b.cyl(F.rubber, 0.9, 0.86, [0, 0, 0], side, 28);
  b.cyl(F.rubber, [0.78, 0.9], 0.08, [-0.47, 0, 0], side, 28);
  b.cyl(F.rubber, [0.9, 0.78], 0.08, [0.47, 0, 0], side, 28);
  for (let i = 0; i < knobs; i++) {
    const a = (i / knobs) * Math.PI * 2;
    for (const k of [-1, 1]) {
      const t = a + (k * Math.PI) / knobs / 2;
      b.box(F.rubber, [0.44, 0.17, 0.2], [k * 0.27, Math.cos(t) * 0.92, Math.sin(t) * 0.92], [t, 0, k * 0.0], 0.03);
    }
  }
  for (const k of [-1, 1]) {
    b.cyl(rim, [0.56, 0.56], 0.05, [k * 0.47, 0, 0], side, 20);
    b.torus(rim, 0.57, 0.05, [k * 0.5, 0, 0], [0, Math.PI / 2, 0]);
    b.cyl(F.iron, 0.17, 0.1, [k * 0.52, 0, 0], side, 10);
    for (let i = 0; i < spokes; i++) {
      const a = (i / spokes) * Math.PI * 2;
      b.box(i % 1 ? F.iron : rim, [0.07, 0.4, 0.13], [k * 0.5, Math.cos(a) * 0.32, Math.sin(a) * 0.32], [a, 0, 0], 0.02);
    }
  }
  return b.build();
}

/** The same wheel with a fraction of the triangles, for cars in the distance and for phones. */
export function simpleWheelGeometry(rim: Finish, spokes: number): BufferGeometry {
  const b = new Builder(), side: V3 = [0, 0, Math.PI / 2];
  b.cyl(F.rubber, 0.92, 0.96, [0, 0, 0], side, 18);
  for (let i = 0; i < 16; i++) {
    const a = ((i + 0.25) / 16) * Math.PI * 2;
    b.box(F.rubber, [0.9, 0.15, 0.17], [0, Math.cos(a) * 0.93, Math.sin(a) * 0.93], [a, 0, 0], 0);
  }
  for (const k of [-1, 1]) {
    b.cyl(rim, [0.56, 0.56], 0.05, [k * 0.47, 0, 0], side, 12);
    for (let i = 0; i < spokes; i++) {
      const a = (i / spokes) * Math.PI * 2;
      b.box(rim, [0.07, 0.4, 0.13], [k * 0.5, Math.cos(a) * 0.32, Math.sin(a) * 0.32], [a, 0, 0], 0);
    }
  }
  return b.build();
}
