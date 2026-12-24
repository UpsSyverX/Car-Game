import { AdditiveBlending, BackSide, BoxGeometry, BufferAttribute, BufferGeometry, Color, ConeGeometry, CylinderGeometry, DynamicDrawUsage, Group, IcosahedronGeometry, InstancedMesh, Matrix4, Quaternion, ShaderMaterial, SphereGeometry, TorusGeometry, Vector3 } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Car } from '../game/car';
import type { Items } from '../game/items';
import { COMMON_GLSL, commonUniforms } from '../gfx/tech';

const M = new Matrix4(), Q = new Quaternion(), R = new Quaternion(), P = new Vector3(), S = new Vector3(), UP = new Vector3(0, 1, 0), X = new Vector3();
const RAINBOW = 'vec3 rainbow(float k) { vec3 c = 0.5 + 0.5 * cos(6.2832 * (k + vec3(0.0, 0.33, 0.67))); return c * c * 1.25; }';

/** Toy plastic: three flat bands of light, a round highlight, no dirt. On purpose nothing like the rest of the game. */
const TOY_VERT = (outline: number) => /* glsl */ `
  attribute vec3 color; varying vec3 vN, vW, vC;
  void main() {
    mat4 m = modelMatrix * instanceMatrix;
    vN = normalize(mat3(m) * normal); vC = color;
    vec4 w = m * vec4(position, 1.0);
    // The rim keeps its width on screen, like ink.
    ${outline ? `w.xyz += vN * (0.028 + 0.0022 * distance(w.xyz, cameraPosition));` : ''}
    vW = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }`;
const toy = () => new ShaderMaterial({
  uniforms: commonUniforms(), vertexShader: TOY_VERT(0),
  fragmentShader: /* glsl */ `
    ${COMMON_GLSL} varying vec3 vN, vW, vC;
    void main() {
      vec3 n = normalize(vN), v = normalize(cameraPosition - vW), sun = normalize(vec3(uSunDir.x, 0.75, uSunDir.z));
      float k = dot(n, sun) * 0.5 + 0.5;
      vec3 c = vC * (0.80 + 0.32 * smoothstep(0.36, 0.40, k) + 0.25 * smoothstep(0.68, 0.72, k));
      c += smoothstep(0.955, 0.965, dot(n, normalize(sun + v))) * 0.9;
      gl_FragColor = vec4(c, 1.0);
    }`,
});
const ink = () => new ShaderMaterial({ uniforms: commonUniforms(), side: BackSide, vertexShader: TOY_VERT(1), fragmentShader: 'void main() { gl_FragColor = vec4(0.012, 0.010, 0.03, 1.0); }' });

function part(g: BufferGeometry, color: number | ((x: number, y: number, z: number) => number), pos: [number, number, number] = [0, 0, 0], size: [number, number, number] = [1, 1, 1], tilt = 0): BufferGeometry {
  g.deleteAttribute('uv');
  const p = g.attributes.position, c = new Float32Array(p.count * 3), t = new Color();
  for (let i = 0; i < p.count; i++) { t.set(typeof color === 'number' ? color : color(p.getX(i), p.getY(i), p.getZ(i))); c.set([t.r, t.g, t.b], i * 3); }
  g.setAttribute('color', new BufferAttribute(c, 3));
  return g.scale(...size).rotateX(tilt).translate(...pos);
}
type G = BufferGeometry;
const ball = (w = 14, h = 10) => new SphereGeometry(1, w, h), tube = (a: number, b: number, h: number, n = 14) => new CylinderGeometry(a, b, h, n);
const join = (parts: G[]) => mergeVertices(mergeGeometries(parts.map((g) => (g.index ? g.toNonIndexed() : g)))!, 1e-4);
/** Two big round eyes, so all of them belong to the same toy box. */
const eyes = (y: number, z: number, gap: number, k = 1): G[] => [-1, 1].flatMap((m) => [part(ball(10, 7), 0xffffff, [m * gap, y, z], [0.12 * k, 0.15 * k, 0.07 * k]), part(ball(8, 6), 0x101018, [m * gap * 0.92, y - 0.01, z + 0.05 * k], [0.06 * k, 0.085 * k, 0.045 * k])]);
const mouth = (y: number, z: number, w: number): G => part(ball(10, 6), 0x3a0d16, [0, y, z], [w, 0.045, 0.05]);

