import { CustomBlending, InstancedMesh, Matrix4, PlaneGeometry, ShaderMaterial, SrcColorFactor, Vector3, ZeroFactor } from 'three';
import type { Car } from '../game/car';

const M = new Matrix4(), P = new Vector3(), S = new Vector3();

/** Soft darkness where a car sits on the ground. Stands in for ambient occlusion where that pass does not run. */
export class ContactShadows {
  readonly mesh: InstancedMesh;
  constructor(private readonly cars: readonly Car[]) {
    this.mesh = new InstancedMesh(new PlaneGeometry(2, 2).rotateX(-Math.PI / 2), new ShaderMaterial({
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
      blending: CustomBlending, blendSrc: ZeroFactor, blendDst: SrcColorFactor,
      vertexShader: 'varying vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.0); }',
      fragmentShader: 'varying vec2 vP; void main() { vec2 q = max(abs(vP) - vec2(0.42, 0.55), 0.0) / vec2(0.58, 0.45); float k = smoothstep(1.0, 0.0, length(q)); gl_FragColor = vec4(vec3(1.0 - 0.62 * k * k), 1.0); }',
    }), cars.length);
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 14;
  }
  update() {
    this.cars.forEach((c, i) => {
      // Fades by shrinking when the car leaves the ground.
      const k = c.grounded > 1 ? 1 : 0.001;
      this.mesh.setMatrixAt(i, M.compose(P.copy(c.pos).setY(c.pos.y + 0.05), c.quat, S.set((c.spec.half[1] + 0.45) * k, 1, (c.spec.half[0] + 0.4) * k)));
    });
    this.mesh.instanceMatrix.needsUpdate = true;
  }
  dispose() { this.mesh.removeFromParent(); this.mesh.geometry.dispose(); (this.mesh.material as ShaderMaterial).dispose(); this.mesh.dispose(); }
}
