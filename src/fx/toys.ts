import { AdditiveBlending, DynamicDrawUsage, Group, IcosahedronGeometry, InstancedMesh, Matrix4, Quaternion, ShaderMaterial, SphereGeometry, TorusGeometry, Vector3, type BufferGeometry, type Material } from 'three';
import { noise3, rng } from '../core/math';
import { Builder, F, finish } from '../vehicles/kit';
import { CROWD_DEPTH } from '../world/herd';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Car } from '../game/car';
import type { Items } from '../game/items';
import { COMMON_GLSL, commonUniforms } from '../gfx/tech';

const M = new Matrix4(), Q = new Quaternion(), R = new Quaternion(), P = new Vector3(), S = new Vector3(), UP = new Vector3(0, 1, 0), X = new Vector3();
const RAINBOW = 'vec3 rainbow(float k) { vec3 c = 0.5 + 0.5 * cos(6.2832 * (k + vec3(0.0, 0.33, 0.67))); return c * c * 1.25; }';

// The things on the road are made like the cars: same material, same light, same dirt.
type G = BufferGeometry;
const ball = (r: number | [number, number, number], w = 14, h = 10) => new SphereGeometry(1, w, h).scale(...(typeof r === 'number' ? ([r, r, r] as const) : r));
/** A lump instead of a perfect ball. */
function lump(size: [number, number, number], seed: number, rough = 0.12, detail = 3): G {
  const g = new IcosahedronGeometry(1, detail), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + rough * noise3(x * 1.7 + seed * 5, y * 1.7, z * 1.7) + rough * 0.4 * noise3(x * 5, y * 5 + seed, z * 5); p.setXYZ(i, x * k * size[0], y * k * size[1], z * k * size[2]); }
  g.deleteAttribute('normal'); g.deleteAttribute('uv');
  const m = mergeVertices(g, 1e-4); m.computeVertexNormals();
  return m;
}

