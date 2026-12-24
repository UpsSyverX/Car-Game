import { BoxGeometry, type BufferGeometry } from 'three';
import { Builder, F, finish, type Finish } from './kit';

type V3 = [number, number, number];
export interface WheelSpec { x: number; z: number; r: number; w: number }
export interface CarSpec {
  name: string;
  /** Colour used for UI accents. */
  tint: string;
  /** `paint` recolours the main panels; only the buggy uses it. */
  body: (paint?: number) => BufferGeometry;
  wheels: WheelSpec[];
  rim: Finish;
  spokes: number;
  exhausts: { p: V3; d: V3 }[];
  /** Where the flag hangs, at the top of its pole. */
  flag: V3;
  mass: number;
  /** Half length and half width for collisions. */
  half: [number, number];
}

const TEAL = 0x1b8f8a;
/** The same paint, older and darker. */
const faded = (c: number) => { const k = (n: number) => Math.round(((c >> n) & 255) * 0.8) << n; return k(16) | k(8) | k(0); };
/** Whip pole for the flag. */
const pole = (b: Builder, [x, y, z]: V3, foot: V3) => b.bar(F.steel, foot, [x, y + 0.04, z], 0.016, 6).sphere(F.chrome, 0.035, [x, y + 0.05, z], 8);

/** V8 with a blower: block, valve covers, headers, scoop. Origin at the crank. */
function v8(b: Builder, [x, y, z]: V3, s = 1) {
  const p = (a: number, c: number, d: number): V3 => [x + a * s, y + c * s, z + d * s];
  b.box(F.iron, [0.42 * s, 0.34 * s, 0.86 * s], p(0, 0, 0));
  for (const k of [-1, 1]) {
    b.box(F.steel, [0.24 * s, 0.3 * s, 0.8 * s], p(k * 0.25, 0.2, 0), [0, 0, -k * 0.75]);
    b.box(F.chrome, [0.17 * s, 0.12 * s, 0.78 * s], p(k * 0.37, 0.33, 0), [0, 0, -k * 0.75], 0.04);
    for (let i = 0; i < 4; i++) {
      const zz = -0.3 + i * 0.2;
      b.tube(F.chrome, [p(k * 0.38, 0.14, zz), p(k * 0.56, 0.12, zz - 0.02), p(k * 0.62, -0.06, zz - 0.12), p(k * 0.6, -0.2, zz - 0.3)], 0.042 * s, 10, 8);
      b.cyl(finish(0xb3261b, 0, 0.6, 0.1), 0.018 * s, 0.1 * s, p(k * 0.43, 0.42, zz), [0, 0, -k * 0.75], 6);
    }
  }
  b.box(F.steel, [0.3 * s, 0.16 * s, 0.6 * s], p(0, 0.34, 0));
  b.box(F.chrome, [0.34 * s, 0.22 * s, 0.56 * s], p(0, 0.51, 0), [0, 0, 0], 0.07);
  for (let i = 0; i < 6; i++) b.box(F.chrome, [0.36 * s, 0.235 * s, 0.025 * s], p(0, 0.51, -0.23 + i * 0.092));
  b.wedge(F.chrome, [0.36 * s, 0.22 * s, 0.5 * s], [1.05, 0.86], [0, 0.03 * s], p(0, 0.73, 0.02));
  b.box(F.black, [0.3 * s, 0.12 * s, 0.03 * s], p(0, 0.75, 0.27));
  for (const k of [-1, 0, 1]) b.cyl(finish(0xb3261b, 0.4, 0.4, 0.1), 0.045 * s, 0.02 * s, p(k * 0.1, 0.75, 0.29), [Math.PI / 2, 0, 0], 10);
  b.cyl(F.chrome, 0.13 * s, 0.05 * s, p(0, 0.5, 0.34), [Math.PI / 2, 0, 0], 18);
  b.cyl(F.steel, 0.15 * s, 0.05 * s, p(0, 0.02, 0.48), [Math.PI / 2, 0, 0], 18);
  b.box(F.rubber, [0.05 * s, 0.5 * s, 0.04 * s], p(0.12, 0.26, 0.42));
  b.box(F.rubber, [0.05 * s, 0.5 * s, 0.04 * s], p(-0.12, 0.26, 0.42));
}

