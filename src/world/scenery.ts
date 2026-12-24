import { BufferAttribute, BufferGeometry, Color, CylinderGeometry, Group, IcosahedronGeometry, InstancedMesh, Matrix4, Mesh, Quaternion, Vector3, type Material, type Object3D } from 'three';
import { noise3, rng } from '../core/math';
import { Builder, F, finish } from '../vehicles/kit';
import { clusters } from './cliffs';
import type { Solid } from './solid';
import type { Terrain } from './terrain';
import type { Track } from './track';

type V3 = [number, number, number];
export interface Post { x: number; y: number; z: number; r: number; quiet?: boolean }
/** An instanced patch of plants. `far` patches may be thinned out; the others stand where cars can hit them. */
export interface Patch { mesh: InstancedMesh; full: BufferGeometry; light: BufferGeometry; count: number; far: boolean }
export interface Scenery { group: Group; patches: Patch[]; posts: Post[]; casters: Object3D[]; crowd: Mesh[]; /** Barriers and the like. */ furniture: InstancedMesh[] }

const Q = new Quaternion(), S = new Vector3(), P = new Vector3(), M = new Matrix4(), UP = new Vector3(0, 1, 0);

/** For plants the finish means: sway in the wind, roughness, brightness inside the crown. */
const leaf = (color: number, sway = 1, shade = 1) => finish(color, sway, 0.75, shade);
const bark = (color: number) => finish(color, 0, 0.92, 0.9);

function blob(r: number, detail: number, seed: number, squash = 0.8): BufferGeometry {
  const g = new IcosahedronGeometry(1, detail), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = r * (1 + 0.38 * noise3(x * 1.9 + seed * 7, y * 1.9, z * 1.9));
    p.setXYZ(i, x * k, y * k * squash, z * k);
  }
  // Round shading even on the coarse version.
  if (detail === 0) { const n = g.attributes.normal; for (let i = 0; i < p.count; i++) { P.set(p.getX(i), p.getY(i) / squash, p.getZ(i)).normalize(); n.setXYZ(i, P.x, P.y, P.z); } }
  return g;
}

/** A drooping blade from the origin along +z. */
function blade(length: number, width: number, rise: number, droop: number, segs: number): BufferGeometry {
  const pos: number[] = [], nor: number[] = [], idx: number[] = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs, w = width * Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.88)) * 0.5 + 0.01, y = rise * t - droop * t * t, z = length * t * (1 - 0.18 * t);
    pos.push(-w, y - w * 0.35, z, 0, y, z, w, y - w * 0.35, z);
    nor.push(-0.35, 0.93, 0, 0, 1, 0.1, 0.35, 0.93, 0);
    if (i) for (const k of [0, 1]) { const a = (i - 1) * 3 + k, b = a + 3; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3));
  g.setIndex(idx);
  g.setAttribute('uv', new BufferAttribute(new Float32Array((pos.length / 3) * 2), 2));
  return g;
}

function pine(light: boolean, seed: number): BufferGeometry {
  const b = new Builder(), R = rng(seed), n = light ? 3 : 5, H = 8.5;
  b.cyl(bark(0x4a3626), [0.10, 0.24], 2.4, [0, 0.9, 0], [0, 0, 0], light ? 4 : 7);
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), r = 2.15 * (1 - t * 0.78), h = H * 0.42 * (1 - t * 0.35), g = new CylinderGeometry(0.02, r, h, light ? 6 : 10, 1, true), p = g.attributes.position;
    for (let k = 0; k < p.count; k++) if (p.getY(k) < 0) { const j = 1 + (R() - 0.5) * 0.34; p.setXYZ(k, p.getX(k) * j, p.getY(k) - R() * 0.35, p.getZ(k) * j); }
    g.computeVertexNormals();
    b.add(g, leaf([0x1c3a2c, 0x23462f, 0x2a5136][i % 3], 0.35 + t * 0.5, 0.55 + t * 0.5), [0, 1.9 + t * (H - 3.6) + h * 0.2, 0], [0, R() * 6, 0]);
  }
  return b.build();
}

function broadleaf(light: boolean, seed: number): BufferGeometry {
  const b = new Builder(), R = rng(seed), H = 9 + R() * 3, lean = (R() - 0.5) * 1.6;
  b.bar(bark(0x5b4a35), [0, -0.5, 0], [lean * 0.4, H * 0.55, 0], 0.34, light ? 4 : 8).bar(bark(0x5b4a35), [lean * 0.4, H * 0.55, 0], [lean, H * 0.82, 0.3], 0.22, light ? 4 : 7);
  if (!light) for (let i = 0; i < 4; i++) { const a = i * 1.6 + R(); b.bar(bark(0x4d3f2e), [Math.sin(a) * 1.1, -0.3, Math.cos(a) * 1.1], [0, 1.6, 0], 0.13, 4); } // buttress roots
  const tones = [0x2c5a1c, 0x3a6e22, 0x4b8429, 0x24491a], n = light ? 3 : 6;
  for (let i = 0; i < n; i++) {
    const a = i * 2.4 + R(), d = i ? 1.6 + R() * 1.4 : 0, r = (i ? 1.9 : 2.7) + R() * 0.7;
    b.add(blob(r * (light ? 1.22 : 1), light ? 0 : 1, seed + i, 0.72), leaf(tones[i % 4], 0.6, i ? 0.72 + R() * 0.35 : 1), [lean + Math.sin(a) * d, H * 0.86 + (R() - 0.35) * 2, Math.cos(a) * d]);
  }
  return b.build();
}

