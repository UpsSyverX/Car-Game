import { BufferAttribute, BufferGeometry, Group, IcosahedronGeometry, InstancedMesh, Matrix4, Mesh, Quaternion, Vector3, type Material } from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { fbm3, mod, noise3, rng } from '../core/math';
import { Builder, F, finish } from '../vehicles/kit';
import { grassTuft } from './scenery';
import type { Terrain } from './terrain';
import type { Rock, Track } from './track';

const SECTORS = 14;
const Q = new Quaternion(), S = new Vector3(), P = new Vector3(), M = new Matrix4(), UP = new Vector3(0, 1, 0);

function boulder(seed: number, detail: number): BufferGeometry {
  let g: BufferGeometry = new IcosahedronGeometry(1, detail);
  g.deleteAttribute('uv'); g.deleteAttribute('normal');
  g = mergeVertices(g, 1e-4);
  const p = g.attributes.position, v = new Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    // Chopped by a few planes, so it reads as broken sandstone and not as a potato.
    let r = 1 + 0.22 * fbm3(v.x * 1.6 + seed * 9, v.y * 1.6, v.z * 1.6, 3);
    for (let k = 0; k < 7; k++) {
      const n = new Vector3(noise3(k, seed, 1.5), noise3(k, seed, 9.5) * 1.1, noise3(k, seed, 5.5)).normalize();
      const d = v.dot(n);
      if (d > 0.1) r = Math.min(r, (0.7 + 0.16 * noise3(k * 3, seed, 3.5)) / d);
    }
    p.setXYZ(i, v.x * r, v.y * r, v.z * r);
  }
  // For the short phone shader: unrolled around the up axis.
  const uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { uv[i * 2] = Math.atan2(p.getX(i), Math.abs(p.getZ(i)) + 0.05) * 1.3; uv[i * 2 + 1] = p.getY(i) + p.getZ(i) * 0.4; }
  g.setAttribute('aFace', new BufferAttribute(uv, 2));
  g.computeVertexNormals();
  return g;
}

/** Dry thorn bush: thin crossed twigs. */
function bush(): BufferGeometry {
  const b = new Builder(), R = rng(3), twig = finish(0x6b4a2b, 0, 0.95, 0), tip = finish(0x9a7442, 0, 0.95, 0);
  for (let i = 0; i < 16; i++) {
    const a = R() * 6.28, l = 0.4 + R() * 0.45, t = 0.35 + R() * 0.75;
    const e: [number, number, number] = [Math.sin(a) * Math.sin(t) * l, Math.cos(t) * l, Math.cos(a) * Math.sin(t) * l];
    b.bar(twig, [0, 0, 0], e, 0.012, 3);
    for (let k = 0; k < 2; k++) b.bar(tip, [e[0] * 0.7, e[1] * 0.7, e[2] * 0.7], [e[0] * 1.1 + (R() - 0.5) * 0.35, e[1] * 1.15 + R() * 0.12, e[2] * 1.1 + (R() - 0.5) * 0.35], 0.007, 3);
  }
  return b.build();
}

function arrowBoard(): BufferGeometry {
  const b = new Builder(), W = finish(0xe0d2ac, 0.1, 0.75, 0.6), K = finish(0x2a1c16, 0, 0.8, 0.2);
  b.bar(F.rusty, [-0.8, 0, 0], [-0.8, 2.2, 0.05], 0.05).bar(F.rusty, [0.8, 0, 0], [0.8, 2.1, 0], 0.05);
  b.box(W, [2.1, 0.9, 0.05], [0, 1.6, 0.06], [0, 0, 0.03]);
  for (const x of [-0.55, 0.1, 0.75]) for (const k of [-1, 1]) b.box(K, [0.5, 0.13, 0.03], [x - 0.1, 1.6 + k * 0.15, 0.1], [0, 0, k * 0.72]);
  return b.build();
}

function tireStack(): BufferGeometry {
  const b = new Builder();
  for (let i = 0; i < 4; i++) b.torus(F.rubber, 0.4, 0.15, [Math.sin(i * 2.1) * 0.05, 0.15 + i * 0.27, Math.cos(i * 1.7) * 0.05], [Math.PI / 2, 0, 0]);
  return b.build();
}