function driver(b: Builder, [x, y, z]: V3, suit = 0x5a4632, helmet = 0xcfa94a) {
  b.box(F.leather, [0.5, 0.75, 0.13], [x, y + 0.18, z - 0.25], [-0.15, 0, 0], 0.05);
  b.box(F.leather, [0.5, 0.12, 0.5], [x, y - 0.14, z], [0, 0, 0], 0.05);
  b.wedge(finish(suit, 0, 0.9, 0), [0.38, 0.46, 0.26], [1.15, 1], [0, 0], [x, y + 0.16, z - 0.06]);
  for (const k of [-1, 1]) b.bar(finish(suit, 0, 0.9, 0), [x + k * 0.23, y + 0.3, z], [x + k * 0.12, y + 0.14, z + 0.42], 0.06);
  b.sphere(finish(helmet, 0.1, 0.35, 0.15), 0.155, [x, y + 0.54, z], 14);
  b.box(F.glass, [0.24, 0.09, 0.1], [x, y + 0.55, z + 0.1], [0, 0, 0], 0.03);
  b.torus(F.black, 0.15, 0.018, [x, y + 0.16, z + 0.46], [0.5, 0, 0]);
}

/** Bent sheet over a wheel. */
function fender(b: Builder, f: Finish, x: number, z: number, r: number, w: number, from = 0.15, to = 2.6, n = 6) {
  const g = new BoxGeometry(w, 0.035, 1, 1, 1, n * 2), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const a = from + (p.getZ(i) + 0.5) * (to - from), k = r + p.getY(i);
    p.setXYZ(i, p.getX(i), Math.sin(a) * k, Math.cos(a) * k);
  }
  g.computeVertexNormals();
  g.index!.array.reverse(); // bending runs front to back, which turns the faces inside out
  g.computeVertexNormals();
  b.add(g, f, [x, r * 0.86, z]);
}

const lamp = (b: Builder, p: V3, r = 0.11) =>
  b.cyl(F.iron, [r * 0.75, r * 1.12], 0.13, [p[0], p[1], p[2] - 0.05], [Math.PI / 2, 0, 0], 14).cyl(F.head, r, 0.03, [p[0], p[1], p[2] + 0.012], [Math.PI / 2, 0, 0], 14);
const tail = (b: Builder, x: number, y: number, z: number, w = 0.2, h = 0.1) =>
  b.box(F.iron, [w + 0.06, h + 0.06, 0.08], [x, y, z + 0.03]).box(F.tail, [w, h, 0.05], [x, y, z - 0.02], [0, 0, 0], 0.02);