function palm(light: boolean, seed: number): BufferGeometry {
  const b = new Builder(), R = rng(seed), H = 7 + R() * 3, dx = 0.8 + R() * 1.4;
  const at = (t: number): V3 => [dx * t * t, H * t, 0], segs = light ? 2 : 5;
  for (let i = 0; i < segs; i++) b.bar(bark(0x6d5a40), at(i / segs), at((i + 1) / segs), 0.2 - 0.02 * i, light ? 4 : 7);
  const n = light ? 7 : 11;
  for (let i = 0; i < n; i++) {
    const g = blade(3.4 + R() * 0.8, light ? 1.1 : 0.85, 1.2 + R() * 0.7, 2.5 + R() * 0.9, light ? 2 : 5).rotateY((i / n) * 6.283 + R() * 0.3);
    b.add(g, leaf([0x3f7a22, 0x54902c, 0x336a1f][i % 3], 1, 0.75 + R() * 0.3), at(1));
  }
  return b.build();
}

function fern(light: boolean, seed: number): BufferGeometry {
  const b = new Builder(), R = rng(seed), n = light ? 5 : 9;
  for (let i = 0; i < n; i++)
    b.add(blade(0.9 + R() * 0.8, 0.42, 0.9 + R() * 0.5, 1.0 + R() * 0.4, light ? 1 : 3).rotateY((i / n) * 6.283 + R() * 0.5), leaf([0x3c7a24, 0x4f9130, 0x2d5f1d][i % 3], 0.8, 0.7 + R() * 0.35));
  return b.build();
}

/** Waist-high to head-high thicket. */
function thicket(light: boolean, seed: number): BufferGeometry {
  const b = new Builder(), R = rng(seed), n = light ? 2 : 4;
  for (let i = 0; i < n; i++) b.add(blob((0.8 + R() * 0.5) * (light ? 1.2 : 1), light ? 0 : 1, seed + i, 0.9), leaf([0x2b5a1b, 0x3d7424, 0x234a18][i % 3], 0.5, 0.7 + R() * 0.3), [(R() - 0.5) * 1.8, 0.5 + R() * 0.8, (R() - 0.5) * 1.8]);
  for (let i = 0; i < (light ? 3 : 7); i++) b.add(blade(1.5 + R(), 0.5, 1.5 + R() * 0.6, 1.2, light ? 1 : 3).rotateY(R() * 6.283), leaf(0x4c8a2c, 0.9, 0.95), [0, 0.6, 0]);
  return b.build();
}

/** A giant whose crown reaches over the road, with vines hanging from it. */
function giant(light: boolean, seed: number): BufferGeometry {
  const b = new Builder(), R = rng(seed), H = 17;
  b.bar(bark(0x54452f), [0, -0.5, 0], [0.4, H * 0.6, 0], 0.62, light ? 5 : 10).bar(bark(0x54452f), [0.4, H * 0.6, 0], [0, H * 0.85, 0.5], 0.4, light ? 4 : 8);
  for (let i = 0; i < 5; i++) { const a = i * 1.257 + R() * 0.4; b.bar(bark(0x4a3c29), [Math.sin(a) * 1.9, -0.4, Math.cos(a) * 1.9], [0, 2.6, 0], 0.22, 4); }
  const n = light ? 5 : 9;
  for (let i = 0; i < n; i++) {
    const a = i * 2.4 + R() * 0.5, d = i ? 3.2 + R() * 2.4 : 0, r = (i ? 2.7 : 3.6) + R();
    b.add(blob(r * (light ? 1.15 : 1), light ? 0 : 1, seed + i, 0.55), leaf([0x2a5a1c, 0x3b7223, 0x20451a][i % 3], 0.5, i ? 0.7 + R() * 0.35 : 1), [Math.sin(a) * d, H * 0.86 + (R() - 0.5) * 2.6, Math.cos(a) * d]);
  }
  for (let i = 0; i < (light ? 3 : 9); i++) { const a = R() * 6.283, d = 2 + R() * 3.4, x = Math.sin(a) * d, z = Math.cos(a) * d, l = 4 + R() * 5; b.bar(leaf(0x3b5a24, 0.25, 0.7), [x, H * 0.82, z], [x + (R() - 0.5), H * 0.82 - l, z + (R() - 0.5)], 0.05, 3); }
  return b.build();
}

