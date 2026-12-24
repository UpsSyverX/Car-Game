import { DynamicDrawUsage, Frustum, Group, InstancedMesh, Matrix4, MeshDepthMaterial, Vector3, type BufferGeometry, type Camera, type Material } from 'three';

/** Depth material for everything drawn in many copies. Sharing one with single meshes makes three.js switch programs back and forth. */
export const CROWD_DEPTH = new MeshDepthMaterial();

interface Cell { x: number; y: number; z: number; r: number; mesh: InstancedMesh; /** x, y, z, radius of every copy. */ spheres: Float32Array }
interface Kind { cells: Cell[]; near: InstancedMesh; far: InstancedMesh; nearDist: number; reach: number }
/** What is known about a source mesh: its two detail levels, up to where it is drawn and up to where in full. */
export interface Source { mesh: InstancedMesh; full: BufferGeometry; light: BufferGeometry; near: number; reach: number }

const F = new Frustum(), M = new Matrix4(), EYE = new Vector3(), LOOK = new Vector3();
/** Most copies of one kind on screen at once. */
const CAP = 4000;

/**
 * Plants, stones and fences for phones. Every few frames the copies that are really in view are gathered into two
 * lists per kind, near and far, so a whole forest is two draw calls per kind of tree and nothing outside the picture is processed.
 */
export class Herd {
  readonly group = new Group();
  private readonly kinds: Kind[] = [];
  private wait = 0;
  private readonly lastEye = new Vector3(1e9, 0, 0); private readonly lastLook = new Vector3();

  constructor(sources: Source[]) {
    const byKind = new Map<string, Source[]>();
    for (const s of sources) {
      const k = `${s.full.id},${s.light.id},${(s.mesh.material as Material).id},${s.near},${s.reach},${s.mesh.castShadow}`;
      (byKind.get(k) ?? byKind.set(k, []).get(k)!).push(s);
    }
    for (const list of byKind.values()) {
      const { full, light, near, reach, mesh } = list[0], cap = Math.min(CAP, list.reduce((n, s) => n + s.mesh.count, 0));
      const make = (g: BufferGeometry, cast: boolean) => {
        const m = new InstancedMesh(g, mesh.material as Material, cap);
        m.instanceMatrix.setUsage(DynamicDrawUsage);
        m.count = 0; m.frustumCulled = false; m.receiveShadow = true; m.castShadow = cast; m.customDepthMaterial = CROWD_DEPTH;
        this.group.add(m);
        return m;
      };
      if (!full.boundingSphere) full.computeBoundingSphere();
      const own = full.boundingSphere!;
      const cells = list.map((s): Cell => {
        const c = s.mesh.boundingSphere!.center, a = s.mesh.instanceMatrix.array, n = s.mesh.count, spheres = new Float32Array(n * 4);
        for (let i = 0; i < n; i++) {
          const o = i * 16, k = Math.max(Math.hypot(a[o], a[o + 1], a[o + 2]), Math.hypot(a[o + 4], a[o + 5], a[o + 6]));
          spheres.set([a[o + 12], a[o + 13] + own.center.y * k, a[o + 14], (own.radius + Math.hypot(own.center.x, own.center.z)) * k], i * 4);
        }
        return { x: c.x, y: c.y, z: c.z, r: s.mesh.boundingSphere!.radius, mesh: s.mesh, spheres };
      });
      this.kinds.push({ cells, near: make(full, mesh.castShadow), far: make(light, false), nearDist: near, reach });
    }
  }

  update(camera: Camera) {
    camera.getWorldPosition(EYE); camera.getWorldDirection(LOOK);
    // Every third frame, or at once after a jump or a quick turn. The margin below covers what comes into view between.
    if (--this.wait > 0 && EYE.distanceToSquared(this.lastEye) < 25 && LOOK.dot(this.lastLook) > 0.997) return;
    this.wait = 3; this.lastEye.copy(EYE); this.lastLook.copy(LOOK);
    F.setFromProjectionMatrix(M.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    const P = [0, 1, 2, 3].map((i) => F.planes[i]), [p0, p1, p2, p3] = P, ex = EYE.x, ey = EYE.y, ez = EYE.z;
    /** Least distance inside the four side planes. */
    const inside = (x: number, y: number, z: number) => Math.min(
      p0.normal.x * x + p0.normal.y * y + p0.normal.z * z + p0.constant, p1.normal.x * x + p1.normal.y * y + p1.normal.z * z + p1.constant,
      p2.normal.x * x + p2.normal.y * y + p2.normal.z * z + p2.constant, p3.normal.x * x + p3.normal.y * y + p3.normal.z * z + p3.constant);
    for (const k of this.kinds) {
      const A = k.near.instanceMatrix.array, B = k.far.instanceMatrix.array, cap = k.near.instanceMatrix.count, cast = k.near.castShadow;
      let a = 0, b = 0;
      for (const c of k.cells) {
        const d = Math.hypot(c.x - ex, c.y - ey, c.z - ez) - c.r;
        if (d > k.reach || inside(c.x, c.y, c.z) < -(c.r + 3 + Math.max(d, 0) * 0.08 + (cast ? 18 : 0))) continue;
        const src = c.mesh.instanceMatrix.array, s = c.spheres, n = Math.min(c.mesh.count, s.length / 4);
        for (let i = 0; i < n; i++) {
          const o = i * 4, x = s[o], y = s[o + 1], z = s[o + 2], r = s[o + 3];
          if (r <= 0) continue;
          const e = Math.hypot(x - ex, y - ey, z - ez);
          // What throws a shadow may do so from just outside the picture.
          if (e - r > k.reach || inside(x, y, z) < -(r + 1.5 + e * 0.08 + (cast && e < 40 ? 18 : 0))) continue;
          const near = e < k.nearDist;
          if ((near ? a : b) >= cap) continue;
          const to = near ? A : B, at = (near ? a++ : b++) * 16, from = i * 16;
          for (let j = 0; j < 16; j++) to[at + j] = src[from + j];
        }
      }
      for (const [m, n] of [[k.near, a], [k.far, b]] as const) {
        m.count = n; m.visible = n > 0;
        if (!n) continue;
        m.instanceMatrix.clearUpdateRanges(); m.instanceMatrix.addUpdateRange(0, n * 16); m.instanceMatrix.needsUpdate = true;
      }
    }
  }
  dispose() { for (const m of this.group.children) (m as InstancedMesh).dispose(); this.group.removeFromParent(); this.group.clear(); }
}