function buggy(paint = TEAL): BufferGeometry {
  const b = new Builder(), T = finish(paint, 0.25, 0.5, 0.62), D = finish(faded(paint), 0.25, 0.55, 0.8), R = F.rusty;
  // Tub and nose.
  b.box(F.iron, [1.05, 0.1, 3.3], [0, 0.42, -0.05]);
  b.wedge(T, [1.06, 0.36, 1.35], [0.8, 0.94], [0, -0.05], [0, 0.63, 1.2]);
  b.wedge(D, [0.8, 0.3, 0.42], [0.75, 0.5], [0, -0.07], [0, 0.6, 1.98]);
  b.box(F.black, [0.56, 0.16, 0.03], [0, 0.6, 2.19], [-0.2, 0, 0]);
  for (let i = 0; i < 5; i++) b.box(F.steel, [0.03, 0.17, 0.04], [-0.2 + i * 0.1, 0.6, 2.2], [-0.2, 0, 0], 0.008);
  // Cockpit sides, with a mismatched door panel.
  for (const k of [-1, 1]) {
    b.wedge(k > 0 ? T : D, [0.09, 0.44, 1.35], [0.8, 0.88], [-k * 0.03, 0], [k * 0.6, 0.68, -0.12]);
    b.box(R, [0.03, 0.2, 0.5], [k * 0.655, 0.66, -0.3], [0, 0, k * 0.06]);
    for (let i = 0; i < 5; i++) b.cyl(F.steel, 0.016, 0.02, [k * 0.68, 0.74, -0.5 + i * 0.1], [0, 0, Math.PI / 2], 6);
    b.box(F.iron, [0.16, 0.07, 1.7], [k * 0.72, 0.42, -0.1]);
  }
  b.wedge(T, [1.02, 0.12, 0.4], [0.9, 0.6], [0, -0.03], [0, 0.88, 0.45]);
  // Rear deck, tank and strapped-on luggage.
  b.wedge(T, [1.1, 0.34, 0.95], [0.86, 0.85], [0, 0.03], [0, 0.66, -1.2]);
  b.cyl(finish(0x8d2f1c, 0.3, 0.5, 0.7), 0.19, 0.78, [0, 0.98, -1.12], [0, 0, Math.PI / 2], 18);
  for (const k of [-1, 1]) b.torus(F.black, 0.195, 0.015, [k * 0.22, 0.98, -1.12], [0, Math.PI / 2, 0]);
  b.box(finish(0x8a7a54, 0, 0.9, 0.2), [0.42, 0.2, 0.26], [0.0, 1.23, -1.05], [0.1, 0.2, 0], 0.06);
  // Roll cage.
  const c = F.rusty, r = 0.034;
  b.bars(c, [0.56, 0.86, 0.5], [0.44, 1.56, 0.02], r).bars(c, [0.44, 1.56, 0.02], [0.44, 1.6, -0.62], r)
    .bars(c, [0.44, 1.6, -0.62], [0.54, 0.62, -0.8], r).bars(c, [0.44, 1.6, -0.62], [0.42, 0.8, -1.62], r)
    .bars(c, [0.55, 1.05, -0.72], [0.52, 1.1, 0.35], 0.026);
  b.bar(c, [-0.44, 1.56, 0.02], [0.44, 1.56, 0.02], r).bar(c, [-0.44, 1.6, -0.62], [0.44, 1.6, -0.62], r)
    .bar(c, [-0.44, 1.6, -0.62], [0.5, 0.8, -0.78], 0.024).bar(c, [0.44, 1.56, 0.02], [-0.44, 1.6, -0.62], 0.024);
  b.box(D, [0.8, 0.03, 0.5], [0, 1.6, -0.3], [0.04, 0, 0.02]);
  for (const x of [-0.33, -0.11, 0.11, 0.33]) lamp(b, [x, 1.68, 0.06], 0.085);
  driver(b, [0, 0.72, -0.28]);
  // The engine, standing out of the hood.
  v8(b, [0, 0.86, 1.06], 0.98);
  // Four pipes: from the headers, along the flanks, kicking up behind the car.
  for (const k of [-1, 1]) for (const j of [0, 1]) {
    const x = 0.74 + j * 0.1, y = 0.56 + j * 0.13;
    b.tube(F.chrome, [[k * 0.6, 0.66, 0.85 - j * 0.24], [k * x, y, 0.42], [k * x, y, -0.5], [k * (0.62 + j * 0.05), 0.9 + j * 0.07, -1.15], [k * (0.26 + j * 0.23), 1.0 + j * 0.05, -1.62], [k * (0.26 + j * 0.23), 1.08 + j * 0.05, -2.0]], 0.05, 34, 10);
    b.cyl(F.steel, [0.072, 0.062], 0.2, [k * (0.26 + j * 0.23), 1.08 + j * 0.05, -1.98], [-Math.PI / 2 + 0.2, 0, 0], 14);
    b.cyl(F.black, 0.055, 0.012, [k * (0.26 + j * 0.23), 1.1 + j * 0.05, -2.085], [-Math.PI / 2 + 0.2, 0, 0], 12);
  }
  // Suspension arms.
  for (const k of [-1, 1]) {
    for (const [z, x, y] of [[1.42, 0.78, 0.46], [-1.36, 0.74, 0.55]] as const) {
      b.bar(F.iron, [k * 0.35, 0.44, z + 0.25], [k * x, y - 0.04, z], 0.03).bar(F.iron, [k * 0.35, 0.44, z - 0.25], [k * x, y - 0.04, z], 0.03);
      b.bar(finish(0xd6a21e, 0.2, 0.45, 0.3), [k * 0.42, 0.96, z - 0.08], [k * (x - 0.05), y, z], 0.05).bar(F.chrome, [k * 0.42, 1.0, z - 0.08], [k * 0.52, 0.8, z - 0.05], 0.028);
    }
    fender(b, k > 0 ? D : T, k * 1.02, 1.42, 0.6, 0.4, 0.7, 2.5, 5);
    fender(b, k > 0 ? T : R, k * 1.03, -1.36, 0.72, 0.5, 0.6, 2.5, 6);
    lamp(b, [k * 0.42, 0.72, 2.12], 0.13);
    tail(b, k * 0.56, 0.72, -1.74, 0.17, 0.1);
  }
  // Bull bar and rear bumper.
  b.tube(F.steel, [[-0.72, 0.42, 1.95], [-0.5, 0.42, 2.36], [0.5, 0.42, 2.36], [0.72, 0.42, 1.95]], 0.045).tube(F.steel, [[-0.46, 0.42, 2.36], [-0.36, 0.84, 2.34], [0.36, 0.84, 2.34], [0.46, 0.42, 2.36]], 0.035);
  b.tube(R, [[-0.74, 0.5, -1.62], [-0.5, 0.5, -1.92], [0.5, 0.5, -1.92], [0.74, 0.5, -1.62]], 0.045);
  b.box(R, [0.5, 0.2, 0.03], [0, 0.66, -1.72], [0.1, 0, 0]);
  pole(b, [-0.52, 2.98, -1.78], [-0.5, 0.8, -1.55]);
  return b.build();
}

