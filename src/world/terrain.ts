import { BufferAttribute, BufferGeometry, Group, LOD, Material, Mesh } from 'three';
import { clamp, fbm2, noise2, smoothstep } from '../core/math';
import type { Track } from './track';

const CELL = 2;
const CHUNK = 32; // cells per chunk side
const LODS = [1, 2, 4];
const LOD_DIST = [0, 150, 320];

/** Height grid shared by physics, placement and rendering. */
export class Terrain {
  readonly x0: number; readonly z0: number;
  readonly nx: number; readonly nz: number;
  readonly cell = CELL;
  readonly h: Float32Array;
  private readonly lat: Float32Array;
  private readonly line: Float32Array;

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
    this.h = new Float32Array(N); this.lat = new Float32Array(N); this.line = new Float32Array(N);
    this.fill();
  }

  private fill() {
    const { track, nx, nz } = this, stride = 5, m = Math.ceil(track.n / stride);
    const out = { i: 0, s: 0, lat: 0 };
    for (let r = 0; r < nz; r++)
      for (let c = 0; c < nx; c++) {
        const x = this.x0 + c * CELL, z = this.z0 + r * CELL;
        let best = Infinity, bi = 0;
        for (let k = 0; k < m; k++) {
          const i = k * stride, dx = x - track.x[i], dz = z - track.z[i], d = dx * dx + dz * dz;
          if (d < best) { best = d; bi = i; }
        }
        const id = r * nx + c, dist = Math.sqrt(best);
        const wild = Math.max(0.8, 3.2 + 3.4 * fbm2(x * 0.011, z * 0.011, 4) + 0.35 * Math.sin(x * 0.12 + z * 0.05 + 3 * noise2(x * 0.02, z * 0.02)));
        if (dist > 90) {
          const edge = Math.min(c, r, nx - 1 - c, nz - 1 - r) * CELL;
          this.h[id] = 1 + (wild - 1) * smoothstep(0, 60, edge);
          this.lat[id] = 99; this.line[id] = 99;
          continue;
        }
        track.project(x, z, bi, out);
        const i = out.i, lat = out.lat, a = Math.abs(lat), w = track.wall(i, lat);
        const wet = track.waterMask(out.s, lat);
        const rough = smoothstep(4, 14, a);
        const bumps = (0.1 + 0.16 * rough) * fbm2(x * 0.16, z * 0.16, 2) + 0.05 * noise2(x * 0.45, z * 0.45);
        // Sand piles up towards the walls.
        const bank = 0.013 * Math.max(0, a - 7.5) ** 2;
        let h = track.y[i] + bumps * (1 - wet) + Math.min(bank, 4) * (1 - wet * 0.9);
        h = h * (1 - wet) + wet * -0.32 + wet * bumps * 0.25;
        h = Math.max(h, wet > 0.02 ? -0.4 : 0.16);
        const k = smoothstep(w + 4, w + 42, a);
        this.h[id] = h * (1 - k) + wild * k;
        this.lat[id] = lat; this.line[id] = lat - track.line[i];
      }
  }

  height(x: number, z: number): number {
    const fx = clamp((x - this.x0) / CELL, 0, this.nx - 1.001), fz = clamp((z - this.z0) / CELL, 0, this.nz - 1.001);
    const c = Math.floor(fx), r = Math.floor(fz), u = fx - c, v = fz - r, i = r * this.nx + c, h = this.h;
    // Same diagonal split as the mesh.
    const h00 = h[i], h10 = h[i + 1], h01 = h[i + this.nx], h11 = h[i + this.nx + 1];
    return u + v < 1 ? h00 + (h10 - h00) * u + (h01 - h00) * v : h11 + (h01 - h11) * (1 - u) + (h10 - h11) * (1 - v);
  }

  build(material: Material): Group {
    const g = new Group();
    const cx = (this.nx - 1) / CHUNK, cz = (this.nz - 1) / CHUNK;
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
      }
    // Desert floor out to the horizon.
    const px = this.x0 + this.nx, pz = this.z0 + this.nz;
    const plain = new Mesh(this.ringGeometry(px, pz), material);
    plain.position.set(px, 0.72, pz);
    g.add(plain);
    return g;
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
    g.setAttribute('aTrack', new BufferAttribute(new Float32Array((pos.length / 3) * 2).fill(99), 2));
    g.setIndex(idx);
    return g;
  }

  private chunk(c0: number, r0: number, step: number, ox: number, oz: number): BufferGeometry {
    const m = CHUNK / step + 1, skirt = m * 4;
    const pos = new Float32Array((m * m + skirt) * 3), nor = new Float32Array(pos.length), tr = new Float32Array((m * m + skirt) * 2);
    const H = (c: number, r: number) => this.h[clamp(r, 0, this.nz - 1) * this.nx + clamp(c, 0, this.nx - 1)];
    const put = (v: number, i: number, j: number, drop: number) => {
      const c = c0 + i * step, r = r0 + j * step, id = r * this.nx + c;
      pos[v * 3] = this.x0 + c * CELL - ox; pos[v * 3 + 1] = this.h[id] - drop; pos[v * 3 + 2] = this.z0 + r * CELL - oz;
      const dx = H(c - 1, r) - H(c + 1, r), dz = H(c, r - 1) - H(c, r + 1), l = Math.hypot(dx, 2 * CELL, dz);
      nor[v * 3] = dx / l; nor[v * 3 + 1] = (2 * CELL) / l; nor[v * 3 + 2] = dz / l;
      tr[v * 2] = this.lat[id]; tr[v * 2 + 1] = this.line[id];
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
      e.forEach(([i, j]) => put(v++, i, j, 1.2));
      for (let k = 0; k < m - 1; k++) {
        const a = e[k][1] * m + e[k][0], b = e[k + 1][1] * m + e[k + 1][0];
        idx.push(a, base + k, b, b, base + k, base + k + 1);
      }
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(pos, 3));
    g.setAttribute('normal', new BufferAttribute(nor, 3));
    g.setAttribute('aTrack', new BufferAttribute(tr, 2));
    g.setIndex(idx);
    g.computeBoundingSphere();
    return g;
  }
}