// ---- left behind; stand on the ground ----
/** Torn out with its roots, still a head taller than a wheel. */
function cactus(): G {
  const b = new Builder(), R = rng(4), skin = finish(0x6b8f45, 0, 0.8, 0), rib = finish(0x4d6d32, 0, 0.9, 0), thorn = finish(0xd8c79a, 0, 0.8, 0), earth = finish(0x7a4a2a, 0, 1, 0);
  const stem = (x: number, y0: number, y1: number, z: number, r: number, ribs: number) => {
    b.cyl(rib, r * 0.93, y1 - y0, [x, (y0 + y1) / 2, z], [0, 0, 0], 12).add(ball([r * 0.95, r * 0.9, r * 0.95], 12, 6), rib, [x, y1, z]);
    for (let i = 0; i < ribs; i++) {
      const a = (i / ribs) * 6.283, dx = Math.sin(a) * r * 0.9, dz = Math.cos(a) * r * 0.9;
      b.bar(skin, [x + dx, y0, z + dz], [x + dx, y1 + r * 0.1, z + dz], r * 0.2, 5).bar(skin, [x + dx, y1 + r * 0.1, z + dz], [x + dx * 0.25, y1 + r * 0.9, z + dz * 0.25], r * 0.17, 5);
      for (let y = y0 + 0.08; y < y1; y += 0.17) for (const k of [-1, 1]) b.bar(thorn, [x + dx * 1.15, y, z + dz * 1.15], [x + dx * 1.55 + k * dz * 0.3, y + 0.05, z + dz * 1.55 - k * dx * 0.3], 0.007, 3);
    }
  };
  stem(0, 0.05, 1.42, 0, 0.3, 11);
  for (const [k, y, up] of [[-1, 0.62, 0.46], [1, 0.84, 0.36]]) { b.bar(rib, [0, y, 0], [k * 0.58, y + 0.04, 0], 0.13, 9).add(ball(0.145, 10, 7), rib, [k * 0.58, y + 0.04, 0]); stem(k * 0.58, y, y + up, 0, 0.145, 8); }
  b.add(lump([0.62, 0.17, 0.62], 3, 0.3), earth, [0, 0.03, 0]);
  for (let i = 0; i < 7; i++) { const a = i * 0.9 + R(); b.bar(earth, [0, 0.12, 0], [Math.sin(a) * (0.6 + R() * 0.3), 0.02, Math.cos(a) * (0.6 + R() * 0.3)], 0.03, 5); }
  return b.build();
}
function snowman(): G {
  const b = new Builder(), snow = finish(0xe9eef4, 0, 0.75, 0), coal = finish(0x17171a, 0, 0.7, 0), twig = finish(0x4a3524, 0, 0.95, 0), wool = finish(0x7a2420, 0, 0.98, 0.2);
  b.add(lump([0.64, 0.52, 0.62], 1), snow, [0, 0.42, 0]).add(lump([0.46, 0.4, 0.45], 2), snow, [0, 1.06, 0.01]).add(lump([0.32, 0.3, 0.32], 3), snow, [0.02, 1.56, 0.03]);
  b.torus(wool, 0.27, 0.07, [0.01, 1.34, 0.02], [Math.PI / 2 - 0.1, 0, 0]).box(wool, [0.15, 0.42, 0.05], [0.16, 1.12, 0.42], [-0.25, 0.1, 0.12]);
  b.cone(finish(0xb8602a, 0, 0.8, 0), 0.05, 0.34, [0.02, 1.54, 0.48], [Math.PI / 2, 0, 0], 8);
  for (const k of [-1, 1]) {
    b.add(ball(0.035, 8, 6), coal, [0.02 + k * 0.11, 1.64, 0.31]);
    b.bar(twig, [k * 0.38, 1.12, 0], [k * 0.86, 1.42, 0.1], 0.026, 5).bar(twig, [k * 0.76, 1.36, 0.08], [k * 0.94, 1.32, 0.18], 0.015, 4).bar(twig, [k * 0.76, 1.36, 0.08], [k * 0.82, 1.58, 0.06], 0.015, 4);
  }
  for (const y of [0.9, 1.08]) b.add(ball(0.045, 8, 6), coal, [0.01, y, 0.44]);
  // Somebody's old bucket.
  b.cyl(F.rusty, [0.2, 0.26], 0.34, [0.03, 1.94, 0], [0.08, 0, -0.16], 16).torus(F.iron, 0.26, 0.018, [0.0, 1.78, 0.01], [Math.PI / 2 + 0.08, -0.16, 0]);
  return b.build();
}
/** Rotten, mossy, with roots that reach for the wheels. */
function stump(): G {
  const b = new Builder(), R = rng(7), bark = finish(0x4a3a28, 0, 0.96, 0), wood = finish(0x9a7446, 0, 0.9, 0), old = finish(0x6e4f2e, 0, 0.95, 0), moss = finish(0x4c6b26, 0, 1, 0), cap = finish(0xa8663a, 0, 0.6, 0);
  b.cyl(bark, [0.46, 0.6], 0.95, [0, 0.46, 0], [0, 0, 0], 16);
  for (let i = 0; i < 15; i++) { const a = (i / 15) * 6.283 + R() * 0.2; b.bar(bark, [Math.sin(a) * 0.6, 0.02, Math.cos(a) * 0.6], [Math.sin(a) * 0.46, 0.86 + R() * 0.26, Math.cos(a) * 0.46], 0.06 + R() * 0.03, 5); }
  b.cyl(wood, 0.43, 0.03, [0, 0.945, 0], [0, 0, 0], 16).cyl(old, 0.3, 0.02, [0.02, 0.965, 0], [0, 0, 0], 14).cyl(wood, 0.24, 0.02, [0.02, 0.973, 0], [0, 0, 0], 12).cyl(old, 0.1, 0.02, [0.03, 0.98, 0], [0, 0, 0], 10);
  for (let i = 0; i < 6; i++) { const a = i * 1.05 + R() * 0.4, x = Math.sin(a), z = Math.cos(a), l = 0.95 + R() * 0.3; b.bar(bark, [x * 0.45, 0.24, z * 0.45], [x * 0.76, 0.13, z * 0.76], 0.12, 7).bar(bark, [x * 0.76, 0.13, z * 0.76], [x * l + 0.05, 0.0, z * l], 0.075, 6); }
  for (const [x, y, z, k] of [[0.34, 0.86, 0.26, 0.24], [-0.4, 0.66, 0.24, 0.22], [0.1, 0.3, 0.58, 0.26], [-0.2, 0.93, -0.25, 0.2]]) b.add(lump([k, k * 0.42, k], x * 9, 0.3, 2), moss, [x, y, z]);
  for (const [a, y, k] of [[0.5, 0.52, 0.17], [0.75, 0.66, 0.13], [-0.7, 0.45, 0.15]]) b.add(ball([k, k * 0.3, k], 10, 6), cap, [Math.sin(a) * 0.6, y, Math.cos(a) * 0.6]);
  return b.build();
}
function cone(): G {
  const b = new Builder(), orange = finish(0xc4501a, 0, 0.62, 0.12), white = finish(0xb9b6ad, 0.1, 0.5, 0.12), at = (y: number) => 0.33 - (y - 0.1) * 0.2;
  const ring = (f: ReturnType<typeof finish>, p: number, q: number, out = 0) => b.cyl(f, [at(q) + out, at(p) + out], q - p, [0, (p + q) / 2, 0], [0, 0, 0], 20);
  b.box(F.rubber, [0.98, 0.1, 0.98], [0, 0.05, 0], [0, 0.1, 0], 0.04);
  ring(orange, 0.1, 1.42); ring(white, 0.48, 0.74, 0.006); ring(white, 0.98, 1.16, 0.006);
  b.cyl(F.black, at(1.42) * 0.8, 0.02, [0, 1.42, 0], [0, 0, 0], 14);
  return b.build();
}

