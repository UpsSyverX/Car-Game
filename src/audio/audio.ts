import { store } from '../core/store';
import { clamp, lerp } from '../core/math';
import type { Car } from '../game/car';
import type { Vector3 } from 'three';

/** Phone speakers are small and quiet. */
const TOUCH = matchMedia('(pointer: coarse)').matches, LEVEL = TOUCH ? 1.15 : 0.75;
const GEARS = [0, 13, 23, 34, 46, 75];

/**
 * A smoothed control. Values are eased here and written directly: scheduling an automation event per frame
 * piles up in Safari, which keeps every past event and gets slower the longer a race runs.
 */
class Knob {
  private v: number; private sent: number;
  constructor(private readonly p: AudioParam) { this.v = this.sent = p.value; }
  to(want: number, dt: number, time: number) {
    this.v += (want - this.v) * (1 - Math.exp(-dt / time));
    if (Math.abs(this.v - this.sent) > Math.abs(this.sent) * 0.004 + 1e-4) this.p.value = this.sent = this.v;
  }
}

/** One V8: detuned saws at the firing rate, a half-rate throb for the lope, and drive. */
class Engine {
  readonly out: GainNode;
  private readonly oscs: { f: Knob; k: number }[] = [];
  private readonly filter: BiquadFilterNode;
  private readonly whine: OscillatorNode;
  private readonly whineGain: GainNode;
  private readonly cut: Knob; private readonly whineF: Knob; private readonly whineV: Knob; private readonly vol: Knob;
  private gear = 1;
  private rpm = 900;

  constructor(ctx: AudioContext, dest: AudioNode, private readonly tone: number) {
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
      this.oscs.push({ f: new Knob(o.frequency), k });
    }
    mix.connect(drive).connect(this.filter).connect(this.out).connect(dest);
    this.whine = ctx.createOscillator();
    this.whineGain = ctx.createGain();
    this.whineGain.gain.value = 0;
    this.whine.connect(this.whineGain).connect(this.out);
    this.whine.start();
    this.cut = new Knob(this.filter.frequency); this.whineF = new Knob(this.whine.frequency);
    this.whineV = new Knob(this.whineGain.gain); this.vol = new Knob(this.out.gain);
  }

  update(dt: number, speed: number, gas: number, boost: boolean, volume: number) {
    const v = Math.abs(speed);
    if (v > GEARS[this.gear] + 0.8 && this.gear < 5) this.gear++;
    else if (v < GEARS[this.gear - 1] - 1.5 && this.gear > 1) this.gear--;
    const a = GEARS[this.gear - 1], b = GEARS[this.gear], k = clamp((v - a * 0.55) / (b - a * 0.55), 0, 1.1);
    const want = v < 1.5 ? 950 + gas * 2600 : lerp(1700, 5900, k) + (boost ? 700 : 0) - (gas ? 0 : 500);
    this.rpm += (want - this.rpm) * 0.2;
    const f = (this.rpm / 60) * 2 * this.tone;
    for (const o of this.oscs) o.f.to(f * o.k, dt, 0.03);
    this.cut.to(280 + this.rpm * (gas ? 0.42 : 0.2) + (boost ? 900 : 0), dt, 0.05);
    this.whineF.to(f * 6.1, dt, 0.03);
    this.whineV.to(gas * clamp(this.rpm / 6000, 0, 1) * 0.045, dt, 0.08);
    this.vol.to(volume * (0.5 + 0.5 * gas), dt, 0.06);
  }
}

