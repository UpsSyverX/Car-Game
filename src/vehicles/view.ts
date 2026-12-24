import { BufferGeometry, Color, Euler, Group, InstancedMesh, Matrix4, Mesh, MeshDepthMaterial, PlaneGeometry, Quaternion, Sphere, Vector3, type Material } from 'three';
import type { Car } from '../game/car';
import { surface } from '../gfx/materials';
import { commonUniforms } from '../gfx/tech';
import { rng } from '../core/math';
import { CROWD_DEPTH } from '../world/herd';
import { Builder, simpleWheelGeometry, wheelGeometry } from './kit';

const M = new Matrix4(), Q = new Quaternion(), P = new Vector3(), S = new Vector3(), E = new Euler();

/** The visible car: one body mesh, one instanced mesh for its wheels, and a flag if it has a pole. */
const SHAPES = new Map<string, BufferGeometry>();
/** Built once and kept: races start faster when bodies and wheels are not made again. */
function shape(key: string, light: boolean, make: () => BufferGeometry): BufferGeometry {
  let g = SHAPES.get(key + light);
  if (!g) { Builder.light = light; g = make(); Builder.light = false; SHAPES.set(key + light, g); }
  return g;
}
const TOUCH = typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches;

export class CarView {
  readonly group = new Group();
  private readonly wheels: InstancedMesh;
  private readonly body: Mesh;
  private fullBody: BufferGeometry; private lightBody: BufferGeometry;
  private readonly fullWheel: BufferGeometry; private readonly simpleWheel: BufferGeometry;
  readonly flag: Mesh;
  private readonly cloth = { value: new Color() };
  private readonly wind = { value: new Vector3() };

  constructor(readonly car: Car, mat: Material, wheelMat: Material, paint?: number, flag = 0xd9230f) {
    const name = car.spec.name, key = name + (paint ?? '');
    this.fullBody = shape(key, false, () => car.spec.body(paint));
    this.lightBody = shape(key, true, () => car.spec.body(paint));
    const body = (this.body = new Mesh(this.fullBody, mat));
    body.castShadow = body.receiveShadow = true;
    // Phones get the lugs without their bevels: a quarter of the triangles, the same look from the chase camera.
    this.fullWheel = shape(name + ' wheel', TOUCH, () => wheelGeometry(car.spec.rim, car.spec.spokes));
    this.simpleWheel = shape(name + ' simple', false, () => simpleWheelGeometry(car.spec.rim, car.spec.spokes));
    this.wheels = new InstancedMesh(this.fullWheel, wheelMat, car.spec.wheels.length);
    this.wheels.castShadow = this.wheels.receiveShadow = true;
    this.wheels.customDepthMaterial = CROWD_DEPTH;
    this.wheels.boundingSphere = new Sphere(new Vector3(0, 0.6, 0), 4);
    this.group.add(body, this.wheels);
    this.cloth.value.set(flag);
    this.flag = makeFlag(this.wind, this.cloth);
    this.flag.position.set(...car.spec.flag);
    this.group.add(this.flag);
    this.update(0);
  }

  /** New colours without rebuilding the car. */
  repaint(paint: number | undefined, flag: number) {
    this.cloth.value.set(flag);
    this.fullBody = shape(this.car.spec.name + (paint ?? ''), false, () => this.car.spec.body(paint));
    this.lightBody = shape(this.car.spec.name + (paint ?? ''), true, () => this.car.spec.body(paint));
    this.body.geometry = this.fullBody;
  }

  dispose() {
    // Bodies and wheels stay on the graphics card for the next race.
    this.flag.geometry.dispose();
    this.wheels.dispose();
    (this.flag.material as Material).dispose(); this.flag.customDepthMaterial?.dispose();
    this.group.removeFromParent();
  }

  /** Chunky wheels only where their lugs can be seen. `lod` is the preset's distance factor. */
  detail(eye: Vector3, lod: number) {
    const d = this.car.pos.distanceTo(eye), far = this.car.index > 0 && d > (lod < 0.6 ? 0 : TOUCH ? 12 * lod : 34 * lod);
    this.wheels.geometry = far ? this.simpleWheel : this.fullWheel;
    this.body.geometry = this.car.index > 0 && (TOUCH || (far && d > 16)) ? this.lightBody : this.fullBody;
  }

  /** While the shadow map is drawn the simple shapes do: nobody sees bolts in a shadow. */
  shadowPass(on: boolean) {
    if (on) { this.seen = [this.body.geometry, this.wheels.geometry]; this.body.geometry = this.lightBody; this.wheels.geometry = this.simpleWheel; }
    else [this.body.geometry, this.wheels.geometry] = this.seen;
  }
  private seen: [BufferGeometry, BufferGeometry] = [null!, null!];

