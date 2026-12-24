import { CustomBlending, CylinderGeometry, InstancedBufferAttribute, InstancedMesh, Matrix4, OneFactor, OneMinusSrcAlphaFactor, Quaternion, ShaderMaterial, Vector3 } from 'three';
import type { Car } from '../game/car';
import { COMMON_GLSL, commonUniforms, U } from '../gfx/tech';

const M = new Matrix4(), Q = new Quaternion(), P = new Vector3(), S = new Vector3(), D = new Vector3(), Z = new Vector3(0, 0, 1);

/** Nitro jets: one tapered shell per exhaust, all cars in one draw call. */
export class Flames {
  readonly mesh: InstancedMesh;
  private readonly heat: InstancedBufferAttribute;
  private readonly level: number[];

  constructor(private readonly cars: readonly Car[]) {
    const n = cars.reduce((a, c) => a + c.spec.exhausts.length, 0);
    const g = new CylinderGeometry(0.02, 1, 1, 14, 10, true).translate(0, 0.5, 0).rotateX(Math.PI / 2);
    this.heat = new InstancedBufferAttribute(new Float32Array(n), 1);
    g.setAttribute('aHeat', this.heat);
    const mat = new ShaderMaterial({
      transparent: true, depthTest: false, depthWrite: false, side: 2,
      blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
      uniforms: { ...commonUniforms(), uDepth: U.uDepth, uRes: U.uRes, uNear: U.uNear, uFar: U.uFar },
      vertexShader: /* glsl */ `
        ${COMMON_GLSL}
        attribute float aHeat; varying float vL, vHeat, vZ, vEdge;
        void main() {
          vL = position.z; vHeat = aHeat;
          float id = instanceMatrix[3].x * 3.0 + instanceMatrix[3].z;
          vec3 p = position;
          float belly = 1.0 + 0.9 * sin(min(vL * 3.6, 3.1416)) * (1.0 - vL);
          p.xy *= belly * (1.0 + 0.16 * sin(uTime * 60.0 + vL * 14.0 + id));
          p.xy += vL * vL * 0.7 * vec2(sin(uTime * 37.0 + id), cos(uTime * 43.0 + id));
          vec4 v = modelViewMatrix * instanceMatrix * vec4(p, 1.0);
          vec3 n = normalize(mat3(modelViewMatrix) * mat3(instanceMatrix) * vec3(position.xy + 1e-4, 0.25));
          vEdge = abs(dot(n, normalize(-v.xyz)));
          vZ = -v.z;
          gl_Position = projectionMatrix * v;
        }`,
      fragmentShader: /* glsl */ `
        ${COMMON_GLSL}
        #include <packing>
        uniform sampler2D uDepth; uniform vec2 uRes; uniform float uNear, uFar;
        varying float vL, vHeat, vZ, vEdge;
        void main() {
          float scene = -perspectiveDepthToViewZ(texture2D(uDepth, gl_FragCoord.xy / uRes).x, uNear, uFar);
          if (vHeat < 0.02 || (uDirect < 0.5 && scene < vZ - 0.03)) discard;
          float a = pow(1.0 - vL, 1.3) * vHeat;
          // Blue core at the pipe, orange tongue behind it.
          vec3 c = mix(vec3(0.35, 0.6, 1.0), vec3(1.0, 0.34, 0.06), smoothstep(0.02, 0.32, vL));
          if (uTBloom > 0.5) c = mix(vec3(0.9, 0.34, 0.22), vec3(1.0, 0.13, 0.008), smoothstep(0.0, 0.3, vL));
          if (uTBloom > 0.5) gl_FragColor = vec4(c * a * (0.2 + vEdge * vEdge) * mix(5.0, 9.0, vL), 0.0);
          else gl_FragColor = vec4(c, 1.0) * step(0.18, a) * 0.95;
        }`,
    });
    this.mesh = new InstancedMesh(g, mat, n);
    this.mesh.frustumCulled = false;
    this.level = cars.map(() => 0);
  }

  dispose() { this.mesh.removeFromParent(); this.mesh.geometry.dispose(); (this.mesh.material as ShaderMaterial).dispose(); this.mesh.dispose(); }

  update(dt: number) {
    let k = 0;
    this.cars.forEach((c, i) => {
      this.level[i] += ((c.boosting ? 1 : 0) - this.level[i]) * Math.min(1, dt * (c.boosting ? 14 : 7));
      const l = this.level[i];
      for (const e of c.spec.exhausts) {
        P.set(...e.p).applyQuaternion(c.quat).add(c.pos);
        D.set(...e.d).normalize().applyQuaternion(c.quat);
        const r = c.spec.name === 'NEEDLE' ? 0.27 : 0.085, len = (0.55 + Math.random() * 0.5) * (r > 0.2 ? 2 : 1.25) * l + 0.001;
        this.mesh.setMatrixAt(k, M.compose(P, Q.setFromUnitVectors(Z, D), S.set(r, r, len)));
        this.heat.setX(k++, l);
      }
    });
    this.mesh.instanceMatrix.needsUpdate = this.heat.needsUpdate = true;
  }
}
