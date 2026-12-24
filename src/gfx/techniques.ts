import type { WebGLRenderer } from 'three';
import { bakeNoise, noiseModule } from './01-noise';
import { bakeNormals, normalModule } from './02-normal';
import { MODULES } from './materials';

/** Importing this file registers every technique with the materials and passes. */
MODULES.push(noiseModule, normalModule);

export function initTechniques(renderer: WebGLRenderer) {
  bakeNoise(renderer);
  bakeNormals(renderer);
}