/** Plowjaw: a pickup behind a dozer blade. */
function plow(): BufferGeometry {
  const b = new Builder(), P = finish(0xc0661c, 0.2, 0.55, 0.7), R = F.rusty;
  b.box(F.iron, [1.2, 0.16, 4.1], [0, 0.55, 0]);
  b.wedge(P, [1.5, 0.5, 1.35], [0.9, 0.95], [0, -0.03], [0, 0.88, 1.15]);
  b.wedge(P, [1.56, 0.42, 1.2], [1, 1], [0, 0], [0, 0.84, -0.05]);
  b.wedge(P, [1.46, 0.56, 1.15], [0.82, 0.66], [0, -0.06], [0, 1.32, -0.1]);
  b.wedge(F.glass, [1.36, 0.4, 1.17], [0.84, 0.72], [0, -0.06], [0, 1.33, -0.1]);
  for (const k of [-1, 1]) {
    b.box(k > 0 ? P : R, [0.08, 0.46, 1.6], [k * 0.74, 0.9, -1.45]);
    b.cyl(F.chrome, 0.07, 1.5, [k * 0.62, 1.45, -0.78], [0.08, 0, 0], 14).cyl(F.black, 0.055, 0.02, [k * 0.62, 2.2, -0.72], [0.08, 0, 0], 12);
    fender(b, R, k * 0.95, 1.3, 0.66, 0.36, 0.5, 2.6);
    lamp(b, [k * 0.55, 1.0, 1.86], 0.12);
    tail(b, k * 0.62, 0.86, -2.24);
    b.bar(F.steel, [k * 0.5, 0.6, 1.8], [k * 0.6, 0.55, 2.35], 0.06);
  }
  b.box(P, [1.5, 0.4, 0.07], [0, 0.88, -2.2]);
  b.box(F.iron, [1.4, 0.06, 1.5], [0, 0.72, -1.45]);
  b.cyl(finish(0x4d5a3a, 0.3, 0.6, 0.6), 0.27, 0.8, [-0.3, 1.14, -1.55], [0, 0, 0], 16).cyl(R, 0.27, 0.8, [0.32, 1.14, -1.75], [0, 0, 0], 16);
  b.cyl(F.rubber, 0.42, 0.26, [0.1, 1.05, -1.05], [0.3, 0, 0.2], 20);
  b.box(finish(0xb09a62, 0.5, 0.6, 0.7), [2.1, 0.62, 0.09], [0, 0.6, 2.42], [-0.18, 0, 0]).box(F.steel, [2.14, 0.08, 0.16], [0, 0.32, 2.5]);
  for (let i = 0; i < 7; i++) b.cone(F.steel, 0.06, 0.32, [-0.9 + i * 0.3, 0.36, 2.66], [Math.PI / 2, 0, 0]);
  pole(b, [-0.7, 3.05, -2.3], [-0.72, 1.0, -2.1]);
  return b.build();
}