// ---- left behind; all look along +z ----
function cactus(): G {
  const green = 0x35b04a, dark = 0x238a3a, spikes: G[] = [];
  for (let i = 0; i < 22; i++) { const a = i * 2.4, y = 0.35 + (i % 8) * 0.14, near = Math.cos(a) > 0.55 && y > 0.75; if (!near) spikes.push(part(new ConeGeometry(0.03, 0.17, 4).rotateX(Math.PI / 2).translate(0, 0, 0.42).rotateY(a), 0xfff4c8, [0, y, 0])); }
  const arm = (k: number, y: number, up: number) => [part(tube(0.13, 0.13, 0.42).rotateZ(Math.PI / 2), green, [k * 0.5, y, 0]), part(ball(), green, [k * 0.7, y, 0], [0.135, 0.135, 0.135]), part(tube(0.13, 0.13, up), green, [k * 0.7, y + up / 2, 0]), part(ball(), green, [k * 0.7, y + up, 0], [0.135, 0.135, 0.135])];
  return join([
    part(tube(0.55, 0.42, 0.34), 0xd9622b, [0, 0.17, 0]), part(tube(0.6, 0.6, 0.1), 0xf07a3c, [0, 0.36, 0]),
    part(tube(0.38, 0.36, 1.0), green, [0, 0.85, 0]), part(ball(16, 10), green, [0, 1.35, 0], [0.38, 0.36, 0.38]), ...arm(-1, 0.75, 0.34), ...arm(1, 0.95, 0.3),
    ...[0, 1, 2, 3, 4].map((k) => part(ball(8, 6), 0xff5fa2, [Math.sin(k * 1.257) * 0.12, 1.72, Math.cos(k * 1.257) * 0.12], [0.1, 0.06, 0.1])), part(ball(8, 6), 0xffd21f, [0, 1.75, 0], [0.07, 0.06, 0.07]),
    ...eyes(1.22, 0.34, 0.15), mouth(0.98, 0.36, 0.13), part(new BoxGeometry(0.2, 0.035, 0.04).rotateZ(-0.4), dark, [-0.16, 1.43, 0.36]), part(new BoxGeometry(0.2, 0.035, 0.04).rotateZ(0.4), dark, [0.16, 1.43, 0.36]), ...spikes,
  ]);
}
function snowman(): G {
  const snow = 0xf4faff, coal = 0x16161f;
  return join([
    part(ball(18, 12), snow, [0, 0.45, 0], [0.62, 0.52, 0.62]), part(ball(16, 10), snow, [0, 1.17, 0], [0.42, 0.4, 0.42]),
    part(new TorusGeometry(0.33, 0.1, 8, 16).rotateX(Math.PI / 2), 0xe8283c, [0, 0.87, 0]), part(new BoxGeometry(0.17, 0.42, 0.08).rotateX(-0.2), 0xe8283c, [0.2, 0.66, 0.5]),
    part(new ConeGeometry(0.075, 0.42, 8).rotateX(Math.PI / 2), 0xff7a14, [0, 1.12, 0.56]), ...eyes(1.28, 0.36, 0.15), mouth(0.98, 0.38, 0.1),
    ...[0.62, 0.42].map((y) => part(ball(8, 6), coal, [0, y, 0.62 - Math.abs(y - 0.45) * 0.3], [0.055, 0.055, 0.04])),
    part(tube(0.46, 0.46, 0.06), coal, [0, 1.49, 0]), part(tube(0.29, 0.27, 0.36), coal, [0, 1.68, 0]), part(tube(0.285, 0.28, 0.09), 0x2f7bff, [0, 1.56, 0]),
    ...[-1, 1].map((k) => part(tube(0.035, 0.04, 0.62, 6).rotateZ(k * -1.05), 0x7a4a24, [k * 0.72, 0.8, 0])),
  ]);
}
function frog(): G {
  const skin = 0x5ac42e, belly = 0xe4f29a, deep = 0x3f9c22;
  return join([
    part(ball(18, 12), skin, [0, 0.52, -0.05], [0.68, 0.5, 0.7]), part(ball(14, 9), belly, [0, 0.4, 0.2], [0.52, 0.38, 0.5]),
    part(ball(16, 10), skin, [0, 0.88, 0.22], [0.58, 0.34, 0.5]), part(ball(12, 6), 0x8e1f32, [0, 0.8, 0.5], [0.44, 0.045, 0.25]),
    ...[-1, 1].flatMap((k) => [part(ball(12, 8), skin, [k * 0.3, 1.22, 0.28], [0.22, 0.22, 0.2]), part(ball(10, 7), 0xffffff, [k * 0.31, 1.25, 0.42], [0.155, 0.165, 0.09]), part(ball(8, 6), 0x101018, [k * 0.29, 1.25, 0.495], [0.075, 0.1, 0.04]),
      part(ball(12, 8), skin, [k * 0.62, 0.3, -0.25], [0.26, 0.3, 0.46]), part(ball(10, 6), deep, [k * 0.68, 0.07, 0.2], [0.22, 0.07, 0.3]), part(ball(10, 6), deep, [k * 0.34, 0.07, 0.58], [0.17, 0.07, 0.22])]),
    ...[[-0.25, 0.93, -0.4], [0.2, 0.98, -0.3], [0.02, 0.85, -0.6]].map(([x, y, z]) => part(ball(8, 5), deep, [x, y, z], [0.1, 0.06, 0.1])),
  ]);
}
function cone(): G {
  const orange = 0xff6a14, at = (y: number) => 0.44 - (y - 0.14) * 0.235, ring = (a: number, b: number, c: number) => part(tube(at(b), at(a), b - a, 18), c, [0, (a + b) / 2, 0]);
  return join([part(new BoxGeometry(1.16, 0.14, 1.16), 0x23252e, [0, 0.07, 0]), ring(0.14, 0.5, orange), ring(0.5, 0.76, 0xffffff), ring(0.76, 1.2, orange), ring(1.2, 1.4, 0xffffff), ring(1.4, 1.62, orange), ...eyes(1.02, 0.25, 0.13, 0.95), mouth(0.82, 0.3, 0.1)]);
}