export class GameAudio {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private engine!: Engine;
  private rivals: Engine[] = [];
  private noise!: AudioBuffer;
  private skid!: Knob; private skidTone!: Knob;
  private wind!: Knob; private windTone!: Knob;
  private jet!: Knob; private rumble!: Knob; private gravel!: Knob; private drops!: Knob;
  /** Steady rain, and frogs, on the swamp map. */
  rain = false;
  private croak = 3;
  private last = 0;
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
    this.rivals = [0.86, 1.17].slice(0, TOUCH ? 1 : 2).map((tone) => new Engine(ctx, this.master, tone));
    const layer = (type: BiquadFilterType, f: number, q: number) => {
      const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), g = ctx.createGain();
      s.buffer = this.noise; s.loop = true;
      b.type = type; b.frequency.value = f; b.Q.value = q;
      g.gain.value = 0;
      s.connect(b).connect(g).connect(this.master);
      s.start(0, Math.random() * 2);
      return [new Knob(g.gain), new Knob(b.frequency)] as const;
    };
    [this.skid, this.skidTone] = layer('bandpass', 900, 2.2);
    [this.wind, this.windTone] = layer('bandpass', 400, 0.6);
    [this.jet] = layer('highpass', 1500, 0.7);
    [this.rumble] = layer('lowpass', 130, 1);
    [this.gravel] = layer('bandpass', 260, 0.8);
    [this.drops] = layer('highpass', 3200, 0.4);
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
    const me = cars[0], now = performance.now() / 1000, dt = Math.min(0.1, now - this.last), on = active ? 1 : 0.35;
    // Half the frames are plenty for the ear.
    if (dt < 0.024) return;
    this.last = now;
    const gas = me.boosting ? 1 : me.controls.throttle;
    this.engine.update(dt, me.forward, gas, me.boosting, 0.3 * on);
    const near = cars.slice(1).map((c) => ({ c, d: c.pos.distanceTo(ear) })).sort((a, b) => a.d - b.d);
    this.rivals.forEach((e, i) => { const n = near[i]; if (n) e.update(dt, n.c.forward, 1, n.c.boosting, 0.2 * on * clamp(1 - n.d / 60, 0, 1) ** 2); });
    const set = (k: Knob, v: number, time = 0.06) => k.to(v, dt, time);
    const ground = me.grounded > 1 ? 1 : 0, sp = clamp(me.speed / 60, 0, 1);
    const slide = ground * clamp((Math.abs(me.slip) - 0.12) * 2.4 + (me.braking ? 0.35 : 0), 0, 1) * clamp(me.speed / 14, 0, 1);
    set(this.skid, slide * 0.42 * on);
    set(this.skidTone, 620 + me.speed * 13 + Math.abs(me.slip) * 260, 0.08);
    set(this.wind, sp * sp * 0.3 * on, 0.2);
    set(this.windTone, 280 + sp * 900, 0.2);
    set(this.drops, this.rain ? 0.075 : 0, 0.5);
    if (me.star > 0 && active) this.jingle(dt); else this.beat = 0;
    if (this.rain && (this.croak -= dt) < 0) {
      this.croak = 2 + Math.random() * 6;
      const f = 130 + Math.random() * 120, n = 2 + Math.floor(Math.random() * 3);
      for (let i = 0; i < n; i++) setTimeout(() => this.tone(f, 0.11, 0.022, 'sawtooth', f * 0.72), i * 170);
    }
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
  // Toy sounds for the item cubes.
  cube() { [784, 988, 1175, 1568].forEach((f, i) => setTimeout(() => this.tone(f, 0.11, 0.07, 'square'), i * 45)); }
  wheel() { this.tone(1050 + Math.random() * 500, 0.035, 0.035, 'square'); }
/** Desert, snow, swamp, circuit. */
  toy(biome: number, kind: 'trap' | 'ball') {
    if (kind === 'trap') {
      if (biome === 0) { this.tone(900, 0.09, 0.12, 'square', 1500); setTimeout(() => this.tone(700, 0.2, 0.1, 'triangle', 300), 80); }
      else if (biome === 1) { this.burst(0.28, 1500, 'lowpass', 0.6); this.tone(620, 0.3, 0.06, 'sine', 300); }
      else if (biome === 2) for (const t of [0, 170]) setTimeout(() => { this.tone(170, 0.07, 0.17, 'sawtooth', 210); setTimeout(() => this.tone(300, 0.09, 0.15, 'sawtooth', 190), 65); }, t);
      else { this.tone(330, 0.12, 0.2, 'triangle', 180); this.burst(0.1, 1200, 'bandpass', 0.4); }
    } else if (biome === 0) this.burst(0.35, 3000, 'bandpass', 0.5);
    else if (biome === 1) this.burst(0.4, 800, 'lowpass', 0.8);
    else if (biome === 2) { this.tone(420, 0.09, 0.22, 'triangle', 260); setTimeout(() => this.tone(360, 0.08, 0.14, 'triangle', 230), 110); }
    else this.boing();
  }
  boing() { this.tone(180, 0.32, 0.22, 'triangle', 620); }
  whoosh() { this.burst(0.5, 1800, 'bandpass', 0.5); this.tone(300, 0.4, 0.08, 'square', 1200); }
  spinOut() { this.tone(1400, 0.75, 0.10, 'triangle', 220); }
  private note = 0; private beat = 0;
  private jingle(dt: number) {
    if ((this.beat -= dt) > 0) return;
    this.beat = 0.105;
    const n = [0, 7, 12, 16, 12, 7, 14, 19, 2, 9, 14, 17, 14, 9, 16, 21][this.note++ % 16];
    this.tone(523 * 2 ** (n / 12), 0.1, 0.055, 'square'); if (this.note % 4 === 1) this.tone(131 * 2 ** ((this.note % 16 > 8 ? 2 : 0) / 12), 0.16, 0.16, 'triangle');
  }
  chime() { this.tone(1320, 0.14, 0.07, 'sine', 1760); }
  lap() { this.tone(660, 0.16, 0.12, 'triangle'); setTimeout(() => this.tone(990, 0.3, 0.12, 'triangle'), 110); }
}