/** Mother Rust: a long muscle wreck with a spiked roof. */
function muscle(): BufferGeometry {
  const b = new Builder(), P = finish(0x6d1f1a, 0.35, 0.42, 0.6), W = finish(0xb9ab8c, 0.2, 0.6, 0.6);
  b.box(F.iron, [1.4, 0.12, 4.3], [0, 0.4, 0]);
  b.wedge(P, [1.78, 0.42, 1.8], [0.92, 0.98], [0, -0.03], [0, 0.7, 1.25]);
  b.wedge(P, [1.8, 0.44, 1.5], [0.95, 1], [0, 0], [0, 0.7, -0.35]);
  b.wedge(P, [1.78, 0.42, 1.2], [0.9, 0.92], [0, 0.05], [0, 0.72, -1.65]);
  b.wedge(P, [1.56, 0.46, 1.7], [0.74, 0.5], [0, -0.12], [0, 1.12, -0.45]);
  b.wedge(F.glass, [1.5, 0.34, 1.74], [0.79, 0.62], [0, -0.09], [0, 1.1, -0.45]);
  for (const x of [-0.28, 0.28]) b.box(W, [0.2, 0.012, 1.75], [x, 0.93, 1.25], [0.01, 0, 0]);
  v8(b, [0, 0.72, 1.2], 0.8);
  for (const k of [-1, 1]) {
    for (let i = 0; i < 4; i++) b.tube(F.chrome, [[k * 0.8, 0.62, 1.3 - i * 0.18], [k * 1.0, 0.56, 1.2 - i * 0.18], [k * (1.0 + i * 0.012), 0.36, 0.9 - i * 0.18]], 0.045, 8, 8);
    b.cyl(F.chrome, 0.075, 1.6, [k * 1.0, 0.34, -0.1], [Math.PI / 2, 0, 0], 12);
    lamp(b, [k * 0.66, 0.7, 2.14], 0.12); lamp(b, [k * 0.4, 0.7, 2.14], 0.1);
    tail(b, k * 0.55, 0.75, -2.26, 0.46, 0.09);
    fender(b, P, k * 0.93, -1.4, 0.68, 0.34, 0.45, 2.6);
    for (let i = 0; i < 6; i++) b.cone(F.steel, 0.045, 0.28, [k * 0.56, 1.44, -0.05 - i * 0.16], [0, 0, -k * 0.5]);
  }
  b.box(F.chrome, [1.7, 0.12, 0.12], [0, 0.46, 2.2]).box(F.chrome, [1.7, 0.12, 0.12], [0, 0.5, -2.3]);
  b.box(F.black, [1.3, 0.2, 0.04], [0, 0.7, 2.13]);
  b.box(P, [1.7, 0.04, 0.34], [0, 1.24, -2.1], [-0.18, 0, 0]).bars(F.iron, [0.6, 0.9, -2.0], [0.6, 1.23, -2.1], 0.03);
  pole(b, [-0.74, 2.75, -2.3], [-0.72, 0.85, -2.05]);
  return b.build();
}

