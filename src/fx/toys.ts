import { AdditiveBlending, BackSide, BufferAttribute, BufferGeometry, Color, ConeGeometry, DynamicDrawUsage, Group, InstancedMesh, Matrix4, Quaternion, ShaderMaterial, SphereGeometry, Vector3 } from 'three';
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
/** A bath duck, as tall as a wheel. Looks along +z. */
function duck(): BufferGeometry {
  const ball = (w = 18, h = 12) => new SphereGeometry(1, w, h), yellow = 0xffc400;
  return mergeVertices(mergeGeometries([
    part(ball(), yellow, [0, 0.42, 0], [0.62, 0.45, 0.78]), part(new ConeGeometry(1, 1, 10), yellow, [0, 0.72, -0.74], [0.3, 0.42, 0.2], -0.75),
    part(ball(), yellow, [0, 1.12, 0.36], [0.43, 0.43, 0.43]), part(ball(12, 8), 0xff6a00, [0, 1.04, 0.84], [0.24, 0.075, 0.24]),
    ...[-1, 1].flatMap((k) => [part(ball(10, 7), 0xffffff, [k * 0.19, 1.24, 0.69], [0.115, 0.14, 0.08]), part(ball(8, 6), 0x101018, [k * 0.19, 1.24, 0.755], [0.06, 0.08, 0.045]), part(ball(12, 8), 0xffae00, [k * 0.6, 0.5, -0.08], [0.12, 0.24, 0.44])]),
  ])!, 1e-4);
}
function beachBall(): BufferGeometry {
  const colors = [0xff2d3d, 0xffffff, 0x1f7bff, 0xffffff, 0xffc400, 0xffffff], g = new SphereGeometry(1, 24, 14).toNonIndexed(), p = g.attributes.position;
  // One colour per panel: decided at the middle of each triangle.
  const panel = Array.from({ length: p.count / 3 }, (_, t) => { let x = 0, y = 0, z = 0; for (let k = 0; k < 3; k++) { x += p.getX(t * 3 + k); y += p.getY(t * 3 + k); z += p.getZ(t * 3 + k); } return Math.abs(y) > 2.82 ? 0xffffff : colors[Math.floor(((Math.atan2(z, x) / 6.28318 + 1) % 1) * 6) % 6]; });
  let i = 0;
  return part(g, () => panel[Math.floor(i++ / 3)]);
}

/** Everything the item cubes bring onto the road. */
export class Toys {
  readonly group = new Group();
  private readonly cubes: InstancedMesh; private readonly ducks: InstancedMesh[]; private readonly balls: InstancedMesh[]; private readonly auras: InstancedMesh;
  private readonly grown: number[] = [];

  constructor(private readonly items: Items, cars: number) {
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
    const g = duck(), b = beachBall();
    this.ducks = [make(g, toy(), 16, true), make(g, ink(), 16)]; this.balls = [make(b, toy(), 8, true), make(b, ink(), 8)];
    // The outlines sit on the same places.
    this.ducks[1].instanceMatrix = this.ducks[0].instanceMatrix; this.balls[1].instanceMatrix = this.balls[0].instanceMatrix;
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
      if (h.kind === 'duck' && d < 16) {
        // Rocks on the spot and looks at who is coming.
        Q.setFromAxisAngle(UP, turn + Math.PI).multiply(R.setFromAxisAngle(X.set(0, 0, 1), Math.sin(age * 5 + h.s) * 0.11));
        put2(this.ducks[0], d++, h.x, h.y + Math.abs(Math.sin(age * 5 + h.s)) * 0.06, h.z, 1.12);
      } else if (h.kind === 'ball' && b < 8) {
        Q.setFromAxisAngle(X.set(Math.cos(turn), 0, -Math.sin(turn)), (h.v * age) / h.r);
        put2(this.balls[0], b++, h.x, h.y + Math.abs(Math.sin(age * 7)) * 0.35, h.z, h.r);
      }
    }
    done(this.ducks, d); done(this.balls, b);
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