// ---- rolls ahead; radius 1, axle along x ----
function hayBall(): G {
  const straw = [0xf0c04a, 0xd99a2b, 0xffdc78], parts: G[] = [part(ball(14, 10), 0xb87a22, [0, 0, 0], [0.86, 0.86, 0.86])];
  // Wound like wool, with ends sticking out.
  for (let i = 0; i < 11; i++) parts.push(part(new TorusGeometry(0.88, 0.075, 4, 16).rotateX(i * 1.13).rotateY(i * 2.39), straw[i % 3]));
  for (let i = 0; i < 16; i++) parts.push(part(tube(0.015, 0.035, 0.36, 4).translate(0, 1.0, 0).rotateX(i * 0.77).rotateZ(i * 2.1), straw[i % 3]));
  return join(parts);
}
function snowBall(): G {
  const g = new IcosahedronGeometry(1, 4), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 0.96 + 0.07 * Math.sin(x * 5.1 + y * 2) * Math.sin(y * 4.3 + z * 3) + 0.03 * Math.sin(z * 9 + x * 7); p.setXYZ(i, x * k, y * k, z * k); }
  const base = part(g, (x, y, z) => (Math.sin(x * 4 + 1) * Math.sin(y * 5) * Math.sin(z * 4.5 + 2) > 0.3 ? 0xbfdcf5 : 0xf6fbff));
  base.deleteAttribute('normal');
  const m = mergeVertices(base, 1e-4); m.computeVertexNormals();
  // Picked up on the way.
  return join([m, ...[[0.7, 0.62, 0.2], [-0.5, -0.4, 0.75], [0.1, -0.85, -0.45]].map(([x, y, z], i) => part(ball(8, 5), i ? 0x6d7480 : 0x2f7a46, [x, y, z], [0.17, 0.15, 0.17]))]);
}
function coconut(): G {
  const g = new SphereGeometry(1, 20, 14).toNonIndexed(), fur: G[] = [];
  for (let i = 0; i < 46; i++) fur.push(part(new ConeGeometry(0.075, 0.36, 4).translate(0, 1.0, 0).rotateX(0.35 + (i * 0.618 % 1) * 2.5).rotateY(i * 2.4), i % 2 ? 0xd29a58 : 0x5a3216));
  // The three dark spots, close together, make a face.
  return join([part(g, (_x, y) => (Math.floor((y + 1) * 5) % 2 ? 0x8a5228 : 0x7a4520), [0, 0, 0], [0.96, 1, 0.96]), ...[1, -1].flatMap((k) => [[-0.27, 0.2], [0.27, 0.2], [0, -0.22]].map(([x, y]) => part(ball(10, 7), 0x24120a, [x, y, k * 0.93], [0.17, 0.18, 0.1]))), ...fur]);
}
function tyre(): G {
  const side = (k: number) => [part(tube(0.56, 0.56, 0.06, 20).rotateZ(Math.PI / 2), 0xe8ebf0, [k * 0.3, 0, 0]), part(tube(0.17, 0.17, 0.1, 12).rotateZ(Math.PI / 2), 0xff2d3d, [k * 0.32, 0, 0]),
    ...[0, 1, 2, 3, 4].map((i) => part(new BoxGeometry(0.05, 0.36, 0.13).translate(0, 0.33, 0).rotateX(i * 1.257), 0x5a6070, [k * 0.33, 0, 0])), part(new TorusGeometry(0.72, 0.035, 5, 24).rotateY(Math.PI / 2), 0xffd21f, [k * 0.335, 0, 0])];
  return join([part(new TorusGeometry(0.72, 0.29, 10, 26).rotateY(Math.PI / 2), 0x2a2c36, [0, 0, 0], [1.15, 1, 1]), ...side(-1), ...side(1),
    ...Array.from({ length: 16 }, (_, i) => part(new BoxGeometry(0.5, 0.07, 0.15).translate(0, 0.99, 0).rotateX((i * Math.PI) / 8), 0x3a3d4a))]);
}
/** What lies behind and what rolls ahead, per map: desert, snow, swamp, circuit. */
const SETS: [() => G, () => G][] = [[cactus, hayBall], [snowman, snowBall], [frog, coconut], [cone, tyre]];