/** Tin Priest: a high armoured van under riveted plates. */
function van(): BufferGeometry {
  const b = new Builder(), P = finish(0x8d8a7c, 0.75, 0.5, 0.65), G = finish(0x4e5b34, 0.2, 0.7, 0.6), R = F.rusty;
  b.box(F.iron, [1.4, 0.16, 4.0], [0, 0.55, 0]);
  b.wedge(P, [1.8, 1.45, 2.7], [0.86, 0.95], [0, 0], [0, 1.4, -0.55]);
  b.wedge(G, [1.72, 0.62, 0.95], [0.9, 0.7], [0, -0.14], [0, 0.98, 1.32]);
  b.wedge(F.glass, [1.56, 0.5, 0.3], [0.88, 0.5], [0, -0.1], [0, 1.6, 0.82]);
  for (let i = 0; i < 7; i++) b.box(R, [0.05, 0.56, 0.05], [-0.66 + i * 0.22, 1.58, 0.93], [-0.28, 0, 0], 0.01);
  for (const k of [-1, 1]) {
    b.box(G, [0.05, 0.6, 1.1], [k * 0.9, 1.15, -0.9], [0, 0, k * 0.08]).box(R, [0.05, 0.5, 0.8], [k * 0.87, 1.5, 0.1], [0.05, 0, k * 0.08]);
    b.box(F.glass, [0.04, 0.12, 0.7], [k * 0.86, 1.85, -0.9], [0, 0, k * 0.09]);
    for (let i = 0; i < 8; i++) b.cyl(F.steel, 0.022, 0.04, [k * 0.935, 0.92, -1.38 + i * 0.14], [0, 0, Math.PI / 2], 6);
    lamp(b, [k * 0.56, 1.0, 1.78], 0.14); tail(b, k * 0.68, 1.05, -1.95, 0.14, 0.26);
    fender(b, G, k * 0.96, 1.25, 0.64, 0.32, 0.4, 2.7); fender(b, R, k * 0.96, -1.3, 0.64, 0.32, 0.4, 2.7);
    b.cyl(F.chrome, 0.06, 0.8, [k * 0.82, 0.5, -1.7], [Math.PI / 2, 0, 0], 12);
  }
  // Loudspeakers and a ladder.
  for (const x of [-0.4, 0.4]) b.cyl(finish(0xc9a13a, 0.4, 0.5, 0.5), [0.09, 0.3], 0.5, [x, 2.34, 0.05], [Math.PI / 2, 0, 0], 16).cyl(F.black, 0.26, 0.02, [x, 2.34, 0.3], [Math.PI / 2, 0, 0], 16);
  for (const x of [-0.25, 0.25]) b.bar(R, [x, 0.8, -2.0], [x, 2.16, -1.9], 0.025);
  for (let i = 0; i < 6; i++) b.bar(R, [-0.25, 0.95 + i * 0.22, -1.99], [0.25, 0.95 + i * 0.22, -1.99], 0.02);
  b.box(F.steel, [1.9, 0.2, 0.12], [0, 0.6, 1.92]);
  for (let i = 0; i < 6; i++) b.cone(F.bone, 0.05, 0.26, [-0.7 + i * 0.28, 0.76, 1.98], [0.7, 0, 0]);
  pole(b, [-0.7, 3.5, -2.0], [-0.7, 1.9, -1.7]);
  return b.build();
}

