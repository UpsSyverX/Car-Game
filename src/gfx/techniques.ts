import type { Scene, WebGLRenderer } from 'three';
import { bakeNoise, noiseModule } from './01-noise';
import { bakeNormals, normalModule } from './02-normal';
import { bakeEnvironment, roughnessModule } from './03-roughness';
import { MODULES } from './materials';

/** Importing this file registers every technique with the materials and passes. */
MODULES.push(noiseModule, normalModule, roughnessModule);

export function initTechniques(renderer: WebGLRenderer, scene: Scene) {
  bakeNoise(renderer);
  bakeNormals(renderer);
  scene.environment = bakeEnvironment(renderer);
}
