import { store } from '../core/store';
import { Scene, Vector3, WebGLRenderer, type Material } from 'three';
import { GameAudio } from '../audio/audio';
import { Input, type Action, type StickMode } from '../core/input';
import { AutoQuality, PRESETS, type Preset, type QualityMode } from '../core/quality';
import { Effects } from '../fx/effects';
import { Flames } from '../fx/flames';
import { uWakes } from '../gfx/07-planar';
import { Pipeline, type Wipe } from '../gfx/pipeline';
import { initTechniques } from '../gfx/techniques';
import { TECHS, techState, U, type TechState } from '../gfx/tech';
import { Hud } from '../ui/hud';
import { el } from '../ui/dom';
import { Lab } from '../ui/lab';
import { Screens } from '../ui/screens';
import { touchControls } from '../ui/touch';
import { PLAYER, RIVALS } from '../vehicles/cars';
import { CarView } from '../vehicles/view';
import { World } from '../world/world';
import { Driver } from './ai';
import { Car } from './car';
import { ChaseCamera } from './chase';
import { Collisions } from './collide';
import { Race } from './race';
import { gridSlot, PLAYER_AUTO, RIVAL_SKILLS, rivalPower } from './setup';

export type Mode = 'menu' | 'countdown' | 'race' | 'finished' | 'demo';
const STEP = 1 / 120;
const DEMO_BEAT = 3, WIPE_TIME = 1.1;

/** How far from the road the desert goes on, metres. */
const ROAM = 135;

export class Game {
  readonly world = new World();
  readonly cars = [PLAYER, ...RIVALS].map((s, i) => new Car(s, i));
  readonly drivers = this.cars.map((c, i) => new Driver(c, i ? RIVAL_SKILLS[i - 1] : PLAYER_AUTO, this.world.track, this.world.rocks));
  readonly views = this.cars.map((c) => new CarView(c, this.world.metal));
  readonly race = new Race(this.world.track);
  readonly collisions = new Collisions([...this.world.rocks, ...this.world.props.posts]);
  readonly effects = new Effects(this.world.terrain);
  readonly flames = new Flames(this.cars);
  readonly fxScene = new Scene();
  readonly chase = new ChaseCamera(this.world.terrain, this.world.solid);
  readonly input = new Input();
  readonly audio = new GameAudio();
  readonly pipeline: Pipeline;
  readonly tech: TechState = techState(true);
  readonly auto = new AutoQuality();
  readonly hud = new Hud();
  readonly lab: Lab;
  readonly screens: Screens;

  /** Exposed for the test scripts. */
  readonly uTime = U.uTime;
  mode: Mode = 'menu';
  paused = false;
  private quality: QualityMode;
  private preset!: Preset;
  private acc = 0;
  private modeTime = 0;
  private count = 0;
  private demoTime = 0;
  private fps = 0; private fpsAcc = 0; private fpsN = 0;
  private driftBank = 0;
  private resetWait = 0;
  private record: number | null = Number(store.get('best')) || null;
  private readonly eye = new Vector3();
  private readonly look = new Vector3();
  private readonly touch;
  private readonly wipeLine = el('div.wipe', { hidden: true });
  private readonly demoName = el('div.demo-name', { hidden: true });

  private readonly app: HTMLElement;