/** Swamp cypress: a flared foot, a thin crown and long beards of moss. */
function cypress(light: boolean, seed: number): BufferGeometry {
  const b = new Builder(), R = rng(seed), H = 12 + R() * 3, wood = bark(0x4a4436);
  b.cyl(wood, [0.34, 1.05], 2.6, [0, 0.9, 0], [0, 0, 0], light ? 6 : 10).bar(wood, [0, 1.8, 0], [0.3, H * 0.9, 0], 0.33, light ? 4 : 8);
  for (let i = 0; i < (light ? 2 : 4); i++) { const a = i * 1.7 + R(), d = 1.3 + R(); b.cone(wood, 0.16, 0.9 + R() * 0.7, [Math.sin(a) * d, 0.3, Math.cos(a) * d], [0, 0, 0], 5); } // knees
  const n = light ? 4 : 7;
  for (let i = 0; i < n; i++) {
    const a = i * 2.4 + R(), d = 1.2 + R() * 1.9, y = H * (0.66 + 0.32 * (i / n)), x = Math.sin(a) * d, z = Math.cos(a) * d;
    b.bar(wood, [0.2, y - 0.9, 0], [x, y, z], 0.09, 4);
    b.add(blob(1.25 + R() * 0.7, light ? 0 : 1, seed + i, 0.45), leaf([0x3f5a30, 0x4c6838, 0x364e2a][i % 3], 0.5, 0.75 + R() * 0.3), [x, y + 0.25, z]);
    for (let k = 0; k < (light ? 1 : 3); k++) { const l = 1.4 + R() * 1.9; b.add(blade(l, 0.34, 0, 0, 2).rotateX(Math.PI / 2), leaf(0x76836a, 0.35, 0.9), [x + (R() - 0.5) * 1.6, y, z + (R() - 0.5) * 1.6], [0, R() * 3, 0]); }
  }
  return b.build();
}
/** Drowned and bare. */
function deadTree(light: boolean, seed: number): BufferGeometry {
  const b = new Builder(), R = rng(seed), H = 6 + R() * 4, wood = bark(0x6d675a);
  b.bar(wood, [0, -0.6, 0], [0.4, H * 0.6, 0.2], 0.24, light ? 4 : 7).bar(wood, [0.4, H * 0.6, 0.2], [0.1, H, -0.3], 0.13, light ? 3 : 6);
  for (let i = 0; i < (light ? 4 : 8); i++) { const a = i * 2.2 + R(), y = H * (0.4 + 0.5 * R()), l = 1 + R() * 1.8, e: V3 = [Math.sin(a) * l, y + 0.5 + R(), Math.cos(a) * l]; b.bar(wood, [0.25, y, 0], e, 0.055, 3).bar(wood, e, [e[0] * 1.3, e[1] + R() * 0.7, e[2] * 1.2], 0.03, 3); }
  return b.build();
}
/** Reeds with brown heads, for the water's edge. */
function reeds(light: boolean, seed: number): BufferGeometry {
  const b = new Builder(), R = rng(seed);
  for (let i = 0; i < (light ? 7 : 14); i++) {
    const x = (R() - 0.5) * 1.5, z = (R() - 0.5) * 1.5, h = 1.5 + R() * 0.9;
    b.add(blade(0.35, 0.07, h, 0.12, 2).rotateY(R() * 6.283), leaf([0x5d7a35, 0x6f8a3f, 0x4d6a2c][i % 3], 0.9, 0.9), [x, 0, z]);
    if (i % 3 === 0) b.bar(leaf(0x6f7d45, 0.8, 0.9), [x, 0, z], [x, h, z], 0.014, 3).cyl(leaf(0x4a2c17, 0.8, 0.9), 0.045, 0.24, [x, h + 0.05, z], [0, 0, 0], 5);
  }
  return b.build();
}
/** A raft of lily pads, some in flower. Lies at the water line. */
function lilies(light: boolean, seed: number): BufferGeometry {
  const b = new Builder(), R = rng(seed);
  for (let i = 0; i < (light ? 6 : 11); i++) {
    const x = (R() - 0.5) * 3.4, z = (R() - 0.5) * 3.4, r = 0.22 + R() * 0.26;
    b.cyl(leaf([0x3f7a35, 0x4c8a3c, 0x356a2e][i % 3], 0.01, 1), r, 0.02, [x, 0.03, z], [0, 0, 0], light ? 6 : 9);
    if (i % 4 === 0) for (let k = 0; k < (light ? 1 : 6); k++) b.add(blade(0.2, 0.12, 0.16, 0.04, 1).rotateY(k * 1.05), leaf(k % 2 ? 0xf3e6ee : 0xe9a9c4, 0.01, 1), [x, 0.05, z]);
  }
  return b.build();
}

