import { store } from '../core/store';
import { clamp, lerp } from '../core/math';
import type { Car } from '../game/car';
import type { Vector3 } from 'three';

/** Phone speakers are small and quiet. */
const LEVEL = matchMedia('(pointer: coarse)').matches ? 1.15 : 0.75;
const GEARS = [0, 13, 23, 34, 46, 75];

/** One V8: detuned saws at the firing rate, a half-rate throb for the lope, and drive. */
class Engine {
  readonly out: GainNode;
  private readonly oscs: { o: OscillatorNode; k: number }[] = [];
  private readonly filter: BiquadFilterNode;
  private readonly whine: OscillatorNode;
  private readonly whineGain: GainNode;
  private gear = 1;
  private rpm = 900;

  constructor(private readonly ctx: AudioContext, dest: AudioNode, private readonly tone: number) {
    this.out = ctx.createGain();
    this.out.gain.value = 0;
    this.filter = ctx.createBiquadFilter();
    this.filter.type = 'lowpass'; this.filter.Q.value = 1.4;
    const drive = ctx.createWaveShaper(), n = 512, curve = new Float32Array(n);
    for (let i = 0; i < n; i++) { const x = (i / (n - 1)) * 2 - 1; curve[i] = Math.tanh(x * 3.4) * 0.8; }
    drive.curve = curve;
    const mix = ctx.createGain();
    mix.gain.value = 0.4;
    for (const [type, k, g] of [['sawtooth', 0.5, 0.6], ['sawtooth', 1, 0.42], ['square', 0.25, 0.4], ['sawtooth', 1.507, 0.16]] as const) {
      const o = ctx.createOscillator(), a = ctx.createGain();
      o.type = type; a.gain.value = g;
      o.connect(a).connect(mix);
      o.start();
      this.oscs.push({ o, k });
    }
    mix.connect(drive).connect(this.filter).connect(this.out).connect(dest);
    this.whine = ctx.createOscillator();
    this.whineGain = ctx.createGain();
    this.whineGain.gain.value = 0;
    this.whine.connect(this.whineGain).connect(this.out);
    this.whine.start();
  }

  update(speed: number, gas: number, boost: boolean, volume: number) {
    const v = Math.abs(speed);
    if (v > GEARS[this.gear] + 0.8 && this.gear < 5) this.gear++;
    else if (v < GEARS[this.gear - 1] - 1.5 && this.gear > 1) this.gear--;
    const a = GEARS[this.gear - 1], b = GEARS[this.gear], k = clamp((v - a * 0.55) / (b - a * 0.55), 0, 1.1);
    const want = v < 1.5 ? 950 + gas * 2600 : lerp(1700, 5900, k) + (boost ? 700 : 0) - (gas ? 0 : 500);
    this.rpm += (want - this.rpm) * 0.2;
    const t = this.ctx.currentTime, f = (this.rpm / 60) * 2 * this.tone;
    for (const { o, k: m } of this.oscs) o.frequency.setTargetAtTime(f * m, t, 0.03);
    this.filter.frequency.setTargetAtTime(280 + this.rpm * (gas ? 0.42 : 0.2) + (boost ? 900 : 0), t, 0.05);
    this.whine.frequency.setTargetAtTime(f * 6.1, t, 0.03);
    this.whineGain.gain.setTargetAtTime(gas * clamp(this.rpm / 6000, 0, 1) * 0.045, t, 0.08);
    this.out.gain.setTargetAtTime(volume * (0.5 + 0.5 * gas), t, 0.06);
  }
}

export class GameAudio {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private engine!: Engine;
  private rivals: Engine[] = [];
  private noise!: AudioBuffer;
  private skid!: GainNode; private skidTone!: BiquadFilterNode;
  private wind!: GainNode; private windTone!: BiquadFilterNode;
  private jet!: GainNode; private rumble!: GainNode; private gravel!: GainNode;
  muted = store.get('mute') === '1';
  private wasBoost = false;

  /** Call from tap, click or key events: browsers only allow sound there, and phones not before the finger lifts. */
  unlock() {
    if (this.ctx) { if (this.ctx.state !== 'running') void this.ctx.resume(); return; }
    // iPhones treat web audio as a ringtone and mute it with the silent switch, unless it is declared as media.
    const session = (navigator as unknown as { audioSession?: { type: string } }).audioSession;
    if (session) session.type = 'playback';
    else if (/iP(hone|ad|od)/.test(navigator.userAgent)) this.mediaFallback();
    const ctx = (this.ctx = new AudioContext());
    void ctx.resume();
    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : LEVEL;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.ratio.value = 5;
    this.master.connect(comp).connect(ctx.destination);
    this.noise = ctx.createBuffer(1, ctx.sampleRate * 2.5, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.engine = new Engine(ctx, this.master, 1);
    this.rivals = [new Engine(ctx, this.master, 0.86), new Engine(ctx, this.master, 1.17)];
    const layer = (type: BiquadFilterType, f: number, q: number) => {
      const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), g = ctx.createGain();
      s.buffer = this.noise; s.loop = true;
      b.type = type; b.frequency.value = f; b.Q.value = q;
      g.gain.value = 0;
      s.connect(b).connect(g).connect(this.master);
      s.start(0, Math.random() * 2);
      return [g, b] as const;
    };
    [this.skid, this.skidTone] = layer('bandpass', 900, 2.2);
    [this.wind, this.windTone] = layer('bandpass', 400, 0.6);
    [this.jet] = layer('highpass', 1500, 0.7);
    [this.rumble] = layer('lowpass', 130, 1);
    [this.gravel] = layer('bandpass', 260, 0.8);
  }