  constructor(readonly renderer: WebGLRenderer, ui: HTMLElement) {
    this.app = ui.parentElement!;
    initTechniques(renderer, this.world);
    this.pipeline = new Pipeline(renderer, this.world.shadows, this.world.planar);
    for (const v of this.views) this.world.scene.add(v.group);
    this.world.scene.add(this.effects.skids.mesh);
    this.world.planar.skip.push(this.effects.skids.mesh);
    this.fxScene.add(this.effects.particles.mesh, this.flames.mesh);

    // Phones start over on Auto once, because older choices predate the lighter renderer.
    const slot = matchMedia('(pointer: coarse)').matches ? 'quality.phone' : 'quality';
    const saved = store.get(slot) as QualityMode | null;
    this.quality = saved && (saved === 'auto' || (saved in PRESETS && (saved as string) !== 'mini')) ? saved : 'auto';
    const setQuality = (m: QualityMode) => { store.set(slot, m); this.setQuality(m); };
    this.lab = new Lab(this.tech, () => {}, setQuality);
    this.screens = new Screens({
      start: () => { this.goFullscreen(); this.startRace(); }, resume: () => this.setPaused(false), restart: () => this.startRace(), quit: () => this.toMenu(),
      lab: () => this.lab.toggle(), demo: () => this.startDemo(), mute: () => this.audio.toggleMute(), quality: setQuality,
      stick: (m) => { store.set('stick', m); setStick(m); },
    }, this.audio.muted);
    const setStick = (m: StickMode) => { this.input.touch.mode = m; this.app.classList.toggle('round', m === 'round'); this.screens.setStick(m); };
    setStick(store.get('stick') === 'slider' ? 'slider' : 'round');
    this.touch = touchControls(this.input, () => this.act('pause'), () => this.act('reset'));
    ui.append(this.hud.root, this.touch, this.wipeLine, this.demoName, ...this.screens.root, this.lab.root);

    this.input.onAction = (a) => this.act(a);
    const wake = () => this.audio.unlock();
    for (const e of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(e, wake);
    addEventListener('touchstart', () => { this.input.touch.active = true; this.app.classList.add('is-touch'); this.resize(); }, { once: true, passive: true });
    if (matchMedia('(pointer: coarse)').matches) { this.input.touch.active = true; this.app.classList.add('is-touch'); }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.playing) this.setPaused(true);
      this.audio.suspend(document.hidden);
    });
    addEventListener('resize', () => this.resize());

    this.race.onLap = (e) => {
      if (e.car.index || this.mode === 'demo') return;
      this.audio.lap();
      this.hud.banner(e.lap === this.race.laps ? 'Final lap' : `Lap ${e.lap}`);
    };
    this.race.onFinish = (e) => { if (e.car.index === 0 && this.mode === 'race') this.finish(); };
    this.collisions.onNearMiss = (c, what) => {
      c.addNitro(0.1);
      if (c.index === 0 && this.mode === 'race') { this.hud.toast(what === 'car' ? 'Near miss' : 'Rock shave'); this.audio.chime(); }
    };
    this.auto.onChange = () => { if (this.quality === 'auto') this.applyPreset(); };
    this.setQuality(this.quality);
    this.toMenu();
  }

  get playing() { return (this.mode === 'race' || this.mode === 'countdown') && !this.paused; }

  // ---- state -------------------------------------------------------------
  private grid() {
    const { track, terrain } = this.world;
    this.cars.forEach((c, i) => {
      const g = gridSlot(i);
      c.place(track, terrain, g.s, g.lat);
      c.nitro = i ? 0.3 : 0.35; c.power = 1; c.events.land = 0;
      Object.assign(c.controls, { throttle: 0, brake: 0, steer: 0, drift: false, nitro: false });
      this.drivers[i].reset(g.lat - track.line[c.track.i]);
    });
    this.race.start(this.cars);
    this.collisions.reset();
    this.effects.clear();
    this.hud.clear();
    this.chase.snap(this.cars[0]);
    this.driftBank = this.acc = 0;
    // Let the springs settle before anyone looks.
    for (let k = 0; k < 90; k++) for (const c of this.cars) c.step(STEP, track, terrain, this.world.solid);
    for (const c of this.cars) c.events.land = 0;
  }

  private setMode(m: Mode) {
    this.mode = m; this.modeTime = 0; this.paused = false;
    this.input.driving = m === 'race' || m === 'countdown';
    this.hud.root.hidden = m === 'menu' || m === 'demo' || m === 'finished';
    this.touch.hidden = !this.input.touch.active || !(m === 'race' || m === 'countdown');
    this.demoName.hidden = this.wipeLine.hidden = m !== 'demo';
  }

  toMenu() { this.grid(); this.setMode('menu'); this.screens.show('menu'); }
  startRace() { this.grid(); this.count = 4; this.setMode('countdown'); this.screens.show(null); }
  startDemo() { this.grid(); this.demoTime = 0; this.setMode('demo'); this.screens.show(null); this.lab.root.hidden = true; }

  private finish() {
    const e = this.race.entries[0], best = Math.min(...e.laps);
    this.hud.banner('Finish');
    this.audio.lap();
    this.setMode('finished');
    this.hud.root.hidden = false;
    if (this.record === null || best < this.record) { this.record = best; store.set('best', String(best)); }
    this.drivers[0].reset(this.cars[0].track.lat - this.world.track.line[this.cars[0].track.i]);
  }

  setPaused(p: boolean) {
    if (this.mode !== 'race' && this.mode !== 'countdown') return;
    this.paused = p;
    this.input.driving = !p;
    this.touch.hidden = p || !this.input.touch.active;
    this.screens.show(p ? 'pause' : null);
  }

  act(a: Action) {
    if (a === 'pause') {
      if (this.mode === 'demo') this.toMenu();
      else this.setPaused(!this.paused);
    } else if (a === 'reset') { if (this.mode === 'race' && !this.paused && this.resetWait <= 0) this.resetCar(this.cars[0]); }
    else if (a === 'lab') { if (this.mode !== 'demo') this.lab.toggle(); }
    else if (a === 'demo') { if (this.mode === 'demo') this.toMenu(); else this.startDemo(); }
    else if (a === 'mute') this.screens.setMuted(this.audio.toggleMute());
  }

  private resetCar(c: Car) {
    const { track, terrain } = this.world, L = track.length;
    // After a cut across the desert, back to where the course was left.
    const e = this.race.entries[c.index];
    let s = e.off ? e.lastS : c.track.s, lat = track.line[track.index(s)];
    // Step back until nobody is parked on the spot.
    for (let k = 0; k < 8 && this.cars.some((o) => o !== c && Math.abs(((o.track.s - s + L * 1.5) % L) - L / 2) < 6 && Math.abs(o.track.lat - lat) < 3); k++) s -= 5;
    c.place(track, terrain, s, lat);
    this.race.relocate(c);
    this.drivers[c.index].reset();
    this.resetWait = 1;
    if (c.index === 0) this.chase.snap(c);
  }

  // ---- quality -----------------------------------------------------------
  setQuality(m: QualityMode) { this.quality = m; this.applyPreset(); this.screens.setQuality(m); }
  private applyPreset() {
    const name = this.quality === 'auto' ? this.auto.preset : this.quality, p = PRESETS[name];
    if (p !== this.preset) {
      this.preset = p;
      this.pipeline.configure(p);
      this.world.configure(p);
      this.world.shadows.configure(p);
      this.effects.particles.density = p.particles;
      this.effects.particles.limit = p.lite ? 700 : 3000;
      // Without a depth texture the effects are hidden by the ordinary depth test.
      for (const m of [this.effects.particles.mesh, this.flames.mesh]) (m.material as Material).depthTest = p.lite;
    }
    this.lab.setQuality(this.quality, p.off);
    this.resize();
  }
  resize() {
    // A phone held upright gets the game lying on its side, so it always has the full length of the screen.
    const turned = this.input.touch.active && innerHeight > innerWidth && innerWidth < 600;
    const w = turned ? innerHeight : innerWidth, h = turned ? innerWidth : innerHeight, dpr = Math.min(devicePixelRatio || 1, this.preset.dpr);
    this.app.classList.toggle('turned', turned);
    this.app.style.width = w + 'px'; this.app.style.height = h + 'px';
    this.input.touch.turned = turned;
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    const k = dpr * this.preset.scale * (this.quality === 'auto' ? this.auto.scale : 1);
    this.pipeline.resize(w * k, h * k);
    this.chase.camera.aspect = w / h;
    this.chase.camera.updateProjectionMatrix();
  }

  /** Phones only, and only where the browser allows it (not on iPhones). */
  private goFullscreen() {
    if (!this.input.touch.active || document.fullscreenElement) return;
    const lock = () => (screen.orientation as unknown as { lock?: (o: string) => Promise<void> }).lock?.('landscape').catch(() => {});
    try { void document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).then(lock, () => {}); } catch { /* not allowed here */ }
  }

  // ---- simulation --------------------------------------------------------
  /** Advance the game by one fixed step. */
  step(dt: number) {
    const { track, terrain } = this.world, { cars, race } = this, t = race.time;
    const moving = this.mode !== 'menu' && this.mode !== 'countdown';
    this.resetWait -= dt;
    cars.forEach((c, i) => {
      if (moving) {
        if (i === 0 && this.mode === 'race') this.input.read(c.controls);
        else {
          this.drivers[i].step(dt, cars, t);
          if (this.drivers[i].wantsReset) this.resetCar(c);
        }
      } else if (this.mode === 'countdown' && i === 0) {
        this.input.read(c.controls);
        this.revving = c.controls.throttle;
        c.controls.throttle = c.controls.brake = 0; c.controls.nitro = c.controls.drift = false;
      }
      if (i) c.power = rivalPower(RIVAL_SKILLS[i - 1].pace, race.entries[i].dist - race.entries[0].dist);
      c.step(dt, track, terrain, this.world.solid);
    });
    this.collisions.step(cars, dt);
    if (moving) for (const c of cars) if (Math.abs(c.track.lat) > ROAM) { this.resetCar(c); if (!c.index) this.hud.toast('Back on the road'); }
    if (moving) race.step(dt);
    this.handleEvents(dt);
  }
  private revving = 0;

  private handleEvents(dt: number) {
    for (const c of this.cars) {
      const e = c.events, me = c.index === 0;
      if (e.bump > 0.08) { this.effects.burst(c, e.bump); if (me) { this.audio.hit(e.bump); this.chase.kick(e.bump); } }
      if (e.land > 0) { this.effects.cloud(c, e.land); if (me) { this.audio.land(e.land); this.chase.kick(e.land * 0.6); } }
      if (e.splash > 0) { this.effects.splash(c, e.splash); if (me) this.audio.splash(e.splash); }
      e.bump = e.land = e.splash = e.scrape = 0;
    }
    const p = this.cars[0];
    if (this.mode === 'race' && p.drifting && Math.abs(p.slip) > 0.2) this.driftBank += dt;
    else { if (this.driftBank > 1.1) this.hud.toast(this.driftBank > 2.2 ? 'Great drift' : 'Drift'); this.driftBank = 0; }
  }

  /** One rendered frame. `dt` is real time in seconds. */
  frame(dt: number) {
    this.input.poll();
    this.sampleFps(dt);
    const step = Math.min(dt, 0.1);
    if (!this.paused) {
      this.modeTime += step;
      if (this.mode === 'countdown') this.countdown();
      if (this.mode === 'finished') this.showResults();
      this.acc += step;
      while (this.acc >= STEP) { this.acc -= STEP; U.uTime.value += STEP; this.step(STEP); }
    }
    this.present(this.paused ? 0 : step);
  }

  private countdown() {
    const n = 3 - Math.floor(Math.max(0, this.modeTime - 0.5));
    if (this.modeTime < 0.5 || n === this.count) return;
    this.count = n;
    if (n > 0) { this.hud.tick(String(n)); this.audio.beep(false); }
    else { this.hud.tick('GO'); this.audio.beep(true); this.setMode('race'); }
  }

  private hudWait = 0;
  private resultsAt = 0;
  private showResults() {
    if (this.modeTime < 2.2) return;
    const s = this.screens;
    if (s.results.hidden) { this.hud.root.hidden = true; s.show('results'); this.resultsAt = 0; }
    if (this.modeTime > this.resultsAt) { this.resultsAt = this.modeTime + 0.5; s.fillResults(this.race, this.record); }
  }

  /** Update everything visible and draw. */
  present(dt: number) {
    const { cars, chase, race } = this, time = U.uTime.value;
    this.views.forEach((v, i) => { v.update(dt); if (!this.paused) v.group.position.addScaledVector(cars[i].vel, this.acc); });
    if (this.mode === 'menu') chase.orbit(cars[0].pos, time);
    else if (dt || this.mode === 'countdown') chase.chase(cars[0], this.views[0].group.position, time, dt);
    const cam = chase.camera;
    cam.updateMatrixWorld();
    this.eye.copy(cam.position);
    this.effects.update(cars, this.eye, dt);
    this.effects.particles.flush();
    if (dt) this.flames.update(dt);
    cars.forEach((c, i) => uWakes.value[i].set(c.pos.x, c.pos.z, c.wet * Math.min(1, c.speed / 18), 0));
    for (const v of this.views) v.group.updateMatrixWorld(true);
    this.world.updateLods(cam);
    for (const v of this.views) v.detail(cam.position, this.preset.lod);
    cam.getWorldDirection(this.look).setY(0).normalize();
    this.world.shadows.follow(cars[0].pos, this.look);
    // Text layout is dear on phones and nobody reads hundredths at 60 Hz.
    if ((this.mode === 'race' || this.mode === 'countdown' || this.mode === 'finished') && ((this.hudWait -= dt) <= 0 || !dt)) {
      this.hudWait = this.input.touch.active ? 0.09 : 0.03;
      this.hud.update(cars[0], race.entries[0], race.position(cars[0]), cars.length, race.laps, race.time);
    }
    const p = cars[0].controls, gas = p.throttle;
    if (this.mode === 'countdown') p.throttle = this.revving;
    this.audio.update(cars, this.eye, !this.paused && this.mode !== 'menu');
    p.throttle = gas;

    const demo = this.mode === 'demo' ? this.demo(dt) : null;
    this.pipeline.render({ renderer: this.renderer, scene: this.world.scene, fx: this.fxScene, camera: cam }, demo?.state ?? this.tech, demo?.wipe ?? null);
    this.effects.skids.afterRender();
  }

  /** Demo mode: one technique every three seconds, revealed by a vertical wipe. */
  private demo(dt: number): { state: TechState; wipe: Wipe | null } {
    const t = (this.demoTime += dt), beat = Math.floor(t / DEMO_BEAT), into = t - beat * DEMO_BEAT, n = TECHS.length;
    // Beat 0 is everything off; beat k switches on technique k. After the last one the full picture stays.
    const upTo = (k: number) => { const s = techState(false); TECHS.forEach((x, i) => { s[x.id] = i < k; }); return s; };
    const k = Math.min(beat, n), label = beat === 0 ? ['', 'All techniques off'] : beat <= n ? [`${k} / ${n}`, TECHS[k - 1].name] : ['', 'All techniques on'];
    const text = label.join('|');
    if (this.demoName.dataset.t !== text) {
      this.demoName.dataset.t = text;
      this.demoName.replaceChildren(el('small', {}, label[0]), label[1]);
    }
    const wiping = beat > 0 && beat <= n && into < WIPE_TIME;
    this.wipeLine.hidden = !wiping;
    if (!wiping) return { state: upTo(k), wipe: null };
    const x = into / WIPE_TIME, at = x * x * (3 - 2 * x);
    this.wipeLine.style.left = `${at * 100}%`;
    return { state: upTo(k), wipe: { from: upTo(k - 1), to: upTo(k), at } };
  }

  private sampleFps(dt: number) {
    this.fpsAcc += dt; this.fpsN++;
    if (this.fpsAcc > 0.5) {
      this.fps = this.fpsN / this.fpsAcc; this.fpsAcc = this.fpsN = 0;
      const p = this.quality === 'auto' ? this.auto.preset : this.quality;
      this.lab.setInfo(`${p[0].toUpperCase() + p.slice(1)}, ${this.pipeline.w}\u00d7${this.pipeline.h}, ${Math.round(this.fps)} fps`);
    }
    if (this.quality === 'auto' && !document.hidden && ((this.mode === 'race' && !this.paused) || this.mode === 'demo')) this.auto.sample(dt);
  }
}
