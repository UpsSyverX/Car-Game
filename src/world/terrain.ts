import { BufferAttribute, BufferGeometry, Group, LOD, Material, Mesh } from 'three';
import { clamp, fbm2, noise2, smoothstep } from '../core/math';
import type { Track } from './track';

const CELL = 2;
const CHUNK = 32; // cells per chunk side
const LODS = [1, 2, 4];
const LOD_DIST = [0, 150, 320];

/** A square of ground: a coarse mesh for the distance, or the four smaller squares it is made of. */
interface Tile { x: number; z: number; r: number; mesh: Mesh | null; lod: LOD | null; kids: Tile[]; from: number }

/** Height grid shared by physics, placement and rendering. */
export class Terrain {
  readonly x0: number; readonly z0: number;
  readonly nx: number; readonly nz: number;
  readonly cell = CELL;
  readonly h: Float32Array;
  /** Per cell: offset from the centre, offset from the racing line, distance along the lap, curvature. */
  private readonly info: Float32Array;

  constructor(private readonly track: Track) {
    let ax = Infinity, bx = -Infinity, az = Infinity, bz = -Infinity;
    for (let i = 0; i < track.n; i++) {
      ax = Math.min(ax, track.x[i]); bx = Math.max(bx, track.x[i]);
      az = Math.min(az, track.z[i]); bz = Math.max(bz, track.z[i]);
    }
    const pad = 150, size = CHUNK * CELL;
    this.x0 = Math.floor((ax - pad) / size) * size;
    this.z0 = Math.floor((az - pad) / size) * size;
    this.nx = Math.ceil((bx + pad - this.x0) / size) * CHUNK + 1;
    this.nz = Math.ceil((bz + pad - this.z0) / size) * CHUNK + 1;
    const N = this.nx * this.nz;
    this.h = new Float32Array(N); this.info = new Float32Array(N * 4);
    this.fill();
  }

  private fill() {
    const { track, nx, nz } = this, { land, ice, road } = track.def, B = 16, stride = 4;
    const out = { i: 0, s: 0, lat: 0 }, near: number[] = [];
    // Blocks first: only road samples that can be nearest somewhere in the block are tried for its cells.
    for (let br = 0; br < nz; br += B) for (let bc = 0; bc < nx; bc += B) {
      const mx = this.x0 + (bc + B / 2) * CELL, mz = this.z0 + (br + B / 2) * CELL, reach = B * CELL * 1.5;
      let least = Infinity;
      for (let i = 0; i < track.n; i += stride) least = Math.min(least, Math.hypot(mx - track.x[i], mz - track.z[i]));
      near.length = 0;
      if (least < 90 + reach) for (let i = 0; i < track.n; i += stride) if (Math.hypot(mx - track.x[i], mz - track.z[i]) < least + reach) near.push(i);
      for (let r = br; r < Math.min(nz, br + B); r++) for (let c = bc; c < Math.min(nx, bc + B); c++) {
        const x = this.x0 + c * CELL, z = this.z0 + r * CELL, id = r * nx + c;
        const wild = Math.max(0.8, land.base + land.amp * fbm2(x * 0.011, z * 0.011, 4) + (land.amp > 1 ? 0.35 * Math.sin(x * 0.12 + z * 0.05 + 3 * noise2(x * 0.02, z * 0.02)) : 0));
        let best = Infinity, bi = 0;
        for (const i of near) { const dx = x - track.x[i], dz = z - track.z[i], d = dx * dx + dz * dz; if (d < best) { best = d; bi = i; } }
        if (best > 90 * 90) {
          const edge = Math.min(c, r, nx - 1 - c, nz - 1 - r) * CELL;
          this.h[id] = 1 + (wild - 1) * smoothstep(0, 60, edge);
          this.info[id * 4] = this.info[id * 4 + 1] = 99;
          continue;
        }
        track.project(x, z, bi, out);
        const i = out.i, lat = out.lat, a = Math.abs(lat), w = track.wall(i, lat);
        const wet = track.waterMask(out.s, lat);
        const rough = smoothstep(4, 14, a);
        const bumps = ((0.1 + 0.16 * rough) * fbm2(x * 0.16, z * 0.16, 2) + 0.05 * noise2(x * 0.45, z * 0.45)) * land.bumps;
        // Sand or snow piles up away from the road.
        const bank = land.bank * Math.max(0, a - road + 0.5) ** 2;
        let h = track.y[i] + bumps * (1 - wet) + Math.min(bank, 4) * (1 - wet * 0.9);
        h = h * (1 - wet) + wet * -0.32 + wet * bumps * 0.25;
        h = Math.max(h, wet > 0.02 ? -0.4 : 0.16);
        const k = smoothstep(w + 4, w + 42, a);
        this.h[id] = h * (1 - k) + wild * k;
        this.info.set([lat, lat - track.line[i], out.s, track.curv[i]], id * 4);
      }
    }
    this.hard = ice;
  }

