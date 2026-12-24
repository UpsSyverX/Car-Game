import type { TechId } from '../gfx/tech';

/** `mini` is not offered in the menu: Auto falls back to it on phones that cannot keep up on Low. */
export type PresetName = 'mini' | 'low' | 'medium' | 'high';
export type QualityMode = Exclude<PresetName, 'mini'> | 'auto';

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
  /** Built for phones: one render target, short shaders, light models. */
  lite: boolean;
}

export const PRESETS: Record<PresetName, Preset> = {
  mini: { dpr: matchMedia('(pointer: coarse)').matches ? 1.5 : 1, scale: 0.6, msaa: 0, shadowSize: 512, shadowTaps: 4, reflection: 0, aoSlices: 0, aoSteps: 0, fogSteps: 0, bloomLevels: 4, particles: 0.18, debris: 0, lod: 0.3, off: ['ao', 'planar', 'bloom', 'rim'], shafts: false, lite: true },
  low: { dpr: matchMedia('(pointer: coarse)').matches ? 1.5 : 1, scale: 0.8, msaa: 0, shadowSize: 768, shadowTaps: 4, reflection: 0, aoSlices: 0, aoSteps: 0, fogSteps: 0, bloomLevels: 4, particles: 0.35, debris: 0.3, lod: 0.5, off: ['ao', 'planar'], shafts: false, lite: true },
  medium: { dpr: 1, scale: 1, msaa: 2, shadowSize: 1536, shadowTaps: 8, reflection: 0.35, aoSlices: 2, aoSteps: 3, fogSteps: 14, bloomLevels: 5, particles: 0.7, debris: 0.65, lod: 0.8, off: [], shafts: true, lite: false },
  high: { dpr: 1.5, scale: 1, msaa: 4, shadowSize: 2048, shadowTaps: 12, reflection: 0.5, aoSlices: 3, aoSteps: 4, fogSteps: 24, bloomLevels: 6, particles: 1, debris: 1, lod: 1, off: [], shafts: true, lite: false },
};

const ORDER: PresetName[] = ['mini', 'low', 'medium', 'high'];

/**
 * Picks a starting preset, then trims render scale and steps presets until the frame time fits 60 fps.
 * Phones run on Low, where mostly the resolution moves, with one lighter step below for old ones.
 */
export class AutoQuality {
  scale = 1;
  private acc = 0; private frames = 0; private good = 0;
  private level: number;
  private ceiling: number; private readonly floor: number;
  /** Frame rate before the last cut, to notice cuts that change nothing. */
  private before = 0; private useless = 0; private capped = false;
  private began = { level: 0, ceiling: 0 };
  onChange: () => void = () => {};

  /** `fixed`: only the resolution moves, the preset stays what the person picked. */
  constructor(private readonly fixed = false) {
    const touch = matchMedia('(pointer: coarse)').matches;
    this.ceiling = touch ? 1 : 3;
    this.floor = touch ? 0 : 1;
    this.level = touch ? 1 : (navigator.hardwareConcurrency ?? 4) >= 8 ? 3 : 2;
  }
  get preset(): PresetName { return ORDER[this.level]; }

  /** Call once per rendered frame with the real frame time. */
  sample(dt: number) {
    if (dt > 3) return; // the tab was asleep
    this.acc += dt; this.frames++;
    if (this.acc < (this.frames < 45 ? 0.8 : 1.5)) return;
    const fps = this.frames / this.acc;
    this.acc = this.frames = 0;
    // Battery savers hold pages at 30 fps. If cutting pixels twice changes nothing there, give the sharpness back.
    if (this.capped) { if (fps > 27 && fps < 33) return; this.capped = false; }
    if (fps < 52) {
      this.good = 0;
      this.useless = this.before && Math.abs(fps - this.before) < 1 && fps > 28.5 && fps < 31 ? this.useless + 1 : 0;
      if (!this.before) this.began = { level: this.level, ceiling: this.ceiling };
      this.before = fps;
      if (this.useless >= 2) { this.capped = true; this.useless = this.before = 0; this.scale = 1; Object.assign(this, this.began); this.onChange(); return; }
      if (this.scale > 0.72 && fps > 34) this.scale = Math.max(0.7, this.scale - 0.12);
      else if (!this.fixed && this.level > this.floor) { this.level--; this.scale = 1; this.ceiling = this.level; }
      else if (this.scale > (this.fixed ? 0.46 : 0.56)) this.scale -= 0.14;
      else return;
      this.onChange();
    } else {
      this.before = this.useless = 0;
      if (fps <= 57 || ++this.good < 5) return;
      this.good = 0;
      if (this.scale < 1) this.scale = Math.min(1, this.scale + 0.12);
      else if (!this.fixed && this.level < this.ceiling) this.level++;
      else return;
      this.onChange();
    }
  }
}