/** Saguaro with raised arms. */
function cactus(light: boolean, seed: number): BufferGeometry {
  const b = new Builder(), R = rng(seed), H = 3.4 + R() * 1.6, skin = finish(0x4f6b35, 0, 0.85, 0.95), ribs = light ? 6 : 10;
  b.cyl(skin, [0.24, 0.30], H, [0, H / 2 - 0.2, 0], [0, 0, 0], ribs).sphere(skin, 0.24, [0, H - 0.2, 0], ribs);
  for (let i = 0; i < 2 + Math.floor(R() * 2); i++) {
    const a = i * 2.6 + R(), y = H * (0.35 + 0.25 * R()), x = Math.sin(a) * 0.75, z = Math.cos(a) * 0.75, up = 0.8 + R() * 1.1;
    b.bar(skin, [0, y, 0], [x, y + 0.12, z], 0.15, light ? 5 : 8).bar(skin, [x, y + 0.05, z], [x, y + up, z], 0.15, light ? 5 : 8).sphere(skin, 0.15, [x, y + up, z], light ? 5 : 8);
  }
  if (!light) for (let i = 0; i < 5; i++) b.sphere(finish(0xc94f6a, 0, 0.7, 1), 0.06, [(R() - 0.5) * 0.3, H + 0.02, (R() - 0.5) * 0.3], 5);
  return b.build();
}
/** Low round cacti in a clump. */
function barrels(light: boolean, seed: number): BufferGeometry {
  const b = new Builder(), R = rng(seed);
  for (let i = 0; i < 4; i++) { const r = 0.2 + R() * 0.2, x = (R() - 0.5) * 1.1, z = (R() - 0.5) * 1.1; b.sphere(finish(0x5f7a3a, 0, 0.85, 0.95), r, [x, r * 0.75, z], light ? 6 : 10).sphere(finish(0xe0b13a, 0, 0.7, 1), r * 0.3, [x, r * 1.65, z], 5); }
  return b.build();
}
/** What is left of a big animal: skull with horns, spine and ribs. */
function bones(): BufferGeometry {
  const b = new Builder(), B = F.bone;
  for (let i = 0; i < 7; i++) {
    const z = -i * 0.34, h = 0.75 - Math.abs(i - 2.5) * 0.09;
    b.box(B, [0.12, 0.12, 0.22], [0, h, z], [0, 0, 0], 0);
    for (const k of [-1, 1]) b.bar(B, [0, h, z], [k * 0.42, h * 0.72, z - 0.05], 0.028, 4).bar(B, [k * 0.42, h * 0.72, z - 0.05], [k * 0.34, 0.02, z - 0.1], 0.024, 4);
  }
  b.wedge(B, [0.34, 0.26, 0.62], [0.7, 0.8], [0, 0], [0.1, 0.22, 0.75], [0.25, 0.3, 0]);
  for (const k of [-1, 1]) b.bar(B, [0.1 + k * 0.16, 0.32, 0.55], [0.1 + k * 0.62, 0.42, 0.5], 0.045, 5).bar(B, [0.1 + k * 0.62, 0.42, 0.5], [0.1 + k * 0.78, 0.78, 0.62], 0.028, 5).box(F.black, [0.09, 0.08, 0.05], [0.1 + k * 0.1, 0.26, 0.98], [0, 0.3, 0], 0);
  return b.build();
}

function roundTree(light: boolean, seed: number): BufferGeometry {
  const b = new Builder(), R = rng(seed), H = 6 + R() * 2;
  b.bar(bark(0x4b3a2a), [0, -0.4, 0], [0, H * 0.6, 0], 0.22, light ? 4 : 7);
  const n = light ? 2 : 4;
  for (let i = 0; i < n; i++) b.add(blob((i ? 1.7 : 2.6) * (light ? 1.15 : 1), light ? 0 : 1, seed + i, 0.95), leaf([0x35592a, 0x426a30, 0x2d4c24][i % 3], 0.4, i ? 0.85 : 1), [i ? (R() - 0.5) * 3 : 0, H * 0.75 + (i ? (R() - 0.4) * 2.2 : 0), i ? (R() - 0.5) * 3 : 0]);
  return b.build();
}

/** A handful of grass blades. */
export function grassTuft(tall: number, colors: number[], fine = false, thin = false): BufferGeometry {
  const b = new Builder(), R = rng(12);
  for (let i = 0; i < (thin ? 5 : fine ? 10 : 7); i++) b.add(blade((fine ? 0.10 + R() * 0.12 : 0.22 + R() * 0.3) * tall, (fine ? 0.022 : 0.075) * (thin ? 1.5 : 1), (0.34 + R() * 0.3) * tall, (fine ? 0.05 : 0.16) * tall, thin ? 1 : 2).rotateY((i / 7) * 6.283 + R()), leaf(colors[i % colors.length], 0.7, 0.8 + R() * 0.25), [(R() - 0.5) * (fine ? 0.5 : 0.3), 0, (R() - 0.5) * (fine ? 0.5 : 0.3)]);
  return b.build();
}