function gate(width: number): BufferGeometry {
  const b = new Builder(), R = F.rusty, H = 8.2;
  for (const k of [-1, 1]) {
    const x = k * width;
    for (const [dx, dz] of [[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]]) b.bar(R, [x + dx, -0.5, dz], [x + dx * 0.8, H, dz * 0.8], 0.075);
    for (let y = 0; y < 6; y++) {
      const a = y * 1.36, c = a + 1.36, s = y % 2 ? 1 : -1;
      for (const z of [-0.42, 0.42]) b.bar(R, [x - s * 0.42, a, z], [x + s * 0.42, c, z], 0.035, 6);
      b.bar(R, [x + k * 0.42, a, -s * 0.42], [x + k * 0.42, c, s * 0.42], 0.035, 6);
    }
    b.cyl(F.rubber, 0.62, 0.4, [x, 0.3, -0.9], [Math.PI / 2, 0, 0], 20);
    b.box(F.iron, [0.5, 0.5, 0.5], [x, H + 0.15, -0.2]).cyl(F.head, 0.24, 0.05, [x, H + 0.15, -0.48], [Math.PI / 2, 0, 0], 16);
  }
  for (const [y, z] of [[H - 0.2, -0.36], [H - 0.2, 0.36], [H - 1.6, -0.36], [H - 1.6, 0.36]] as const) b.bar(R, [-width, y, z], [width, y, z], 0.07);
  const cells = 24, cw = (width * 2 - 1.6) / cells;
  for (let i = 0; i < cells; i++) for (let j = 0; j < 2; j++)
    b.box((i + j) % 2 ? finish(0xe8dfc8, 0.1, 0.7, 0.35) : finish(0x1b1718, 0.1, 0.7, 0.3), [cw * 0.98, 0.62, 0.05], [-width + 0.8 + (i + 0.5) * cw, H - 1.22 + j * 0.64, -0.46], [0, 0, 0], 0.01);
  return b.build();
}

export interface Props { group: Group; boulders: { mesh: InstancedMesh; full: BufferGeometry; light: BufferGeometry }[]; debris: InstancedMesh[]; debrisCounts: number[]; posts: { x: number; z: number; y: number; r: number }[] }