  update(dt: number) {
    const { car, group } = this;
    group.position.copy(car.pos);
    group.quaternion.copy(car.quat);
    car.spec.wheels.forEach((w, i) => {
      const angle = w.z > 0.5 ? -car.steer * 0.42 : 0;
      Q.setFromEuler(E.set(car.wheelSpin[i], angle, 0, 'YXZ'));
      this.wheels.setMatrixAt(i, M.compose(P.set(w.x, w.r + car.wheelY[i], w.z), Q, S.set(w.w, w.r, w.r)));
    });
    this.wheels.instanceMatrix.needsUpdate = true;
    {
      // Cloth streams against the air speed; at rest a light desert wind takes over.
      const w = this.wind.value, rx = -car.vel.x + 4.5, rz = -car.vel.z - 2.5, ry = -car.vel.y * 0.4;
      P.set(rx, ry, rz).applyQuaternion(Q.copy(car.quat).invert());
      // Swirl behind the cab pushes the cloth outwards, which also shows it to the chase camera.
      P.x += 1.5 + car.speed * 0.55;
      w.lerp(P, dt ? Math.min(1, dt * 7) : 1);
    }
  }
}

/** Torn red flag. Local frame: hangs from the pole at the origin; all motion happens in the vertex shader. */
function makeFlag(wind: { value: Vector3 }, cloth: { value: Color }): Mesh {
  const W = 1.45, H = 0.82, g = new PlaneGeometry(1, 1, 34, 16).translate(0.5, -0.5, 0), R = rng(8), p = g.attributes.position;
  // Ragged fly end: two long tears between fraying strips.
  const cut = [0.93, 0.96, 0.9, 0.94, 0.88, 0.62, 0.86, 0.97, 1, 0.95, 0.98, 0.9, 0.52, 0.8, 0.86, 0.78, 0.7];
  for (let i = 0; i < p.count; i++) {
    const row = Math.floor(i / 35), x = p.getX(i);
    // Only the outer part follows the cut, so the weave near the pole stays even.
    p.setX(i, x * (1 + (cut[row] + (R() - 0.5) * 0.03 - 1) * x * x));
  }
  const vertPars = /* glsl */ `
      uniform vec3 uWind; varying vec2 vCloth;
      vec3 flagPos(vec2 q) {
        float sp = length(uWind), k = clamp(sp / 26.0, 0.0, 1.0);
        vec3 dir = uWind / max(sp, 0.01);
        // Gravity bends the cloth down when the air is slow.
        dir = normalize(vec3(dir.x, dir.y - mix(0.75, 0.05, k), dir.z));
        vec3 side = normalize(cross(vec3(0.0, 1.0, 0.0), dir) + 1e-4);
        float x = q.x * ${W.toFixed(2)}, y = q.y * ${H.toFixed(2)};
        float f = uTime * mix(5.0, 19.0, k), a = x * mix(0.16, 0.13, k);
        float w = sin(x * 5.2 - f + y * 1.5) * a + sin(x * 10.5 - f * 1.63 - y * 3.4) * a * 0.38 + sin(x * 3.0 - f * 0.7 + y * 5.0) * a * 0.4;
        vec3 o = dir * x * (1.0 - 0.1 * abs(w)) + side * w;
        o.y += y + sin(x * 6.0 - f * 0.8) * 0.03 * x;
        return o;
      }`;
  const mat = surface('flag', {
    uniforms: { uWind: wind, uFlag: cloth },
    vertPars,
    vertNormal: /* glsl */ `
      vCloth = position.xy;
      vec3 fp0 = flagPos(position.xy), fpx = flagPos(position.xy + vec2(0.02, 0.0)), fpy = flagPos(position.xy + vec2(0.0, 0.02));
      objectNormal = normalize(cross(fpx - fp0, fpy - fp0));`,
    vertPos: 'transformed = fp0;',
    fragPars: 'varying vec2 vCloth; uniform vec3 uFlag;',
    // Moth holes.
    discardIf: 'length((vCloth - vec2(0.55, -0.34)) * vec2(1.5, 1.0)) < 0.05 || length((vCloth - vec2(0.36, -0.72)) * vec2(1.3, 1.0)) < 0.04',
  });
  g.boundingSphere = new Sphere(new Vector3(), 2.2);
  const m = new Mesh(g, mat);
  m.castShadow = m.receiveShadow = true;
  const depth = new MeshDepthMaterial();
  depth.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, commonUniforms(), { uWind: wind });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\nuniform float uTime;\n${vertPars}`)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed = flagPos(position.xy); vCloth = position.xy;');
  };
  m.customDepthMaterial = depth;
  return m;
}