/** Wooded hills all round, so the land does not end in a bare line. */
export function buildHills(track: Track, material: Material): Mesh {
  const { cx, cz, hx, hz } = track.bounds, high = track.def.biome === 2 ? 95 : 34, pos: number[] = [], col: number[] = [], mat: number[] = [], idx: number[] = [], seg = 220, rows = 9;
  const c = new Color(), woods = track.def.biome === 2 ? [0x2c5220, 0x3a6428] : [0x36542c, 0x6d8a45];
  for (let a = 0; a <= seg; a++) {
    const th = (a / seg) * Math.PI * 2, ex = Math.sin(th), ez = Math.cos(th);
    for (let r = 0; r <= rows; r++) {
      const u = r / rows, d = 200 + u * 620, x = cx + ex * (hx + d), z = cz + ez * (hz + d);
      const n = 0.5 + 0.5 * noise3(ex * 2.6 + 3, ez * 2.6, u * 1.6), fine = noise3(x * 0.02, z * 0.02, 2.2), y = -6 + Math.sin(Math.min(1, u * 1.25) * Math.PI * 0.5) * high * (0.25 + 0.95 * n) + fine * high * 0.10;
      pos.push(x, y, z);
      // Fields and woods for England, forest only for the jungle.
      c.set(noise3(x * 0.006, z * 0.006, 8.1) + fine * 0.3 > 0.02 ? woods[0] : woods[1]);
      col.push(c.r, c.g, c.b); mat.push(0, 0.95, 1, 0);
      if (a && r) { const p = (a - 1) * (rows + 1) + r - 1, q = p + rows + 1; idx.push(p, q, p + 1, p + 1, q, q + 1); }
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('color', new BufferAttribute(new Float32Array(col), 3));
  g.setAttribute('aMat', new BufferAttribute(new Float32Array(mat), 4));
  g.setIndex(idx); g.computeVertexNormals();
  return new Mesh(g, material);
}

export function buildScenery(track: Track, terrain: Terrain, solid: Solid | null, leafMat: Material, metal: Material, metalMany: Material): Scenery {
  const group = new Group(), patches: Patch[] = [], posts: Post[] = [], casters: Object3D[] = [], crowd: Mesh[] = [], furniture: InstancedMesh[] = [], R = rng(33), biome = track.def.biome;
  const tp = { i: 0, s: 0, lat: 0 }, skeleton = biome === 0 ? bones() : new BufferGeometry();

  type Spot = { x: number; y: number; z: number; r: number; far: boolean };
  /** Bucket plants into squares, so culling and detail levels have something to work with: small ones by the road, large ones behind. */
  const plant = (full: BufferGeometry, light: BufferGeometry, spots: { x: number; y: number; z: number; r: number; far: boolean }[]) => {
    const cells = new Map<string, typeof spots>();
    for (const s of spots) { const size = s.far ? 190 : 95, k = `${Math.floor(s.x / size)},${Math.floor(s.z / size)},${s.far}`; (cells.get(k) ?? cells.set(k, []).get(k)!).push(s); }
    for (const list of cells.values()) {
      const m = new InstancedMesh(full, leafMat, list.length);
      list.forEach((s, i) => m.setMatrixAt(i, M.compose(P.set(s.x, s.y - 0.1, s.z), Q.setFromAxisAngle(UP, R() * 6.283), S.set(s.r, s.r * (0.88 + R() * 0.3), s.r))));
      m.castShadow = m.receiveShadow = true;
      m.computeBoundingSphere();
      group.add(m);
      patches.push({ mesh: m, full, light, count: list.length, far: list[0].far });
    }
  };
  /** A free spot beside the road, `gap` metres past its edge at least. */
  const spot = (s: number, side: number, d: number, gap: number) => {
    const i = track.index(s);
    track.at(s, side * (track.wall(i, side) + d), P);
    const { x, z } = P;
    track.project(x, z, -1, tp);
    const free = Math.abs(tp.lat) - track.wall(tp.i, tp.lat), y = terrain.ground(x, z);
    if (free < gap || y < 0.22 || (solid && solid.distance(x, z) < 1)) return null;
    return { x, y, z, free };
  };
  const forest = (kinds: [(light: boolean, seed: number) => BufferGeometry, number][], step: number, rows: number, depth: number, gap: number, size: [number, number], trunk: number) => {
    const lists = kinds.map(() => [] as { x: number; y: number; z: number; r: number; far: boolean }[]), total = kinds.reduce((a, k) => a + k[1], 0);
    for (let s = 0; s < track.length; s += step) for (const side of [-1, 1]) for (let k = 0; k < rows; k++) {
      if (track.def.biome !== 2 && noise3(s * 0.02, side * 9, 4.4) < -0.12) continue; // clearings
      const p = spot(s + R() * step, side, gap + R() ** 1.5 * depth, gap);
      if (!p) continue;
      let pick = R() * total, n = 0;
      while ((pick -= kinds[n][1]) > 0 && n < kinds.length - 1) n++;
      const r = size[0] + R() * (size[1] - size[0]), far = p.free > 15;
      lists[n].push({ ...p, r, far });
      if (trunk && !far) posts.push({ x: p.x, y: p.y, z: p.z, r: trunk * r });
    }
    kinds.forEach(([make], n) => plant(make(false, n + 3), make(true, n + 3), lists[n]));
  };

  if (biome === 0) {
    forest([[(l) => cactus(l, 3), 3], [(l) => cactus(l, 8), 3], [(l) => barrels(l, 5), 2]], 13, 1, 34, 2.2, [0.8, 1.3], 0.32);
    const at: Matrix4[] = [];
    for (let s = 90; s < track.length; s += 170 + R() * 120) { const p = spot(s, R() < 0.5 ? -1 : 1, 2 + R() * 7, 1.4); if (p) at.push(new Matrix4().compose(P.set(p.x, p.y - 0.05, p.z), Q.setFromAxisAngle(UP, R() * 6.283), S.setScalar(1.1 + R() * 0.7))); }
    for (let k = 0; k < at.length; k += 2) { const part = at.slice(k, k + 2), m = new InstancedMesh(skeleton, metalMany, part.length); part.forEach((x, i) => m.setMatrixAt(i, x)); m.castShadow = m.receiveShadow = true; m.computeBoundingSphere(); group.add(m); furniture.push(m); }
  }
  if (biome === 1) forest([[(l) => pine(l, 3), 1], [(l) => pine(l, 8), 1]], 5.5, 2, 75, 3, [0.7, 1.55], 0.34);
  if (biome === 2) {
    forest([[(l) => giant(l, 21), 1]], 21, 1, 9, 2.2, [0.8, 1.2], 0.75);
    forest([[(l) => broadleaf(l, 4), 3], [(l) => broadleaf(l, 9), 3], [(l) => cypress(l, 5), 3], [(l) => cypress(l, 12), 3], [(l) => palm(l, 5), 0.8], [(l) => deadTree(l, 6), 1.2]], 4.6, 4, 58, 1.6, [0.8, 1.55], 0.42);
    forest([[(l) => thicket(l, 2), 1], [(l) => thicket(l, 7), 1]], 3.2, 2, 26, 1.4, [0.8, 1.9], 0);
    forest([[(l) => fern(l, 2), 1], [(l) => fern(l, 6), 1]], 3, 2, 9, 0.2, [0.8, 1.9], 0);
    // The pools: reeds in the shallows, lily pads on open water, drowned trunks here and there.
    const shore: Spot[] = [], pads: Spot[] = [], drowned: Spot[] = [];
    for (const w of track.water) for (let i = 0; i < w.halfLen * 5; i++) {
      track.at(w.s + (R() - 0.5) * 2.6 * w.halfLen, w.lat + (R() - 0.5) * 3 * w.halfWid, P);
      const { x, z } = P, y = terrain.ground(x, z);
      track.project(x, z, -1, tp);
      if (Math.abs(tp.lat) < track.def.road + 1.5) continue;
      if (y > -0.14 && y < 0.24) shore.push({ x, y, z, r: 0.8 + R() * 0.6, far: false });
      else if (y < -0.22 && Math.abs(tp.lat) > track.wall(tp.i, tp.lat) && R() < 0.6) pads.push({ x, y: 0.09, z, r: 0.8 + R() * 0.7, far: false });
      else if (y < -0.2 && Math.abs(tp.lat) > track.wall(tp.i, tp.lat) + 2 && R() < 0.12) { drowned.push({ x, y, z, r: 0.7 + R() * 0.5, far: false }); posts.push({ x, y, z, r: 0.35 }); }
    }
    plant(reeds(false, 4), reeds(true, 4), shore); plant(lilies(false, 7), lilies(true, 7), pads); plant(deadTree(false, 9), deadTree(true, 9), drowned);
  }
  if (biome === 3) {
    forest([[(l) => roundTree(l, 4), 1], [(l) => roundTree(l, 7), 1]], 9, 2, 70, 34, [0.8, 1.5], 0.3);
    circuit();
  }
  if (biome === 1 || biome === 2) for (const p of patches) casters.push(p.mesh);

  /** Barriers, stands and the pit building. */
  function circuit() {
    const L = track.length, white = finish(0xd9dde0, 0.1, 0.55), grey = finish(0x8b9096, 0.6, 0.45), dark = finish(0x23272c, 0.3, 0.5), glass = finish(0x1d2a36, 0.3, 0.08);
    const clear = (x: number, z: number, d: number) => { track.project(x, z, -1, tp); return Math.abs(tp.lat) >= d; };
    // Steel barrier, four metres per piece.
    const railGeo = (() => { const b = new Builder(); for (const y of [0.5, 0.82]) b.box(grey, [0.07, 0.26, 4.05], [0, y, 0]); b.box(dark, [0.1, 1.0, 0.1], [0, 0.45, 0]); return b.build(); })();
    const tyre = (c: number) => { const b = new Builder(); for (let i = 0; i < 3; i++) b.cyl(i === 1 ? finish(c, 0, 0.8) : F.rubber, [0.46, 0.5], 0.3, [0, 0.16 + i * 0.32, 0], [0, 0, 0], 9); return b.build(); };
    const rails: Matrix4[] = [], stacks: Matrix4[] = [];
    for (let s = 0; s < L; s += 4) for (const side of [-1, 1]) {
      track.at(s, side * 29, P);
      if (!clear(P.x, P.z, 27.5)) continue;
      const y = terrain.height(P.x, P.z);
      rails.push(new Matrix4().compose(P.setY(y), Q.setFromAxisAngle(UP, track.heading(s)), S.set(1, 1, 1)));
      for (const d of [-1.4, 0, 1.4]) { track.at(s + d, side * 29, P); posts.push({ x: P.x, y, z: P.z, r: 0.75, quiet: true }); }
      const c = track.curv[track.index(s)];
      if (Math.abs(c) > 0.008 && Math.sign(c) === -side) for (const d of [-1.5, -0.5, 0.5, 1.5]) {
        track.at(s + d, side * 27.9, P);
        stacks.push(new Matrix4().compose(P.setY(terrain.height(P.x, P.z)), Q.identity(), S.set(1, 1, 1)));
      }
    }
    const repeat = (geo: BufferGeometry, ms: Matrix4[], per: number) => {
      for (let k = 0; k < ms.length; k += per) {
        const part = ms.slice(k, k + per), m = new InstancedMesh(geo, metalMany, part.length);
        part.forEach((x, i) => m.setMatrixAt(i, x));
        m.castShadow = m.receiveShadow = true;
        m.computeBoundingSphere(); group.add(m); furniture.push(m);
      }
    };
    repeat(railGeo, rails, 40);
    // Painted boards in front of the barrier, in runs along the straights.
    const paints = [[0xf2f2ee, 0xc8252c], [0x1d3f8f, 0xf2f2ee], [0xf0b81e, 0x1c1c20], [0x1f7a4a, 0xf2f2ee]].map(([bg, fg]) => { const b = new Builder(); b.box(finish(bg, 0, 0.6), [0.06, 0.95, 3.9], [0, 0.5, 0], [0, 0, 0], 0); for (const z of [-1.2, 0, 1.2]) b.box(finish(fg, 0, 0.6), [0.08, 0.34, 0.8], [0, 0.52, z], [0.35, 0, 0], 0); return { g: b.build(), at: [] as Matrix4[] }; });
    for (let s = 0; s < L; s += 4) for (const side of [-1, 1]) {
      const run = Math.floor((s + (side > 0 ? 90 : 0)) / 180);
      if ((s + (side > 0 ? 90 : 0)) % 180 > 72 || Math.abs(track.curv[track.index(s)]) > 0.004) continue;
      track.at(s, side * 28.6, P);
      if (clear(P.x, P.z, 27.5)) paints[run % 4].at.push(new Matrix4().compose(P.setY(terrain.height(P.x, P.z)), Q.setFromAxisAngle(UP, track.heading(s)), S.set(1, 1, 1)));
    }
    for (const p of paints) repeat(p.g, p.at, 20);
    repeat(tyre(0xc22a22), stacks.filter((_, i) => i % 4 < 2), 60); repeat(tyre(0xe8e8e6), stacks.filter((_, i) => i % 4 >= 2), 60);

    const put = (g: BufferGeometry, s: number, lat: number, turn = 0) => {
      const m = new Mesh(g, metal);
      track.at(s, lat, m.position);
      m.position.y = terrain.height(m.position.x, m.position.z);
      m.rotation.y = track.heading(s) + turn;
      m.castShadow = m.receiveShadow = true;
      group.add(m);
      return m;
    };
    // Grandstand, 44 m long, facing -x (the road on its right-hand side).
    const stand = () => {
      const b = new Builder(), rows = 9;
      for (let i = 0; i < rows; i++) b.box(i % 2 ? grey : white, [1.1, 0.55 * (i + 1), 44], [i * 1.1, 0.275 * (i + 1), 0], [0, 0, 0], 0);
      for (let k = 0; k < 6; k++) { const z = -20 + k * 8; b.bar(dark, [rows * 1.1 + 0.4, 0, z], [rows * 1.1 + 0.4, 9.4, z], 0.16).bar(dark, [rows * 1.1 + 0.4, 9.3, z], [0.6, 8.5, z], 0.12); }
      b.box(white, [11.4, 0.18, 45], [rows * 0.55 + 0.3, 9.15, 0], [0, 0, 0.07], 0).box(dark, [0.12, 1.6, 44], [-0.6, 0.8, 0], [0, 0, 0], 0);
      return b.build();
    };
    const people = () => {
      const b = new Builder(), RR = rng(5), shirts = [0xc8322b, 0x2b59b8, 0xe9e6dc, 0xf0b429, 0x2f8a4a, 0x33363c, 0xe07b2a];
      for (let i = 0; i < 9; i++) for (let z = -21; z < 21; z += 0.75) if (RR() < 0.74) b.box(finish(shirts[Math.floor(RR() * 7)], 0, 0.9), [0.34, 0.62, 0.42], [i * 1.1 + 0.1, 0.55 * (i + 1) + 0.31, z + RR() * 0.3], [0, 0, 0], 0);
      return b.build();
    };
    const sg = stand(), cg = people();
    for (const [f, side] of [[0.02, -1], [0.035, -1], [0.985, -1], [0.075, -1], [0.33, 1], [0.345, 1], [0.5, -1], [0.62, -1], [0.8, -1], [0.815, -1], [0.93, -1], [0.945, -1]] as const) {
      track.at(f * L, side * 41, P);
      if (!clear(P.x, P.z, 36)) continue;
      // Turned so the seats look at the road.
      const m = put(sg, f * L, side * 34, side > 0 ? Math.PI : 0), c = new Mesh(cg, metal);
      c.position.copy(m.position); c.rotation.copy(m.rotation);
      crowd.push(c); group.add(c);
    }
    // Pit building with its folded roof, on the inside of the start straight.
    const wing = new Builder();
    for (let k = 0; k < 13; k++) {
      const z = -78 + k * 13;
      wing.box(white, [13, 3.6, 12.6], [0, 1.8, z], [0, 0, 0], 0).box(dark, [0.2, 3.0, 9.6], [6.55, 1.55, z], [0, 0, 0], 0).box(glass, [12, 3.2, 12.8], [0.4, 5.2, z], [0, 0, 0], 0);
      wing.box(finish(0xeef1f3, 0.3, 0.35), [17, 0.35, 13.4], [0.8, 8 + Math.sin(k * 0.9) * 0.8, z], [Math.cos(k * 0.9) * 0.1, 0, 0.1], 0);
    }
    put(wing.build(), 0, 40);
    // Colliders along the building front are the barrier's.
    const gantry = new Builder();
    for (const k of [-1, 1]) gantry.box(dark, [0.5, 7.4, 0.5], [k * 10.4, 3.7, 0], [0, 0, 0], 0.04);
    gantry.box(dark, [21.4, 1.5, 0.6], [0, 7.2, 0], [0, 0, 0], 0.04);
    for (let i = 0; i < 5; i++) gantry.box(finish(0x101113, 0.2, 0.5), [0.7, 1.0, 0.16], [-3.2 + i * 1.6, 7.2, -0.36], [0, 0, 0], 0.03).cyl(finish(0xff2212, 0, 0.4, 0, 0.9), 0.24, 0.06, [-3.2 + i * 1.6, 7.2, -0.46], [Math.PI / 2, 0, 0], 14);
    put(gantry.build(), 0, 0);
    for (const k of [-1, 1]) { track.at(0, k * 10.4, P); posts.push({ x: P.x, y: terrain.height(P.x, P.z), z: P.z, r: 0.45 }); }
  }
  return { group, patches, posts, casters, crowd, furniture };
}

/** Jagged mountains around the snow map, some of them near the road. */
export function buildPeaks(track: Track, material: Material): Group {
  const R = rng(17), parts: BufferGeometry[] = [], { cx, cz, hx, hz } = track.bounds, tp = { i: 0, s: 0, lat: 0 };
  const peak = (x: number, z: number, radius: number, height: number) => {
    const seg = radius > 90 ? 44 : 26, rows = radius > 90 ? 16 : 10, pos: number[] = [], uv: number[] = [], idx: number[] = [];
    for (let a = 0; a <= seg; a++) {
      const th = (a / seg) * Math.PI * 2, ex = Math.cos(th), ez = Math.sin(th);
      for (let r = 0; r <= rows; r++) {
        const u = r / rows, d = radius * (1 - u);
        // Ridges run from the summit down; steep near the top.
        const ridge = 1 - Math.abs(noise3(ex * 2.2 + x * 0.01, ez * 2.2 + z * 0.01, u * 0.8)), px = ex * d * (0.8 + 0.4 * ridge), pz = ez * d * (0.8 + 0.4 * ridge);
        const h = height * Math.pow(u, 1.35) * (0.78 + 0.22 * ridge) + noise3(px * 0.06 + x, u * 5, pz * 0.06 + z) * height * 0.09 * (1 - u) * (r ? 1 : 0);
        pos.push(x + px, r ? h : -4, z + pz); uv.push(th * radius * 0.6, h);
        if (a && r) { const p = (a - 1) * (rows + 1) + r - 1, q = p + rows + 1; idx.push(p, p + 1, q, q, p + 1, q + 1); }
      }
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
    g.setAttribute('aFace', new BufferAttribute(new Float32Array(uv), 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    parts.push(g);
  };
  const free = (x: number, z: number, r: number) => { track.project(x, z, -1, tp); return Math.hypot(x - track.x[tp.i], z - track.z[tp.i]) > r * 1.25 + 46; };
  for (let k = 0; k < 60; k++) {
    const x = cx + (R() - 0.5) * 2 * hx, z = cz + (R() - 0.5) * 2 * hz, r = 16 + R() * 34;
    if (free(x, z, r)) peak(x, z, r, r * (0.9 + R() * 0.8));
  }
  for (let ring = 0; ring < 2; ring++) for (let k = 0; k < 26; k++) {
    const a = ((k + ring * 0.5) / 26) * Math.PI * 2 + R() * 0.12, d = Math.max(hx, hz) + 260 + ring * 420 + R() * 200, r = 150 + ring * 110 + R() * 90, x = cx + Math.sin(a) * d, z = cz + Math.cos(a) * d;
    const toSun = Math.atan2(x - cx, z - cz) - (track.def.theme.sunAzimuth * Math.PI) / 180, low = Math.abs(Math.atan2(Math.sin(toSun), Math.cos(toSun))) < 0.3;
    if (free(x, z, r)) peak(x, z, r, r * (low ? 0.5 : 0.95 + R() * 0.45));
  }
  return clusters(parts, material);
}
