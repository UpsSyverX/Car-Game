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

const TOUCH = matchMedia('(pointer: coarse)').matches;
const NONE = { aoSlices: 0, aoSteps: 0, fogSteps: 0, shafts: false, lite: true };

/** Desktop. Low is for weak graphics chips. */
const DESK: Record<PresetName, Preset> = {
  mini: { ...NONE, dpr: 1, scale: 0.6, msaa: 0, shadowSize: 512, shadowTaps: 4, reflection: 0, bloomLevels: 4, particles: 0.18, debris: 0, lod: 0.3, off: ['ao', 'planar', 'bloom', 'rim'] },
  low: { ...NONE, dpr: 1, scale: 0.8, msaa: 0, shadowSize: 768, shadowTaps: 4, reflection: 0, bloomLevels: 4, particles: 0.35, debris: 0.3, lod: 0.5, off: ['ao', 'planar'] },
  medium: { dpr: 1, scale: 1, msaa: 2, shadowSize: 1536, shadowTaps: 8, reflection: 0.35, aoSlices: 2, aoSteps: 3, fogSteps: 14, bloomLevels: 5, particles: 0.7, debris: 0.65, lod: 0.8, off: [], shafts: true, lite: false },
  high: { dpr: 1.5, scale: 1, msaa: 4, shadowSize: 2048, shadowTaps: 12, reflection: 0.5, aoSlices: 3, aoSteps: 4, fogSteps: 24, bloomLevels: 6, particles: 1, debris: 1, lod: 1, off: [], shafts: true, lite: false },
};
/**
 * Phones draw differently on every level: one target, short shaders, and the time saved goes into pixels. Their
 * graphics chips smooth edges almost for free (MSAA in tile memory), while extra full-screen passes are what hurts.
 */
const PHONE: Record<PresetName, Preset> = {
  mini: { ...DESK.mini, dpr: 2, scale: 0.65, msaa: 4 },
  low: { ...DESK.low, dpr: 2, scale: 0.75, msaa: 4, shadowSize: 1024, debris: 0.4 },
  medium: { ...NONE, dpr: 2.5, scale: 0.75, msaa: 4, shadowSize: 1024, shadowTaps: 8, reflection: 0, bloomLevels: 5, particles: 0.6, debris: 0.7, lod: 0.75, off: ['ao', 'planar'] },
  high: { ...NONE, dpr: 2.75, scale: 0.85, msaa: 4, shadowSize: 1536, shadowTaps: 12, reflection: 0, bloomLevels: 5, particles: 0.85, debris: 1, lod: 1, off: ['ao', 'planar'] },
};
export const PRESETS = TOUCH ? PHONE : DESK;

const ORDER: PresetName[] = ['mini', 'low', 'medium', 'high'];

/**
 * Keeps the game near 60 fps with two dials: the resolution, and the level (how much is drawn). When it is too
 * slow it trims pixels once and looks whether that helped. If it did not, pixels are not the problem: it gives
 * them back and draws less instead. The picture never gets coarser than about one point per pixel on phones.
 */
export class AutoQuality {
  scale = 1;
  private level: number;
  private ceiling = 3; private readonly bottom = TOUCH ? 0 : 1;
  private acc = 0; private frames = 0;
  /** Seconds to ignore after a change, while new buffers and meshes are set up. */
  private settle = 1.5;
  private slow = 0; private good = 0;
  /** Frame rate and resolution before the trim that is being judged. */
  private trial: { fps: number; scale: number } | null = null;
  /** Trimming pixels was tried on this level and changed nothing. */
  private futile = false;
  private quiet = 0;
  onChange: () => void = () => {};

  /** `fixed`: only the resolution moves, the preset stays what the person picked. */
  constructor(private readonly fixed = false) {
    this.level = TOUCH ? 2 : (navigator.hardwareConcurrency ?? 4) >= 8 ? 3 : 2;
  }
  get preset(): PresetName { return ORDER[this.level]; }
  /** Start judging afresh, for a new race or a new choice. */
  reset() { this.scale = 1; this.trial = null; this.futile = false; this.quiet = this.slow = this.good = this.acc = this.frames = 0; this.settle = 1.5; }

  private change(scale: number, level = this.level) {
    if (level !== this.level) this.futile = false;
    this.scale = scale; this.level = level; this.settle = 1; this.slow = this.good = 0;
    this.onChange();
  }

  /** Call once per rendered frame with the real frame time. */
  sample(dt: number) {
    if (dt > 3) return; // the tab was asleep
    if ((this.settle -= dt) > 0) { this.acc = this.frames = 0; return; }
    this.acc += dt; this.frames++;
    if (this.acc < 1) return;
    const fps = this.frames / this.acc;
    this.quiet -= this.acc;
    this.acc = this.frames = 0;
    const floor = this.fixed ? 0.6 : 0.65;

    if (this.trial) {
      const { fps: before, scale } = this.trial;
      this.trial = null;
      if (fps < before * 1.1 && fps < 52) {
        // Fewer pixels, same speed: put them back, and draw less from here on.
        this.futile = true;
        this.change(scale, this.fixed || this.level <= this.bottom ? this.level : this.level - 1);
        if (!this.fixed) this.ceiling = this.level;
        this.quiet = 30;
        return;
      }
    }
    if (fps < 52) {
      this.good = 0;
      // One bad second can be anything; two in a row count.
      if (++this.slow < 2) return;
      if (!this.futile && this.scale > floor) { this.trial = { fps, scale: this.scale }; this.change(Math.max(floor, this.scale * (fps < 40 ? 0.72 : 0.85))); }
      else if (!this.fixed && this.level > this.bottom) { this.change(1, this.level - 1); this.ceiling = this.level; this.quiet = 30; }
    } else {
      this.slow = 0;
      if (fps < 57 || this.quiet > 0 || ++this.good < 8) return;
      if (this.scale < 1) { this.change(Math.min(1, this.scale * 1.15)); this.quiet = 12; }
      else if (!this.fixed && this.level < this.ceiling) { this.change(0.85, this.level + 1); this.quiet = 12; }
    }
  }
}
