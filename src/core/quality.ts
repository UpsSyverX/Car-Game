import type { TechId } from '../gfx/tech';

export type PresetName = 'low' | 'medium' | 'high';
export type QualityMode = PresetName | 'auto';

export interface Preset {
  /** Device pixel ratio cap and extra render scale. */
  dpr: number; scale: number;
  msaa: number;
  shadowSize: number; shadowTaps: number;
  reflection: number;
  aoSlices: number; aoSteps: number;
  fogSteps: number;
  bloomLevels: number;
  particles: number; debris: number;
  /** Multiplies LOD distances: below 1 switches to coarser meshes sooner. */
  lod: number;
  /** Techniques this preset never runs, whatever the Graphics Lab says. */
  off: readonly TechId[];
  shafts: boolean;
}

export const PRESETS: Record<PresetName, Preset> = {
  low: { dpr: matchMedia('(pointer: coarse)').matches ? 1.5 : 1, scale: 0.8, msaa: 0, shadowSize: 1024, shadowTaps: 4, reflection: 0, aoSlices: 0, aoSteps: 0, fogSteps: 0, bloomLevels: 4, particles: 0.35, debris: 0.3, lod: 0.5, off: ['ao', 'planar'], shafts: false },
  medium: { dpr: 1, scale: 1, msaa: 2, shadowSize: 1536, shadowTaps: 8, reflection: 0.35, aoSlices: 2, aoSteps: 3, fogSteps: 14, bloomLevels: 5, particles: 0.7, debris: 0.65, lod: 0.8, off: [], shafts: true },
  high: { dpr: 1.5, scale: 1, msaa: 4, shadowSize: 2048, shadowTaps: 12, reflection: 0.5, aoSlices: 3, aoSteps: 4, fogSteps: 24, bloomLevels: 6, particles: 1, debris: 1, lod: 1, off: [], shafts: true },
};

const ORDER: PresetName[] = ['low', 'medium', 'high'];

/** Picks a starting preset, then trims render scale and steps presets until the frame time fits 60 fps. */
export class AutoQuality {
  scale = 1;
  private acc = 0; private frames = 0; private good = 0;
  private level: number;
  private ceiling = 2;
  onChange: () => void = () => {};

  constructor() {
    const touch = matchMedia('(pointer: coarse)').matches;
    this.level = touch ? 0 : (navigator.hardwareConcurrency ?? 4) >= 8 ? 2 : 1;
  }
  get preset(): PresetName { return ORDER[this.level]; }

  /** Call once per rendered frame with the real frame time. */
  sample(dt: number) {
    if (dt > 3) return; // the tab was asleep
    this.acc += dt; this.frames++;
    if (this.acc < 1.5) return;
    const fps = this.frames / this.acc;
    this.acc = this.frames = 0;
    if (fps < 52) {
      this.good = 0;
      if (this.scale > 0.72 && fps > 34) this.scale = Math.max(0.7, this.scale - 0.12);
      else if (this.level > 0) { this.level--; this.scale = 1; this.ceiling = this.level; }
      else if (this.scale > 0.5) this.scale -= 0.12;
      else return;
      this.onChange();
    } else if (fps > 57 && ++this.good >= 5) {
      this.good = 0;
      if (this.scale < 1) this.scale = Math.min(1, this.scale + 0.12);
      else if (this.level < this.ceiling) this.level++;
      else return;
      this.onChange();
    }
  }
}
