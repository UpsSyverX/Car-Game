import type { WebGLRenderer } from 'three';
import type { World } from '../world/world';
import { bakeNoise, bakeStrata, noiseModule } from './01-noise';
import { bakeNormals, normalModule } from './02-normal';
import { bakeEnvironment, roughnessModule } from './03-roughness';
import { bakeSunMap, shadowModule } from './05-shadows';
import { sssModule } from './06-sss';
import { rimModule } from './08-rim';
import { fogModule } from './09-fog';
import { bakeAmbient, uAmbient } from './ambient';
import { MODULES } from './materials';

/** Importing this file registers every technique with the materials and passes. */
MODULES.push(noiseModule, normalModule, roughnessModule, shadowModule, sssModule, rimModule, fogModule, { uniforms: { uAmbient } });

/** Textures every map shares. Once per page. */
export function initTechniques(renderer: WebGLRenderer) {
  bakeNoise(renderer);
  bakeNormals(renderer);
}

/** Light and rock of one map. */
export function lightWorld(renderer: WebGLRenderer, world: World) {
  bakeStrata(renderer);
  world.scene.environment = bakeEnvironment(renderer);
  bakeAmbient(renderer);
  bakeSunMap(renderer, world.scene, world.casters, world.track.bounds);
}