/** Everything the item cubes bring onto the road. */
export class Toys {
  readonly group = new Group();
  private readonly cubes: InstancedMesh; private readonly traps: InstancedMesh[]; private readonly balls: InstancedMesh[]; private readonly auras: InstancedMesh;
  private readonly grown: number[] = [];

  constructor(private readonly items: Items, cars: number, biome: number) {
    const make = (g: BufferGeometry, m: ShaderMaterial, n: number, shadow = false) => {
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
          gl_FragColor = vec4(col, mix(0.86, 1.0, max(rim, smoothstep(px, -px, d - 0.075))));
        }`,
    }), items.cubes.length, true);
    const [g, b] = SETS[biome].map((make) => make());
    this.traps = [make(g, toy(), 16, true), make(g, ink(), 16)]; this.balls = [make(b, toy(), 8, true), make(b, ink(), 8)];
    // The outlines sit on the same places.
    this.traps[1].instanceMatrix = this.traps[0].instanceMatrix; this.balls[1].instanceMatrix = this.balls[0].instanceMatrix;
    this.auras = make(new SphereGeometry(1, 28, 18), new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: commonUniforms(),
      vertexShader: 'varying vec3 vP, vN, vW; void main() { mat4 m = modelMatrix * instanceMatrix; vP = position; vN = normalize(mat3(m) * normal); vec4 w = m * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `${COMMON_GLSL} ${RAINBOW} varying vec3 vP, vN, vW; void main() { float F = 1.0 - abs(dot(normalize(vN), normalize(cameraPosition - vW))); float k = pow(F, 2.2) * 0.9 + 0.10; gl_FragColor = vec4(rainbow(vP.z * 0.5 + vP.y * 0.3 - uTime * 1.6) * k, 1.0); }`,
    }), cars);
    for (const m of this.group.children) (m as InstancedMesh).receiveShadow = false;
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
    for (const h of this.items.hazards) {
      const age = time, turn = this.items.heading(h);
      if (h.kind === 'trap' && d < 16) {
        // Rocks on the spot and looks at who is coming.
        Q.setFromAxisAngle(UP, turn + Math.PI).multiply(R.setFromAxisAngle(X.set(0, 0, 1), Math.sin(age * 5 + h.s) * 0.11));
        put2(this.traps[0], d++, h.x, h.y + Math.abs(Math.sin(age * 5 + h.s)) * 0.06, h.z, 1.1);
      } else if (h.kind === 'ball' && b < 8) {
        Q.setFromAxisAngle(UP, turn).multiply(R.setFromAxisAngle(X.set(1, 0, 0), (h.v * age) / h.r));
        put2(this.balls[0], b++, h.x, h.y + Math.abs(Math.sin(age * 7)) * 0.35, h.z, h.r);
      }
    }
    done(this.traps, d); done(this.balls, b);
    let a = 0;
    for (const c of cars) if (c.star > 0) {
      const k = Math.min(1, c.star * 2.5) * (1 + Math.sin(time * 14) * 0.03);
      Q.copy(c.quat); P.copy(c.pos).setY(c.pos.y + 0.75); S.set((c.spec.half[1] + 0.75) * k, 1.55 * k, (c.spec.half[0] + 0.8) * k);
      put(this.auras, a++);
    }
    done([this.auras], a);
  }
  dispose() { for (const m of this.group.children as InstancedMesh[]) { m.geometry.dispose(); (m.material as ShaderMaterial).dispose(); m.dispose(); } this.group.removeFromParent(); }
}
function put2(m: InstancedMesh, i: number, x: number, y: number, z: number, k: number) { m.setMatrixAt(i, M.compose(P.set(x, y, z), Q, S.setScalar(k))); }