  /** Older iPhones: a looping silent clip moves the page into the media channel. */
  private mediaFallback() {
    const n = 4000, b = new DataView(new ArrayBuffer(44 + n)), str = (o: number, s: string) => [...s].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));
    str(0, 'RIFF'); b.setUint32(4, 36 + n, true); str(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true);
    b.setUint32(24, 8000, true); b.setUint32(28, 8000, true); b.setUint16(32, 1, true); b.setUint16(34, 8, true); str(36, 'data'); b.setUint32(40, n, true);
    for (let i = 0; i < n; i++) b.setUint8(44 + i, 128);
    const a = new Audio(URL.createObjectURL(new Blob([b], { type: 'audio/wav' })));
    a.loop = true;
    void a.play().catch(() => {});
  }

  get running() { return this.ctx?.state === 'running'; }

  toggleMute() {
    this.muted = !this.muted;
    store.set('mute', this.muted ? '1' : '0');
    if (this.ctx) this.master.gain.setTargetAtTime(this.muted ? 0 : LEVEL, this.ctx.currentTime, 0.03);
    return this.muted;
  }
  suspend(on: boolean) { if (this.ctx) void (on ? this.ctx.suspend() : this.ctx.resume()); }

  update(cars: readonly Car[], ear: Vector3, active: boolean) {
    if (!this.ctx) return;
    const me = cars[0], t = this.ctx.currentTime, on = active ? 1 : 0.35;
    const gas = me.boosting ? 1 : me.controls.throttle;
    this.engine.update(me.forward, gas, me.boosting, 0.3 * on);
    const near = cars.slice(1).map((c) => ({ c, d: c.pos.distanceTo(ear) })).sort((a, b) => a.d - b.d);
    this.rivals.forEach((e, i) => { const n = near[i]; if (n) e.update(n.c.forward, 1, n.c.boosting, 0.2 * on * clamp(1 - n.d / 60, 0, 1) ** 2); });
    const set = (g: GainNode, v: number, tc = 0.06) => g.gain.setTargetAtTime(v, t, tc);
    const ground = me.grounded > 1 ? 1 : 0, sp = clamp(me.speed / 60, 0, 1);
    const slide = ground * clamp((Math.abs(me.slip) - 0.12) * 2.4 + (me.braking ? 0.35 : 0), 0, 1) * clamp(me.speed / 14, 0, 1);
    set(this.skid, slide * 0.42 * on);
    this.skidTone.frequency.setTargetAtTime(620 + me.speed * 13 + Math.abs(me.slip) * 260, t, 0.08);
    set(this.wind, sp * sp * 0.3 * on, 0.2);
    this.windTone.frequency.setTargetAtTime(280 + sp * 900, t, 0.2);
    set(this.gravel, ground * sp * 0.26 * on);
    set(this.jet, me.boosting ? 0.2 * on : 0, me.boosting ? 0.04 : 0.16);
    set(this.rumble, me.boosting ? 0.95 * on : 0, 0.08);
    if (me.boosting && !this.wasBoost) this.burst(0.5, 700, 'bandpass', 0.5);
    this.wasBoost = me.boosting;
  }

  private burst(len: number, freq: number, type: BiquadFilterType, vol: number) {
    if (!this.ctx) return;
    const c = this.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime;
    s.buffer = this.noise; f.type = type; f.frequency.setValueAtTime(freq, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(40, freq * 0.3), t + len);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len);
    s.connect(f).connect(g).connect(this.master);
    s.start(t, Math.random()); s.stop(t + len);
  }
  private tone(freq: number, len: number, vol: number, type: OscillatorType = 'square', to = freq) {
    if (!this.ctx) return;
    const c = this.ctx, o = c.createOscillator(), g = c.createGain(), t = c.currentTime;
    o.type = type; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len);
    o.connect(g).connect(this.master);
    o.start(t); o.stop(t + len);
  }
  beep(go: boolean) { this.tone(go ? 880 : 440, go ? 0.7 : 0.22, 0.2, 'square'); }
  hit(v: number) { this.burst(0.22 + v * 0.25, 900, 'lowpass', 0.35 + v * 0.8); this.tone(95, 0.2, 0.4 * v + 0.08, 'triangle', 38); }
  land(v: number) { this.burst(0.25, 260, 'lowpass', 0.4 + v * 0.7); }
  splash(v: number) { this.burst(0.6, 2600, 'bandpass', 0.35 + v * 0.35); }
  chime() { this.tone(1320, 0.14, 0.07, 'sine', 1760); }
  lap() { this.tone(660, 0.16, 0.12, 'triangle'); setTimeout(() => this.tone(990, 0.3, 0.12, 'triangle'), 110); }
}
