import type { WebGLRenderer } from 'three';
import { bakeNoise, noiseModule } from './01-noise';
import { MODULES } from './materials';

/** Importing this file registers every technique with the materials and passes. */
MODULES.push(noiseModule);

export function initTechniques(renderer: WebGLRenderer) {
  bakeNoise(renderer);
}