/** Needle: a long, narrow dragster with a turbine on its back. */
function needle(): BufferGeometry {
  const b = new Builder(), P = finish(0xc9a227, 0.3, 0.4, 0.45), D = finish(0x26282c, 0.4, 0.5, 0.3);
  b.wedge(P, [0.72, 0.42, 2.6], [0.6, 0.94], [0, -0.05], [0, 0.6, 0.95]);
  b.cyl(P, [0.05, 0.3], 0.9, [0, 0.58, 2.65], [Math.PI / 2, 0, 0], 14);
  b.wedge(P, [1.0, 0.5, 1.4], [0.7, 0.85], [0, 0.04], [0, 0.68, -0.8]);
  b.box(D, [0.5, 0.04, 0.9], [0, 0.88, 1.3]);
  driver(b, [0, 0.7, -0.15], 0x2c2c30, 0x9c2a1c);
  b.cyl(F.steel, [0.36, 0.42], 1.5, [0, 1.12, -1.45], [Math.PI / 2, 0, 0], 22).cyl(F.chrome, [0.42, 0.36], 0.24, [0, 1.12, -0.64], [Math.PI / 2, 0, 0], 22);
  b.cyl(F.black, 0.33, 0.04, [0, 1.12, -0.55], [Math.PI / 2, 0, 0], 20).cyl(F.iron, [0.3, 0.36], 0.3, [0, 1.12, -2.28], [Math.PI / 2, 0, 0], 20);
  for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.283; b.box(F.chrome, [0.05, 0.28, 0.02], [Math.sin(a) * 0.17, 1.12 + Math.cos(a) * 0.17, -0.52], [0, 0, -a]); }
  for (const k of [-1, 1]) {
    b.bars(F.steel, [0.2, 0.62, 2.0], [0.82, 0.44, 2.05], 0.028); b.bars(F.steel, [0.2, 0.6, 1.7], [0.82, 0.44, 2.05], 0.028);
    b.wedge(P, [0.42, 0.36, 1.1], [0.6, 0.7], [0, 0], [k * 0.52, 0.68, -0.9]);
    b.bar(F.chrome, [k * 0.3, 0.9, -0.4], [k * 0.3, 1.42, -0.62], 0.03);
    tail(b, k * 0.42, 0.72, -1.72, 0.14, 0.14); lamp(b, [k * 0.3, 0.84, 1.75], 0.09);
    b.box(P, [0.05, 0.62, 0.7], [k * 0.78, 1.42, -2.0], [-0.25, 0, 0]);
  }
  b.bar(F.chrome, [-0.3, 1.42, -0.62], [0.3, 1.42, -0.62], 0.03);
  b.box(P, [1.6, 0.05, 0.5], [0, 1.72, -2.1], [-0.14, 0, 0]);
  pole(b, [-0.72, 2.95, -2.35], [-0.7, 1.6, -2.05]);
  return b.build();
}

/** Six-Toe: a six-wheeled hauler dragging its own wreckage. */
function sixer(): BufferGeometry {
  const b = new Builder(), P = finish(0x37506b, 0.25, 0.5, 0.7), W = finish(0xc7bfa8, 0.1, 0.7, 0.5), R = F.rusty;
  b.box(F.iron, [1.1, 0.2, 5.0], [0, 0.6, -0.2]);
  b.wedge(P, [1.6, 0.95, 1.05], [0.9, 0.78], [0, -0.05], [0, 1.2, 0.95]);
  b.wedge(F.glass, [1.5, 0.42, 1.09], [0.92, 0.84], [0, -0.03], [0, 1.44, 0.95]);
  b.wedge(P, [1.3, 0.56, 0.95], [0.85, 0.95], [0, -0.02], [0, 0.98, 1.85]);
  b.box(F.chrome, [0.9, 0.44, 0.04], [0, 0.98, 2.34]);
  for (let i = 0; i < 7; i++) b.box(F.black, [0.04, 0.4, 0.05], [-0.36 + i * 0.12, 0.98, 2.35], [0, 0, 0], 0.008);
  b.cyl(W, 0.6, 2.3, [0, 1.36, -1.35], [Math.PI / 2, 0, 0], 24);
  for (const z of [-0.4, -1.35, -2.3]) b.torus(R, 0.61, 0.035, [0, 1.36, z]);
  b.sphere(W, 0.58, [0, 1.36, -2.42], 18);
  for (const k of [-1, 1]) {
    b.cyl(F.chrome, 0.085, 1.9, [k * 0.78, 1.6, 0.3], [-0.04, 0, 0], 14).cyl(F.steel, 0.12, 0.7, [k * 0.78, 1.3, 0.3], [-0.04, 0, 0], 14).cyl(F.black, 0.07, 0.02, [k * 0.78, 2.56, 0.26], [0, 0, 0], 12);
    fender(b, P, k * 0.9, 1.75, 0.66, 0.36, 0.4, 2.7);
    b.box(R, [0.4, 0.05, 2.2], [k * 0.9, 1.26, -1.55]).box(R, [0.4, 0.4, 0.04], [k * 0.9, 0.95, -2.66], [0.2, 0, 0]);
    lamp(b, [k * 0.62, 1.02, 2.3], 0.13); tail(b, k * 0.42, 0.72, -2.72, 0.24, 0.12);
    b.bar(R, [k * 0.5, 0.75, -0.2], [k * 0.52, 1.3, -0.2], 0.04);
  }
  b.box(F.steel, [1.8, 0.26, 0.14], [0, 0.6, 2.42]);
  b.box(F.iron, [1.0, 0.1, 0.12], [0, 0.72, -2.68]);
  for (const x of [-0.45, 0, 0.45]) lamp(b, [x, 1.76, 1.2], 0.09);
  pole(b, [-0.8, 3.2, -2.75], [-0.85, 1.2, -2.5]);
  return b.build();
}