// ---- rolls ahead; radius 1, axle along x ----
function tumbleweed(): G {
  const b = new Builder(), R = rng(9), twig = [0x8d6c40, 0x6d5130, 0xa8854e].map((c) => finish(c, 0, 0.97, 0)), core = finish(0x4a3720, 0, 1, 0);
  const on = (r: number): [number, number, number] => { const a = R() * 6.283, y = R() * 2 - 1, k = Math.sqrt(1 - y * y) * r; return [Math.cos(a) * k, y * r, Math.sin(a) * k]; };
  b.add(lump([0.62, 0.62, 0.62], 4, 0.4), core);
  for (let i = 0; i < 26; i++) b.torus(twig[i % 3], 0.74 + R() * 0.2, 0.016 + R() * 0.014, [0, 0, 0], [R() * 6.28, R() * 6.28, 0]);
  for (let i = 0; i < 90; i++) { const p = on(0.72), q = on(0.35); b.bar(twig[i % 3], p, [p[0] * 1.32 + q[0], p[1] * 1.32 + q[1], p[2] * 1.32 + q[2]], 0.013, 3); }
  return b.build();
}
function snowBall(): G {
  const b = new Builder(), R = rng(5);
  b.add(lump([1, 1, 1], 6, 0.13, 5), finish(0xe9eef4, 0, 0.75, 0));
  for (let i = 0; i < 14; i++) { const a = R() * 6.283, y = R() * 1.8 - 0.9, k = Math.sqrt(1 - y * y), p: [number, number, number] = [Math.cos(a) * k, y, Math.sin(a) * k]; if (i % 3) b.add(lump([0.09, 0.07, 0.08], i, 0.3, 1), finish(0x5a5d62, 0, 0.9, 0), p); else b.bar(finish(0x4a3524, 0, 0.95, 0), p, [p[0] * 1.22 + 0.1, p[1] * 1.22, p[2] * 1.22], 0.02, 4); }
  return b.build();
}
function log(): G {
  const b = new Builder(), R = rng(6), bark = finish(0x4a3a28, 0, 0.96, 0), wood = finish(0xa67c4a, 0, 0.88, 0), old = finish(0x74532f, 0, 0.95, 0), moss = finish(0x4c6b26, 0, 1, 0), side: [number, number, number] = [0, 0, Math.PI / 2];
  b.cyl(bark, 0.92, 2.1, [0, 0, 0], side, 22);
  for (let i = 0; i < 24; i++) { const a = (i / 24) * 6.283, l = 0.75 + R() * 0.3; b.bar(bark, [-l, Math.cos(a) * 0.92, Math.sin(a) * 0.92], [0.75 + R() * 0.3, Math.cos(a + 0.05) * 0.92, Math.sin(a + 0.05) * 0.92], 0.07 + R() * 0.035, 5); }
  for (const k of [-1, 1]) [0.86, 0.62, 0.56, 0.32, 0.27, 0.1].forEach((q, i) => b.cyl(i % 2 ? wood : i ? old : wood, q, 0.02, [k * (1.055 + i * 0.006), 0.01 * i, 0], side, 18));
  for (let i = 0; i < 6; i++) { const a = i * 1.9; b.add(lump([0.34, 0.14, 0.26], i, 0.35, 2), moss, [R() * 1.4 - 0.7, Math.cos(a) * 0.95, Math.sin(a) * 0.95], [a, 0, 0]); }
  b.bar(bark, [0.4, 0.8, 0.3], [0.55, 1.12, 0.42], 0.1, 7).bar(bark, [-0.5, -0.85, 0.2], [-0.6, -1.12, 0.3], 0.08, 7);
  return b.build();
}
function tyre(): G {
  const b = new Builder(), side: [number, number, number] = [0, 0, Math.PI / 2], line = finish(0xb08a2a, 0, 0.8, 0.2);
  b.add(new TorusGeometry(0.72, 0.27, 12, 32).rotateY(Math.PI / 2).scale(1.35, 1, 1), F.rubber);
  for (let i = 0; i < 28; i++) { const a = (i / 28) * 6.283; for (const k of [-1, 1]) b.box(F.rubber, [0.26, 0.05, 0.13], [k * 0.15, Math.cos(a) * 0.985, Math.sin(a) * 0.985], [a, k * 0.3, 0], 0); }
  b.cyl(F.steel, 0.5, 0.42, [0, 0, 0], side, 20);
  for (const k of [-1, 1]) {
    b.add(new TorusGeometry(0.76, 0.022, 5, 36).rotateY(Math.PI / 2), line, [k * 0.36, 0, 0]).add(new TorusGeometry(0.49, 0.045, 6, 26).rotateY(Math.PI / 2), F.steel, [k * 0.25, 0, 0]);
    for (let i = 0; i < 5; i++) { const a = i * 1.257; b.bar(F.iron, [k * 0.25, 0, 0], [k * 0.23, Math.cos(a) * 0.48, Math.sin(a) * 0.48], 0.055, 6); }
    b.cyl(F.rusty, 0.13, 0.08, [k * 0.27, 0, 0], side, 10);
  }
  return b.build();
}
/** What lies behind and what rolls ahead, per map: desert, snow, swamp, circuit. */
export const SETS: [() => G, () => G][] = [[cactus, tumbleweed], [snowman, snowBall], [stump, log], [cone, tyre]];

