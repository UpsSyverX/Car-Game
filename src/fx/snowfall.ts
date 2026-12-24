import { InstancedBufferAttribute, InstancedBufferGeometry, Mesh, PlaneGeometry, ShaderMaterial } from 'three';
import { COMMON_GLSL, commonUniforms, U } from '../gfx/tech';

const COUNT = 1400;

/** Light snow or steady rain in a box that travels with the camera. All motion is in the vertex shader. */
export class Snowfall {
  readonly mesh: Mesh;
  private readonly geo = new InstancedBufferGeometry();
  private readonly rain = { value: 0 };
  set kind(k: 'snow' | 'rain' | null) { this.mesh.visible = k !== null; this.rain.value = k === 'rain' ? 1 : 0; }
  set amount(k: number) { this.geo.instanceCount = Math.round(COUNT * k); }

  constructor() {
    const quad = new PlaneGeometry(2, 2), a = new Float32Array(COUNT * 4);
    for (let i = 0; i < a.length; i++) a[i] = Math.random();
    this.geo.setAttribute('position', quad.attributes.position); this.geo.setIndex(quad.index);
    this.geo.setAttribute('aSeed', new InstancedBufferAttribute(a, 4));
    this.amount = 1;
    this.mesh = new Mesh(this.geo, new ShaderMaterial({
      transparent: true, depthTest: false, depthWrite: false,
      uniforms: { ...commonUniforms(), uRain: this.rain, uDepth: U.uDepth, uRes: U.uRes, uNear: U.uNear, uFar: U.uFar },
      vertexShader: /* glsl */ `
        ${COMMON_GLSL}
        uniform float uRain; attribute vec4 aSeed; varying vec2 vUv; varying float vZ, vA;
        void main() {
          const vec3 BOX = vec3(44.0, 24.0, 44.0);
          vec3 p = aSeed.xyz * BOX + vec3(uTime * 1.6 + sin(uTime * 0.9 + aSeed.w * 40.0) * 0.6, -uTime * mix(1.5 + aSeed.w, 17.0 + 5.0 * aSeed.w, uRain), -uTime * 0.8);
          p = cameraPosition + mod(p - cameraPosition + BOX * 0.5, BOX) - BOX * 0.5;
          vec4 v = viewMatrix * vec4(p, 1.0);
          // Drops are drawn as streaks along their fall.
          vec3 down = mat3(viewMatrix) * vec3(0.05, 1.0, -0.03);
          v.xyz += uRain > 0.5 ? vec3(position.x * 0.0075, 0.0, 0.0) + down * position.y * 0.34 : vec3(position.xy * mix(0.018, 0.045, aSeed.w), 0.0);
          vUv = position.xy; vZ = -v.z;
          vA = smoothstep(0.8, 2.5, vZ) * smoothstep(23.0, 14.0, vZ);
          gl_Position = projectionMatrix * v;
        }`,
      fragmentShader: /* glsl */ `
        ${COMMON_GLSL}
        #include <packing>
        uniform float uRain; uniform sampler2D uDepth; uniform vec2 uRes; uniform float uNear, uFar; varying vec2 vUv; varying float vZ, vA;
        void main() {
          float a = uRain > 0.5 ? (1.0 - abs(vUv.x)) * (1.0 - vUv.y * vUv.y) * vA * 0.26 : smoothstep(1.0, 0.2, length(vUv)) * vA * 0.8;
          if (a < 0.01) discard;
          if (uDirect < 0.5 && -perspectiveDepthToViewZ(texture2D(uDepth, gl_FragCoord.xy / uRes).x, uNear, uFar) < vZ) discard;
          gl_FragColor = vec4(uRain > 0.5 ? uLow * 0.95 : uMid * 0.7 + uSunColor * 0.09, a);
        }`,
    }));
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
  }
}