const back = (x: number, y: number, z: number, up = 0.2): { p: V3; d: V3 } => ({ p: [x, y, z], d: [0, up, -1] });
const four = (x: number, zf: number, zr: number, r: number, w: number, rr = r, rw = w): WheelSpec[] => [
  { x: x, z: zf, r, w }, { x: -x, z: zf, r, w }, { x: x, z: zr, r: rr, w: rw }, { x: -x, z: zr, r: rr, w: rw },
];

export const PLAYER: CarSpec = {
  name: 'YOU', tint: '#35b8b0', body: buggy, rim: finish(0x9a8f80, 0.9, 0.4, 0.45), spokes: 6,
  wheels: four(0.98, 1.42, -1.36, 0.47, 0.4, 0.57, 0.54),
  exhausts: [back(-0.49, 1.14, -2.1), back(-0.26, 1.09, -2.1), back(0.26, 1.09, -2.1), back(0.49, 1.14, -2.1)],
  flag: [-0.52, 2.98, -1.78], mass: 1, half: [2.15, 1.12],
};

export const RIVALS: CarSpec[] = [
  { flag: [-0.7, 3.05, -2.3], name: 'PLOWJAW', tint: '#d9782a', body: plow, rim: F.rusty, spokes: 5, wheels: four(0.95, 1.3, -1.35, 0.54, 0.4), exhausts: [{ p: [-0.62, 2.22, -0.72], d: [0, 1, -0.6] }, { p: [0.62, 2.22, -0.72], d: [0, 1, -0.6] }], mass: 1.35, half: [2.4, 1.05] },
  { flag: [-0.74, 2.75, -2.3], name: 'MOTHER RUST', tint: '#c23a30', body: muscle, rim: F.chrome, spokes: 5, wheels: four(0.92, 1.35, -1.4, 0.42, 0.32, 0.5, 0.42), exhausts: [back(-1, 0.34, -0.95, 0), back(1, 0.34, -0.95, 0)], mass: 1.1, half: [2.25, 1.02] },
  { flag: [-0.7, 3.5, -2.0], name: 'TIN PRIEST', tint: '#a9a68f', body: van, rim: F.iron, spokes: 8, wheels: four(0.95, 1.25, -1.3, 0.5, 0.36), exhausts: [back(-0.82, 0.5, -2.12), back(0.82, 0.5, -2.12)], mass: 1.3, half: [2.05, 1.02] },
  { flag: [-0.72, 2.95, -2.35], name: 'NEEDLE', tint: '#e0b92f', body: needle, rim: F.chrome, spokes: 12, wheels: four(0.92, 2.05, -1.2, 0.38, 0.24, 0.6, 0.56), exhausts: [back(0, 1.12, -2.45, 0)], mass: 0.85, half: [2.5, 1.05] },
  { flag: [-0.8, 3.2, -2.75], name: 'SIX-TOE', tint: '#5f86b3', body: sixer, rim: finish(0xa39b88, 0.8, 0.5, 0.6), spokes: 6, wheels: [...four(0.92, 1.75, -1.1, 0.5, 0.38), { x: 0.92, z: -2.1, r: 0.5, w: 0.38 }, { x: -0.92, z: -2.1, r: 0.5, w: 0.38 }], exhausts: [{ p: [-0.78, 2.58, 0.26], d: [0, 1, -0.6] }, { p: [0.78, 2.58, 0.26], d: [0, 1, -0.6] }], mass: 1.5, half: [2.6, 1.0] },
];
