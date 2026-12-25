import { BackSide, Mesh, PMREMGenerator, Scene, SphereGeometry, type Texture, type WebGLRenderer } from 'three';
import { SKY_GLSL } from '../world/sky';
import { uNoise } from './01-noise';
import { GROUND_ROUGH, GROUND_SHINE } from './grounds';
import type { SurfaceModule } from './materials';
import { passMaterial } from './pipeline';
import { U } from './tech';

/** Sky plus a ring of canyon walls and a sand floor, by direction. Needs uNoise. */
export const ENVIRONMENT_GLSL = /* glsl */ `
    ${SKY_GLSL}
    vec3 environment(vec3 d) {
      // Less blue than the visible sky: canyon shade is filled by light bounced off red rock.
      vec3 c = skyGradient(d) * mix(vec3(1.0), mix(vec3(1.0), normalize(uWall + 0.12) * 1.75, 0.55), smoothstep(0.1, 0.7, d.y));
      // A ring of canyon walls, so chrome has a horizon to reflect and ambient light is not a full dome.
      float a = atan(d.x, d.z) / 6.2831853, sunSide = max(dot(normalize(d.xz), normalize(uSunDir.xz)), 0.0);
      float ridge = 0.12 + 0.34 * texture2D(uNoise, vec2(a, 0.31)).r - 0.14 * pow(sunSide, 6.0);
      vec3 wall = mix(uWall, uWallShade, smoothstep(-0.5, 0.7, dot(normalize(d.xz), normalize(uSunDir.xz))));
      wall *= 0.8 + 0.5 * texture2D(uNoise, vec2(0.4, d.y * 0.6)).r;
      c = mix(wall, c, smoothstep(ridge - 0.012, ridge + 0.012, d.y));
      vec3 floorCol = uFloor * (0.75 + 0.5 * texture2D(uNoise, d.xz / max(-d.y, 0.05) * 0.12).r);
      c = mix(floorCol, c, smoothstep(-0.03, 0.0, d.y));
      return c;
    }`;

/**
 * 3. Roughness maps. Switches the surfaces from toon light to physically based shading: a roughness and
 * metalness value per pixel, lit by the sun and by an environment map rendered from the game's own sky.
 */
let envRT: { dispose(): void } | null = null;
export function bakeEnvironment(renderer: WebGLRenderer): Texture {
  envRT?.dispose();
  const scene = new Scene();
  const mat = passMaterial({ uNoise }, /* glsl */ `
    varying vec3 vDir; uniform sampler2D uNoise;
    ${ENVIRONMENT_GLSL}
    void main() { gl_FragColor = vec4(environment(normalize(vDir)), 1.0); }`, { side: BackSide, vertexShader: 'varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }' });
  const ball = new SphereGeometry(10, 48, 24);
  scene.add(new Mesh(ball, mat));
  U.uTime.value = 0;
  const pmrem = new PMREMGenerator(renderer);
  const rt = pmrem.fromScene(scene, 0.01), env = rt.texture;
  envRT = rt;
  pmrem.dispose(); mat.dispose(); ball.dispose();
  return env;
}

export const roughnessModule: SurfaceModule = {
  slots: {
    rough: {
      ground: /* glsl */ `
        #ifndef LITE
        if (uTRough > 0.5) {
          ${GROUND_ROUGH}
          #if BIOME == 0
          rough = 0.94 - rutMask * 0.16;
          rough = mix(rough, 0.24, wetness * smoothstep(0.75, 0.3, texture2D(uNoise, vWPos.xz * 0.09).r + 0.1));
          #endif
        }
        #endif`,
      rock: /* glsl */ `
        #ifdef LITE
          rough = 0.9;
        #else
          if (uTRough > 0.5) rough = 0.74 + 0.32 * texture2D(uRockMap, sPos.xz * 0.2 + sPos.y * 0.11).a;
        #endif`,
      car: /* glsl */ `
        if (uTRough > 0.5) {
          vec3 w = triW(sNor);
          #ifdef LITE
            float smear = 0.5;
            // No occlusion pass here: undersides see the ground, not the sky.
            cavity *= 0.42 + 0.58 * smoothstep(-0.75, 0.35, normalize(vWNor).y);
          #else
            float smear = triplanar(uMetalMap, sPos * 0.8, w, 0.8).a;
          #endif
          // Fingerprints and heat haze on chrome, chalking on paint. Rubber stays flat.
          rough *= rough > 0.9 ? 1.0 : 0.62 + 0.76 * smear;
          rough = mix(rough, 0.95, max(rustMask, dirt * 0.85));
          metal *= (1.0 - rustMask * 0.92) * (1.0 - dirt * 0.8);
        }`,
      flag: 'rough = 0.92;',
    },
    final: { ground: GROUND_SHINE },
    light: 'reflectedLight.indirectDiffuse *= cavity; reflectedLight.indirectSpecular *= cavity;',
  },
};