  /** What wheels stand on: the ground, or the ice above a frozen pond. */
  height(x: number, z: number): number { const h = this.ground(x, z); return this.hard && h < 0 ? 0 : h; }
  /** Frozen maps only: how much of the spot is ice, 0..1. */
  ice(x: number, z: number): number { return this.hard ? clamp(-this.ground(x, z) / 0.1, 0, 1) : 0; }
  private hard = false;

  ground(x: number, z: number): number {
    const fx = clamp((x - this.x0) / CELL, 0, this.nx - 1.001), fz = clamp((z - this.z0) / CELL, 0, this.nz - 1.001);
    const c = Math.floor(fx), r = Math.floor(fz), u = fx - c, v = fz - r, i = r * this.nx + c, h = this.h;
    // Same diagonal split as the mesh.
    const h00 = h[i], h10 = h[i + 1], h01 = h[i + this.nx], h11 = h[i + this.nx + 1];
    return u + v < 1 ? h00 + (h10 - h00) * u + (h01 - h00) * v : h11 + (h01 - h11) * (1 - u) + (h10 - h11) * (1 - v);
  }

  build(material: Material): Group {
    const g = new Group();
    const cx = (this.nx - 1) / CHUNK, cz = (this.nz - 1) / CHUNK, half = (CHUNK * CELL) / 2;
    let level = new Map<string, Tile>();
    for (let r = 0; r < cz; r++)
      for (let c = 0; c < cx; c++) {
        const lod = new LOD();
        const ox = this.x0 + (c + 0.5) * CHUNK * CELL, oz = this.z0 + (r + 0.5) * CHUNK * CELL;
        LODS.forEach((step, k) => {
          const mesh = new Mesh(this.chunk(c * CHUNK, r * CHUNK, step, ox, oz), material);
          mesh.receiveShadow = true;
          mesh.matrixAutoUpdate = false;
          lod.addLevel(mesh, LOD_DIST[k], 0.05);
        });
        lod.position.set(ox, 0, oz);
        g.add(lod);
        level.set(`${c},${r}`, { x: ox, z: oz, r: half * Math.SQRT2, mesh: null, lod, kids: [], from: 0 });
      }
    // Far away four squares become one, and four of those one again: a third of the draw calls, same points.
    for (const [size, step, from, drop] of [[2, 4, 300, 1.2], [4, 8, 620, 3]] as const) {
      const next = new Map<string, Tile>();
      for (const [k, t] of level) {
        const [c, r] = k.split(',').map(Number), pc = Math.floor(c / 2), pr = Math.floor(r / 2), key = `${pc},${pr}`;
        const kids = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j]) => level.get(`${pc * 2 + i},${pr * 2 + j}`));
        // Incomplete at the rim of the map: those stay as they are.
        if (kids.some((q) => !q || (size === 4 && !q.mesh))) { this.tiles.push(t); continue; }
        if (next.has(key)) continue;
        const ox = this.x0 + (pc + 0.5) * size * CHUNK * CELL, oz = this.z0 + (pr + 0.5) * size * CHUNK * CELL;
        const mesh = new Mesh(this.chunk(pc * size * CHUNK, pr * size * CHUNK, step, ox, oz, size * CHUNK, drop), material);
        mesh.receiveShadow = true; mesh.visible = false;
        mesh.position.set(ox, 0, oz);
        g.add(mesh);
        next.set(key, { x: ox, z: oz, r: half * size * Math.SQRT2, mesh, lod: null, kids: kids as Tile[], from });
      }
      level = next;
    }
    this.tiles.push(...level.values());
    // Desert floor out to the horizon.
    const px = this.x0 + this.nx, pz = this.z0 + this.nz;
    const plain = new Mesh(this.ringGeometry(px, pz), material);
    plain.position.set(px, 0.72, pz);
    g.add(plain);
    return g;
  }

  private readonly tiles: Tile[] = [];
  /** Choose large or small squares by distance. `k` scales the distances. */
  arrange(x: number, z: number, k: number) {
    const set = (t: Tile, show: boolean) => {
      if (t.lod) { t.lod.visible = show; return; }
      const coarse = show && Math.hypot(t.x - x, t.z - z) - t.r > t.from * k;
      t.mesh!.visible = coarse;
      for (const c of t.kids) set(c, show && !coarse);
    };
    for (const t of this.tiles) set(t, true);
  }

  /** A large quad ring around the grid. */
  private ringGeometry(px: number, pz: number): BufferGeometry {
    const R = 3200, xs = [-R, this.x0 - px, this.x0 + (this.nx - 1) * CELL - px, R], zs = [-R, this.z0 - pz, this.z0 + (this.nz - 1) * CELL - pz, R];
    const pos: number[] = [], idx: number[] = [];
    for (const z of zs) for (const x of xs) pos.push(x, 0.28, z);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      if (r === 1 && c === 1) continue;
      const a = r * 4 + c;
      idx.push(a, a + 4, a + 1, a + 1, a + 4, a + 5);
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
    g.setAttribute('normal', new BufferAttribute(new Float32Array(pos.length).map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
    g.setAttribute('aTrack', new BufferAttribute(new Float32Array((pos.length / 3) * 4).map((_, i) => (i % 4 < 2 ? 99 : 0)), 4));
    g.setIndex(idx);
    return g;
  }

  private chunk(c0: number, r0: number, step: number, ox: number, oz: number, cells = CHUNK, drop = 1.2): BufferGeometry {
    const m = cells / step + 1, skirt = m * 4;
    const pos = new Float32Array((m * m + skirt) * 3), nor = new Float32Array(pos.length), tr = new Float32Array((m * m + skirt) * 4);
    const H = (c: number, r: number) => this.h[clamp(r, 0, this.nz - 1) * this.nx + clamp(c, 0, this.nx - 1)];
    const put = (v: number, i: number, j: number, drop: number) => {
      const c = c0 + i * step, r = r0 + j * step, id = r * this.nx + c;
      pos[v * 3] = this.x0 + c * CELL - ox; pos[v * 3 + 1] = this.h[id] - drop; pos[v * 3 + 2] = this.z0 + r * CELL - oz;
      const dx = H(c - 1, r) - H(c + 1, r), dz = H(c, r - 1) - H(c, r + 1), l = Math.hypot(dx, 2 * CELL, dz);
      nor[v * 3] = dx / l; nor[v * 3 + 1] = (2 * CELL) / l; nor[v * 3 + 2] = dz / l;
      for (let k = 0; k < 4; k++) tr[v * 4 + k] = this.info[id * 4 + k];
    };
    const idx: number[] = [];
    for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
      put(j * m + i, i, j, 0);
      if (i < m - 1 && j < m - 1) {
        const a = j * m + i;
        idx.push(a, a + m, a + 1, a + 1, a + m, a + m + 1);
      }
    }
    // Skirts hide the cracks between LOD levels.
    let v = m * m;
    const edges: [number, number][][] = [[], [], [], []];
    for (let k = 0; k < m; k++) {
      edges[0].push([m - 1 - k, 0]); edges[1].push([k, m - 1]); edges[2].push([0, k]); edges[3].push([m - 1, m - 1 - k]);
    }
    for (const e of edges) {
      const base = v;
      e.forEach(([i, j]) => put(v++, i, j, drop));
      for (let k = 0; k < m - 1; k++) {
        const a = e[k][1] * m + e[k][0], b = e[k + 1][1] * m + e[k + 1][0];
        idx.push(a, base + k, b, b, base + k, base + k + 1);
      }
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(pos, 3));
    g.setAttribute('normal', new BufferAttribute(nor, 3));
    g.setAttribute('aTrack', new BufferAttribute(tr, 4));
    g.setIndex(idx);
    g.computeBoundingSphere();
    return g;
  }
}