export function buildProps(track: Track, terrain: Terrain, rocks: Rock[], rockMat: Material, single: Material, solidMat: Material, leafMat: Material): Props {
  const group = new Group(), R = rng(21), L = track.length;
  const variants = [0, 1, 2, 3].map((i) => boulder(i + 1, 4));
  const light = [0, 1, 2, 3].map((i) => boulder(i + 1, 2)), boulders: Props['boulders'] = [];
  const sector = (s: number) => Math.min(SECTORS - 1, Math.floor((mod(s, L) / L) * SECTORS));

  // Boulders: one instanced mesh per shape and track sector, so culling still works.
  for (let v = 0; v < variants.length; v++) for (let k = 0; k < SECTORS; k++) {
    const list = rocks.filter((r) => r.variant === v && sector(r.s) === k);
    if (!list.length) continue;
    const m = new InstancedMesh(variants[v], rockMat, list.length);
    list.forEach((r, i) => {
      r.y = terrain.height(r.x, r.z);
      M.compose(P.set(r.x, r.y + r.r * 0.22, r.z), Q.setFromAxisAngle(UP, r.rot), S.set(r.r * 1.08, r.r * r.squash, r.r * 1.08));
      m.setMatrixAt(i, M);
    });
    m.castShadow = m.receiveShadow = true;
    m.computeBoundingSphere();
    group.add(m);
    boulders.push({ mesh: m, full: variants[v], light: light[v] });
  }

  // Loose stones and bushes, never on the driven line.
  const debris: InstancedMesh[] = [], debrisCounts: number[] = [];
  const pebble = boulder(7, 1), thorn = bush();
  // The desert is strewn with stones and thorn; elsewhere snow or plants cover the ground.
  if (track.def.biome < 2) for (let k = 0; k < SECTORS; k++) {
    const stones = new InstancedMesh(pebble, rockMat, 260), bushes = new InstancedMesh(thorn, solidMat, 26);
    const spot = (inner: number) => {
      const s = ((k + R()) / SECTORS) * L, i = track.index(s), side = R() < 0.5 ? -1 : 1, w = track.wall(i, side);
      const lat = side * (inner + (w + 1 - inner) * Math.sqrt(R()));
      track.at(s, lat, P);
      P.y = terrain.height(P.x, P.z);
      return P.y;
    };
    for (let i = 0; i < stones.count; i++) {
      let y = spot(4);
      for (let t = 0; t < 4 && y < 0.05; t++) y = spot(4);
      const r = 0.035 + R() ** 3 * 0.3;
      Q.setFromAxisAngle(S.set(R() - 0.5, R(), R() - 0.5).normalize(), R() * 6.28);
      stones.setMatrixAt(i, M.compose(P, Q, S.set(r, r * 0.75, r)));
    }
    for (let i = 0; i < bushes.count; i++) {
      let y = spot(10);
      for (let t = 0; t < 6 && y < 0.1; t++) y = spot(10);
      const r = 0.7 + R() * 0.9;
      bushes.setMatrixAt(i, M.compose(P, Q.setFromAxisAngle(UP, R() * 6.28), S.set(r, r, r)));
    }
    bushes.castShadow = true;
    for (const m of [stones, bushes]) { m.receiveShadow = true; m.computeBoundingSphere(); debris.push(m); debrisCounts.push(m.count); group.add(m); }
  }

  // Grass along the edge of the road, thickest where the eye passes closest.
  if (track.def.biome >= 2) {
    const wild = track.def.biome === 2, tuft = grassTuft(wild ? 1.4 : 0.6, wild ? [0x4a8a2c, 0x639c38, 0x387826] : [0x62902f, 0x73a03a, 0x557f2a], !wild), thin = grassTuft(wild ? 1.4 : 0.6, wild ? [0x4a8a2c, 0x639c38, 0x387826] : [0x62902f, 0x73a03a, 0x557f2a], !wild, true), parts = Math.round(L / 90), each = wild ? 560 : 900;
    for (let k = 0; k < parts; k++) {
      const m = new InstancedMesh(tuft, leafMat, each);
      for (let i = 0; i < each; i++) {
        const s = ((k + R()) / parts) * L, side = R() < 0.5 ? -1 : 1, from = wild ? 6.2 : 9.3;
        track.at(s, side * (from + R() ** (wild ? 1.8 : 1.4) * 15), P);
        P.y = terrain.ground(P.x, P.z) - 0.03;
        const r = P.y < 0.2 ? 0 : 0.7 + R() * 0.9;
        m.setMatrixAt(i, M.compose(P, Q.setFromAxisAngle(UP, R() * 6.28), S.set(r, r, r)));
      }
      m.receiveShadow = true; m.computeBoundingSphere(); m.userData.light = thin;
      debris.push(m); debrisCounts.push(each); group.add(m);
    }
  }

  // Direction boards on the outside of the sharper corners, tyre stacks on the inside.
  const boards: Matrix4[] = [], stacks: Matrix4[] = [], posts: Props['posts'] = [];
  if (track.def.biome !== 3) for (let s = 60; s < L - 60; s += 13) {
    const i = track.index(s + 12), c = track.curv[i];
    if (Math.abs(c) < 0.011) continue;
    const out = c > 0 ? -1 : 1, w = track.wall(i, out) - 0.6;
    track.at(s, out * w, P); P.y = terrain.height(P.x, P.z) - 0.1;
    if (P.y < 0) continue;
    const yaw = track.heading(s) + (out > 0 ? -0.45 : 0.45) + Math.PI;
    posts.push({ x: P.x, y: P.y, z: P.z, r: 0.9 });
    boards.push(new Matrix4().compose(P, Q.setFromAxisAngle(UP, yaw), S.set(out > 0 ? 1 : -1, 1, 1)));
    if (R() < 0.6) {
      const wi = track.wall(i, -out) - 0.7;
      track.at(s, -out * wi, P); P.y = terrain.height(P.x, P.z) - 0.05;
      posts.push({ x: P.x, y: P.y, z: P.z, r: 0.6 });
      stacks.push(new Matrix4().compose(P, Q.identity(), S.set(1, 1, 1)));
    }
  }
  // Mirrored boards need their own mesh because a negative scale flips the winding.
  const mirrored = arrowBoard();
  mirror(mirrored);
  const place = (geo: BufferGeometry, ms: Matrix4[]) => {
    // They were placed in lap order: a few neighbours per mesh keeps culling useful.
    for (let k = 0; k < ms.length; k += 6) {
      const part = ms.slice(k, k + 6), m = new InstancedMesh(geo, solidMat, part.length);
      part.forEach((x, i) => m.setMatrixAt(i, x));
      m.castShadow = m.receiveShadow = true;
      m.computeBoundingSphere();
      group.add(m);
    }
  };
  const flip = new Matrix4().makeScale(-1, 1, 1);
  place(arrowBoard(), boards.filter((m) => m.determinant() > 0));
  place(mirrored, boards.filter((m) => m.determinant() < 0).map((m) => m.multiply(flip)));
  place(tireStack(), stacks);

  if (track.def.biome === 3) return { group, boulders, debris, debrisCounts, posts };
  const g = new Mesh(gate(Math.min(track.wL[0], track.wR[0]) - 1.2), single);
  track.at(0, 0, g.position);
  g.position.y = terrain.height(g.position.x, g.position.z);
  g.rotation.y = track.heading(0);
  g.castShadow = g.receiveShadow = true;
  group.add(g);
  return { group, boulders, debris, debrisCounts, posts };
}

function mirror(g: BufferGeometry) {
  for (const name of ['position', 'normal']) {
    const a = g.attributes[name] as BufferAttribute;
    for (let i = 0; i < a.count; i++) a.setX(i, -a.getX(i));
  }
  // Swap two corners of every triangle to restore the winding.
  for (const name of Object.keys(g.attributes)) {
    const a = g.attributes[name] as BufferAttribute, n = a.itemSize, arr = a.array;
    for (let t = 0; t < a.count; t += 3) for (let k = 0; k < n; k++) {
      const p = (t + 1) * n + k, q = (t + 2) * n + k, v = arr[p];
      arr[p] = arr[q]; arr[q] = v;
    }
  }
}