/** Everything the item cubes bring onto the road. */
export class Toys {
  readonly group = new Group();
  private readonly cubes: InstancedMesh; private readonly traps: InstancedMesh; private readonly balls: InstancedMesh; private readonly auras: InstancedMesh;
  private readonly grown: number[] = [];

  constructor(private readonly items: Items, cars: number, biome: number, mat: Material) {
    const make = (g: BufferGeometry, m: Material, n: number, shadow = false) => {
      const i = new InstancedMesh(g, m, n);
      i.instanceMatrix.setUsage(DynamicDrawUsage);
      // Always drawn, also with none on the road: so the shaders are ready before the first one appears.
      i.count = 0; i.frustumCulled = false; i.castShadow = shadow;
      this.group.add(i);
      return i;
    };
    this.cubes = make(new RoundedBoxGeometry(1.5, 1.5, 1.5, 3, 0.17), new ShaderMaterial({
      transparent: true, uniforms: commonUniforms(),
      vertexShader: 'varying vec3 vP, vN, vV; varying float vS; void main() { mat4 m = modelMatrix * instanceMatrix; vP = position / 0.75; vN = normal; vec4 w = m * vec4(position, 1.0); vV = transpose(mat3(m)) * (cameraPosition - w.xyz); vS = m[3].x + m[3].z; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: /* glsl */ `
        ${COMMON_GLSL} ${RAINBOW}
        varying vec3 vP, vN, vV; varying float vS;
        void main() {
          vec3 n = normalize(vN), v = normalize(vV), a = abs(n);
          vec2 q = a.x > a.y && a.x > a.z ? vec2(-vP.z * sign(n.x), vP.y) : a.y > a.z ? vec2(vP.x, -vP.z * sign(n.y)) : vec2(vP.x * sign(n.z), vP.y);
          float F = pow(1.0 - max(dot(n, v), 0.0), 2.0), px = length(fwidth(q)) + 0.004;
          vec3 col = rainbow(dot(vP, vec3(0.16, 0.24, 0.12)) + F * 0.35 + uTime * 0.3 + vS * 0.1);
          // Glass rim and a slanted gleam.
          float rim = smoothstep(0.76, 0.97, max(abs(q.x), abs(q.y)));
          col = mix(col, vec3(1.15), rim * 0.75 + F * 0.3);
          col += smoothstep(0.05, 0.0, abs(q.x + q.y * 0.6 - mod(uTime * 1.3 + vS, 5.0) + 1.6) - 0.09) * 0.5;
          // Exclamation mark: a tapered bar and a dot, white with a dark edge.
          vec2 b = q - vec2(0.0, 0.17);
          float bar = max(abs(b.x) - (0.13 + 0.09 * clamp(b.y + 0.4, 0.0, 0.8)), abs(b.y) - 0.40) - 0.03, dot1 = length(q - vec2(0.0, -0.5)) - 0.15, d = min(bar, dot1);
          col = mix(col, vec3(0.05, 0.02, 0.16), smoothstep(px, -px, d - 0.075));
          col = mix(col, vec3(1.35), smoothstep(px, -px, d));
          gl_FragColor = vec4(col, mix(0.42, 0.95, max(rim * 0.65, smoothstep(px, -px, d - 0.075))));
        }`,
    }), items.cubes.length, true);
    const [g, b] = SETS[biome].map((make) => make());
    this.traps = make(g, mat, 16, true); this.balls = make(b, mat, 8, true);
    this.traps.customDepthMaterial = this.balls.customDepthMaterial = CROWD_DEPTH;
    this.auras = make(new SphereGeometry(1, 28, 18), new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: commonUniforms(),
      vertexShader: 'varying vec3 vP, vN, vW; void main() { mat4 m = modelMatrix * instanceMatrix; vP = position; vN = normalize(mat3(m) * normal); vec4 w = m * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `${COMMON_GLSL} varying vec3 vP, vN, vW; void main() { float F = 1.0 - abs(dot(normalize(vN), normalize(cameraPosition - vW))); float k = pow(F, 2.6) * 0.9 + 0.05; float w = 0.6 + 0.4 * sin(vP.z * 9.0 - uTime * 11.0 + sin(vP.y * 7.0 + uTime * 5.0)); gl_FragColor = vec4(vec3(1.0, 0.55, 0.14) * k * w * 1.5, 1.0); }`,
    }), cars);
    this.traps.receiveShadow = this.balls.receiveShadow = true;
  }

  update(cars: readonly Car[], time: number, dt: number, show: boolean) {
    this.group.visible = show;
    if (!show) return;
    const put = (m: InstancedMesh, i: number) => m.setMatrixAt(i, M.compose(P, Q, S)), done = (list: InstancedMesh[], n: number) => { for (const m of list) m.count = n; if (n) list[0].instanceMatrix.needsUpdate = true; };
    let n = 0;
    this.items.cubes.forEach((c, i) => {
      const g = (this.grown[i] = c.gone ? 0 : Math.min(1, (this.grown[i] ?? 0) + dt * 3.5));
      if (!g) return;
      // Pops in a little too large, then settles.
      S.setScalar(g < 1 ? 1.25 * Math.sin(g * 2.2) : 1);
      P.set(c.x, c.y + Math.sin(time * 2.1 + i) * 0.14, c.z); Q.setFromAxisAngle(UP, time * 1.1 + i * 0.6).multiply(R.setFromAxisAngle(X.set(1, 0, 0), 0.22));
      put(this.cubes, n++);
    });
    done([this.cubes], n);
    let d = 0, b = 0;
    const me = cars[0].pos;
    for (const h of this.items.hazards) {
      if (Math.hypot(h.x - me.x, h.z - me.z) > 170) continue;
      const age = time, turn = this.items.heading(h);
      if (h.kind === 'trap' && d < 16) {
        // Everyone lands a little differently, but shows its front.
        Q.setFromAxisAngle(UP, turn + Math.PI + Math.sin(h.s * 7) * 0.5);
        put2(this.traps, d++, h.x, h.y, h.z, 1);
      } else if (h.kind === 'ball' && b < 8) {
        Q.setFromAxisAngle(UP, turn).multiply(R.setFromAxisAngle(X.set(1, 0, 0), (h.v * age) / h.r));
        put2(this.balls, b++, h.x, h.y + Math.abs(Math.sin(age * 6)) * 0.16, h.z, h.r);
      }
    }
    done([this.traps], d); done([this.balls], b);
    let a = 0;
    for (const c of cars) if (c.star > 0) {
      const k = Math.min(1, c.star * 2.5) * (1 + Math.sin(time * 14) * 0.03);
      Q.copy(c.quat); P.copy(c.pos).setY(c.pos.y + 0.75); S.set((c.spec.half[1] + 0.75) * k, 1.55 * k, (c.spec.half[0] + 0.8) * k);
      put(this.auras, a++);
    }
    done([this.auras], a);
  }
  dispose() { for (const m of this.group.children as InstancedMesh[]) { m.geometry.dispose(); if (m.material instanceof ShaderMaterial) m.material.dispose(); m.dispose(); } this.group.removeFromParent(); }
}
function put2(m: InstancedMesh, i: number, x: number, y: number, z: number, k: number) { m.setMatrixAt(i, M.compose(P.set(x, y, z), Q, S.setScalar(k))); }
