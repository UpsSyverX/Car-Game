import { store } from '../core/store';
import { Color, Scene, Vector3, WebGLRenderer, type Material } from 'three';
import { GameAudio } from '../audio/audio';
import { Input, type Action, type StickMode } from '../core/input';
import { AutoQuality, PRESETS, type Preset, type QualityMode } from '../core/quality';
import { ContactShadows } from '../fx/contact';
import { portraits } from '../fx/portraits';
import { Toys } from '../fx/toys';
import { Effects } from '../fx/effects';
import { Flames } from '../fx/flames';
import { Snowfall } from '../fx/snowfall';
import { uWakes } from '../gfx/07-planar';
import { Pipeline, type Wipe } from '../gfx/pipeline';
import { initTechniques, lightWorld } from '../gfx/techniques';
import { TECHS, techState, U, type TechState } from '../gfx/tech';
import { openNet, type Net } from '../net/channel';
import { cleanCode, Group, newCode, openGroups, packCar } from '../net/group';
import { ItemSlot, TOYS } from '../ui/item';
import { Ads, LINKS } from '../portal/ads';
import { Hud } from '../ui/hud';
import { el } from '../ui/dom';
import { Lab } from '../ui/lab';
import { Screens, type Look, type Panel } from '../ui/screens';
import { touchControls } from '../ui/touch';
import { PLAYER, RIVALS } from '../vehicles/cars';
import { CarView } from '../vehicles/view';
import { mapById, type MapId } from '../world/maps';
import { World } from '../world/world';
import { Driver } from './ai';
import { Car, type NetState } from './car';
import { ChaseCamera } from './chase';
import { Collisions } from './collide';
import { Items, type Item } from './items';
import { Race } from './race';
import { gridSlot, PLAYER_AUTO, RIVAL_SKILLS, rivalPower, RULES, safeRules, type Racer, type Rules } from './setup';
import { FLAGS, freeFlags, PAINTS, pick } from './style';

/** `waiting`: on the grid of a group race while others still load. */
export type Mode = 'menu' | 'waiting' | 'countdown' | 'race' | 'finished' | 'demo';
const STEP = 1 / 120;
const DEMO_BEAT = 3, WIPE_TIME = 1.1;
/** How far from the road the open land goes on, metres. */
const ROAM = 135;
/** Seconds between messages to the group. */
const SEND = 1 / 15;
const title = (s: string) => s.charAt(0) + s.slice(1).toLowerCase();

export class Game {
  // One map and the cars on it. Replaced when another map or another field of cars is chosen.
  world!: World;
  racers: Racer[] = [];
  cars: Car[] = [];
  drivers: Driver[] = [];
  views: CarView[] = [];
  race!: Race;
  items!: Items;
  private toys!: Toys;
  private readonly slot = new ItemSlot(() => this.act('item'));
  collisions!: Collisions;
  effects!: Effects;
  flames!: Flames;
  private contact!: ContactShadows;
  chase!: ChaseCamera;
  readonly fxScene = new Scene();
  readonly snowfall = new Snowfall();
  readonly input = new Input();
  readonly audio = new GameAudio();
  readonly ads = new Ads();
  /** A race was driven to its end since the last break. */
  private raced = false;
  readonly pipeline: Pipeline;
  readonly tech: TechState = techState(true);
  readonly auto = new AutoQuality();
  /** Phones: also a preset picked by hand gives up resolution before it stutters. */
  private readonly trim = new AutoQuality(true);
  readonly hud = new Hud();
  readonly lab: Lab;
  readonly screens: Screens;
  /** Graphics Lab and demo mode, for a look under the bonnet: only with ?lab in the address. */
  private readonly showcase: boolean;

  /** Exposed for the test scripts. */
  readonly uTime = U.uTime;
  mode: Mode = 'menu';
  paused = false;
  rules: Rules;
  look: Look;
  group: Group | null = null;
  private net: Net | null = null;
  private raceId = '';
  private waited = 0;
  private sendWait = 0;
  private panel: Panel | null = null;
  private quality: QualityMode;
  private preset!: Preset;
  private acc = 0;
  private modeTime = 0;
  private count = 0;
  private demoTime = 0;
  private fps = 0; private fpsAcc = 0; private fpsN = 0;
  private driftBank = 0;
  private resetWait = 0;
  private readonly eye = new Vector3();
  private readonly ahead = new Vector3();
  private readonly touch;
  private readonly tags = el('div.tags');
  private readonly wipeLine = el('div.wipe', { hidden: true });
  private readonly demoName = el('div.demo-name', { hidden: true });
  private readonly app: HTMLElement;

  constructor(readonly renderer: WebGLRenderer, ui: HTMLElement) {
    this.app = ui.parentElement!;
    initTechniques(renderer);
    const sm = renderer.shadowMap as unknown as { render: (...a: unknown[]) => void }, shadows = sm.render;
    sm.render = (...a) => { for (const v of this.views) v.shadowPass(true); shadows.apply(sm, a); for (const v of this.views) v.shadowPass(false); };
    this.pipeline = new Pipeline(renderer);
    const parse = (k: string) => { try { return JSON.parse(store.get(k) ?? 'null') as unknown; } catch { return null; } };
    this.rules = safeRules(parse('rules') ?? RULES);
    const l = (parse('look') ?? {}) as Partial<Record<keyof Look, unknown>>;
    this.look = { name: typeof l.name === 'string' ? l.name.slice(0, 16) : '', paint: pick(l.paint, PAINTS), flag: pick(l.flag, FLAGS) };

    // Phones start over on Auto once, because older choices predate the lighter renderer.
    const slot = matchMedia('(pointer: coarse)').matches ? 'quality.phone2' : 'quality';
    const saved = store.get(slot) as QualityMode | null;
    this.quality = saved && (saved === 'auto' || (saved in PRESETS && (saved as string) !== 'mini')) ? saved : 'auto';
    const setQuality = (m: QualityMode) => { store.set(slot, m); this.setQuality(m); };
    this.lab = new Lab(this.tech, () => void this.speedTest(), setQuality);
    this.showcase = new URLSearchParams(location.search).has('lab');
    this.screens = new Screens({
      race: () => { this.goFullscreen(); void this.next(); }, resume: () => this.setPaused(false), restart: () => void this.next(), quit: () => this.quit(),
      lab: () => this.lab.toggle(), demo: () => this.startDemo(), mute: () => this.audio.toggleMute(), quality: setQuality,
      stick: (m) => { store.set('stick', m); setStick(m); },
      rules: (r) => this.setRules(r), look: (v) => this.setLook(v), view: (p) => this.view(p),
      createGroup: () => void this.enterGroup(newCode(), true), joinGroup: (c) => void this.enterGroup(cleanCode(c)), leaveGroup: () => this.leaveGroup(),
      startGroup: () => { this.goFullscreen(); this.group?.call(); }, backToGroup: () => this.backToGroup(),
    }, this.audio.muted, this.showcase);
    const setStick = (m: StickMode) => { this.input.touch.mode = m; this.app.classList.toggle('round', m === 'round'); this.screens.setStick(m); };
    setStick(store.get('stick') === 'slider' ? 'slider' : 'round');
    this.touch = touchControls(this.input, () => this.act('pause'), () => this.act('reset'));
    ui.append(this.tags, this.hud.root, this.touch, this.slot.root, this.wipeLine, this.demoName, ...this.screens.root, this.lab.root);

    this.input.onAction = (a) => this.act(a);
    const wake = () => this.audio.unlock();
    for (const e of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(e, wake);
    addEventListener('touchstart', () => { this.input.touch.active = true; this.app.classList.add('is-touch'); this.resize(); }, { once: true, passive: true });
    if (matchMedia('(pointer: coarse)').matches) { this.input.touch.active = true; this.app.classList.add('is-touch'); }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.playing && !this.group) this.setPaused(true);
      this.audio.suspend(document.hidden || this.ads.open);
    });
    addEventListener('resize', () => { if (!(document.activeElement instanceof HTMLInputElement)) this.seen = this.visible(); this.resize(); });
    for (const e of ['resize', 'scroll']) visualViewport?.addEventListener(e, () => { this.alert = performance.now() + 700; });
    // Two thumbs on the controls are not a zoom gesture.
    for (const e of ['gesturestart', 'gesturechange', 'dblclick']) document.addEventListener(e, (x) => x.preventDefault(), { passive: false });
    document.addEventListener('touchmove', (e) => { if (e.touches.length > 1 && e.cancelable) e.preventDefault(); }, { passive: false });
    this.auto.onChange = () => { if (this.quality === 'auto') this.applyPreset(); };
    this.trim.onChange = () => this.resize();
    this.fxScene.add(this.snowfall.mesh); this.snowfall.mesh.renderOrder = 32;

    this.loadMap(this.rules.map);
    this.crew(this.soloField());
    this.setQuality(this.quality);
    this.screens.setRules(this.rules);
    this.screens.setLook(this.look);
    this.toMenu();
    this.ads.onOpen = (open) => { this.audio.suspend(open || document.hidden); };
    this.ads.ready();
    // A shared link carries the group's code.
    const invited = /^#room-([a-z0-9]{3,12})$/.exec(location.hash)?.[1];
    if (invited) { this.screens.show('friends'); void this.enterGroup(invited); }
    addEventListener('hashchange', () => { const c = /^#room-([a-z0-9]{3,12})$/.exec(location.hash)?.[1]; if (c && c !== this.group?.code && this.mode === 'menu') { this.screens.show('friends'); void this.enterGroup(c); } });
  }

  get playing() { return (this.mode === 'race' || this.mode === 'countdown') && !this.paused; }
  private get record() { return Number(store.get(this.bestKey)) || null; }
  /** Laps with and without items are kept apart. */
  private get bestKey() { return `best.${this.rules.map}.${this.rules.top}${this.rules.items ? '.items' : ''}`; }

  // ---- building ----------------------------------------------------------
  loadMap(id: MapId) {
    if (this.world?.def.id === id) return;
    this.dropCars();
    this.world?.dispose();
    this.world = new World(mapById(id));
    lightWorld(this.renderer, this.world);
    this.pipeline.attach(this.world.shadows, this.world.planar);
    this.effects?.dispose();
    this.effects = new Effects(this.world.terrain, this.world.def.biome);
    this.world.scene.add(this.effects.skids.mesh);
    this.world.planar.skip.push(this.effects.skids.mesh);
    this.fxScene.add(this.effects.particles.mesh); this.effects.particles.mesh.renderOrder = 30;
    this.snowfall.kind = this.world.def.biome === 1 ? 'snow' : this.world.def.biome === 2 ? 'rain' : null;
    this.audio.rain = this.world.def.biome === 2;
    this.chase = new ChaseCamera(this.world.terrain, this.world.solid);
    if (this.preset) { const p = this.preset; this.preset = undefined!; this.usePreset(p); this.resize(); }
  }
  private dropCars() { for (const v of this.views) v.dispose(); this.flames?.dispose(); this.contact?.dispose(); this.toys?.dispose(); this.views = []; }

  /** Put a field of cars on the map. Index 0 is the person at this machine. */
  crew(racers: Racer[]) {
    this.dropCars();
    const { world, rules } = this;
    this.racers = racers;
    this.ids = racers.map((x) => x.id);
    this.cars = racers.map((r, i) => { const c = new Car(r.spec, i); c.top = rules.top / 3.6; c.hold = world.def.grip; return c; });
    this.drivers = racers.map((r, i) => new Driver(this.cars[i], r.kind === 'ai' ? RIVAL_SKILLS[r.skill ?? 0] : PLAYER_AUTO, world.track, world.rocks));
    this.views = racers.map((r, i) => new CarView(this.cars[i], world.metal, world.metalMany, r.paint, FLAGS[r.flag].color));
    for (const v of this.views) world.scene.add(v.group);
    this.flames = new Flames(this.cars);
    (this.flames.mesh.material as Material).depthTest = this.preset?.lite ?? false;
    this.fxScene.add(this.flames.mesh); this.flames.mesh.renderOrder = 31;
    this.contact = new ContactShadows(this.cars);
    this.contact.mesh.visible = this.preset?.lite ?? false;
    world.scene.add(this.contact.mesh); world.planar.skip.push(this.contact.mesh);
    this.collisions = new Collisions(world.obstacles);
    this.race = new Race(world.track, rules.laps);
    this.items = new Items(world.track, world.terrain, world.rocks);
    this.items.reset(this.cars.length);
    this.toys = new Toys(this.items, this.cars.length, world.def.biome, world.metalMany);
    this.slot.dress(world.def.biome, portraits(this.renderer, world.def.biome));
    world.scene.add(this.toys.group); world.planar.skip.push(this.toys.group);
    for (const d of this.drivers) d.lures = rules.items ? this.items.lures : [];
    const mine = (c: Car) => c.index === 0 && this.mode !== 'menu', heard = (c: Car) => c.pos.distanceTo(this.eye) < 45;
    this.items.onCube = (c, q) => { this.effects.glitter(q.x, q.y, q.z, c.vel.x * 0.5, c.vel.z * 0.5, 22, 7); if (mine(c)) this.audio.cube(); };
    this.items.onUse = (c, item) => this.usedItem(c, item);
    this.items.onHit = (c, h) => {
      this.effects.cloud(c, 0.9);
      if (h.kind === 'trap' && world.def.biome === 3) this.effects.burst(c, 0.3);
      if (heard(c)) { this.audio.toy(world.def.biome, h.kind); }
      if (mine(c) && c.spin > 0) { this.audio.spinOut(); this.chase.kick(0.5); this.hud.toast(TOYS[world.def.biome][h.kind][1]); }
    };
    this.items.onDrop = (d) => this.group?.drop(d);
    this.collisions.onRam = (a, b) => { this.effects.burst(b, 0.7); if (mine(b)) { this.audio.spinOut(); this.chase.kick(0.6); } else if (mine(a)) this.audio.boing(); };
    this.race.onLap = (e) => {
      if (e.car.index || this.mode === 'demo') return;
      this.audio.lap();
      this.hud.banner(e.lap === this.race.laps ? 'Final lap' : `Lap ${e.lap}`);
    };
    this.race.onFinish = (e) => { if (e.car.index === 0 && this.mode === 'race') this.finish(); };
    this.collisions.onNearMiss = (c, what) => {
      if (c.net) return;
      c.addNitro(0.1);
      if (c.index === 0 && this.mode === 'race') { this.hud.toast(what === 'car' ? 'Near miss' : 'Close shave'); this.audio.chime(); }
    };
    this.tags.replaceChildren(...racers.map((r) => { const t = el('div', { hidden: true }, r.name); t.style.borderColor = '#' + new Color(FLAGS[r.flag].color).getHexString(); return t; }));
  }
  private usedItem(c: Car, item: Item) {
    if (c.pos.distanceTo(this.eye) > 45) return;
    if (item === 'trap' || item === 'ball') this.audio.toy(this.world.def.biome, item); else if (item === 'turbo') this.audio.whoosh();
    if (item === 'star') this.effects.sparks(c, 26);
    if (!c.index && item === 'star') this.hud.toast('Star power');
  }
  private soloField(): Racer[] {
    const n = this.rules.rivals, flags = freeFlags([this.look.flag], n);
    return [{ id: 'me', kind: 'me', name: 'You', spec: PLAYER, paint: PAINTS[this.look.paint].color, flag: this.look.flag, slot: n },
      ...RIVALS.slice(0, n).map((spec, i): Racer => ({ id: 'ai' + i, kind: 'ai', name: title(spec.name), spec, flag: flags[i], slot: i, skill: i }))];
  }
  /** Same field seen from every machine; only the order differs, with oneself first. */
  private groupField(g: Group): Racer[] {
    const call = g.race!, people = new Map(g.players.map((p) => [p.id, p])), taken = [...people.values()].map((p) => p.flag), flags = freeFlags(taken, RIVALS.length);
    const list = call.grid.map((id, slot): Racer => {
      const k = /^ai(\d)$/.exec(id), p = people.get(id);
      if (k) { const i = Number(k[1]) % RIVALS.length; return { id, kind: 'ai', name: title(RIVALS[i].name), spec: RIVALS[i], flag: flags[i], slot, skill: i }; }
      return { id, kind: p?.me ? 'me' : 'net', name: p?.name ?? 'Driver', spec: PLAYER, paint: PAINTS[p?.paint ?? 0].color, flag: p?.flag ?? 0, slot };
    });
    return list.sort((a, b) => +(b.kind === 'me') - +(a.kind === 'me'));
  }
  /** Slow work with a word on screen first. */
  private async busy(f: () => void) {
    const need = this.world.def.id !== this.rules.map;
    if (need) { this.screens.loading.hidden = false; await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 30))); }
    try { f(); } finally { this.screens.loading.hidden = true; }
  }

  setRules(r: Rules) {
    if (this.group) { if (this.group.leads) this.group.setRules(r); return; }
    const field = r.rivals !== this.rules.rivals;
    this.rules = r;
    store.set('rules', JSON.stringify(r));
    this.screens.setRules(r);
    for (const d of this.drivers) d.lures = r.items ? this.items.lures : [];
    void this.busy(() => { if (this.world.def.id !== r.map || field) { this.loadMap(r.map); this.crew(this.soloField()); this.grid(); } });
  }
  setLook(l: Look) {
    this.look = l;
    store.set('look', JSON.stringify(l));
    this.group?.setLook({ ...l, name: l.name || 'Driver' });
    if (this.racers[0] && this.mode === 'menu') { Object.assign(this.racers[0], { paint: PAINTS[l.paint].color, flag: l.flag }); this.views[0].repaint(PAINTS[l.paint].color, FLAGS[l.flag].color); }
  }

  // ---- friends -----------------------------------------------------------
  private view(p: Panel | null) {
    this.panel = p;
    if (p !== 'friends') return;
    if (this.group) { this.drawGroup(); return; }
    this.screens.drawFriends({ busy: 'Connecting' });
    void openNet().then((n) => {
      if (n && n !== this.net) { this.net = n; n.lobby.onChange(() => { if (this.panel === 'friends' && !this.group && !this.joining) this.screens.drawFriends({ open: openGroups(n) }); }); }
      if (this.panel === 'friends' && !this.group && !this.joining) this.screens.drawFriends(n ? { open: openGroups(n) } : { problem: NO_NET });
    });
  }
  private joining = false;
  /** Joined with a code, but nobody was there. */
  private alone = false;
  private async enterGroup(code: string, fresh = false) {
    if (!code || this.joining || this.group) return;
    this.joining = true;
    this.panel = 'friends';
    this.screens.drawFriends({ busy: fresh ? 'Opening the group' : 'Looking for your friends. This can take a few seconds.' });
    try {
      const net = this.net ?? (await openNet());
      if (!net) { this.screens.drawFriends({ problem: NO_NET }); return; }
      const g = await Group.join(net, code, { ...this.rules }, { ...this.look, name: this.look.name || 'Driver' }, fresh);
      this.group = g;
this.alone = !fresh && g.players.length < 2;
      g.onChange = () => this.onGroup();
      location.hash = 'room-' + code;
      this.screens.setShared(true);
      this.onGroup();
    } catch { this.screens.drawFriends({ problem: 'Could not join that group. Try again in a moment.' }); } finally { this.joining = false; }
  }
  private drawGroup() {
    const g = this.group!, base = document.querySelector<HTMLMetaElement>('meta[name="share-url"]')?.content;
    this.screens.setRules(g.rules);
    this.screens.drawGroup(g, LINKS ? `${base || location.href.split('#')[0]}#room-${g.code}` : '', this.alone);
  }
  private onGroup() {
    const g = this.group;
    if (!g) return;
    if (g.players.length > 1) this.alone = false;
    if (g.myLook.flag !== this.look.flag && this.mode === 'menu') { const l = { ...this.look, flag: g.myLook.flag }; this.screens.setLook(l); this.setLook(l); }
    if (g.lost) { const racing = this.mode !== 'menu'; this.leaveGroup(); if (!racing) this.screens.drawFriends({ problem: 'The connection to the group was lost.' }); return; }
    const call = g.race;
    if (call && call.id !== this.raceId && call.grid.includes(g.me?.id ?? '')) { this.raceId = call.id; void this.toGrid(call.id); }
    if (this.panel === 'friends' && this.mode === 'menu') this.drawGroup();
  }
  private async toGrid(id: string) {
    const g = this.group!;
    this.rules = { ...g.race!.rules };
    this.screens.show(null); this.lab.root.hidden = true;
    await this.busy(() => { this.loadMap(this.rules.map); this.crew(this.groupField(g)); this.grid(); });
    if (this.group !== g || g.race?.id !== id) return;
    this.setMode('waiting'); this.waited = 0;
    g.loaded(id);
  }
  leaveGroup() {
    this.group?.leave(); this.group = null; this.raceId = '';
    if (location.hash) location.hash = '';
    this.screens.setShared(false);
    this.rules = safeRules(JSON.parse(store.get('rules') ?? 'null') ?? RULES);
    this.screens.setRules(this.rules);
    if (this.mode !== 'menu') this.toMenu();
    else { this.view(this.panel); void this.busy(() => { this.loadMap(this.rules.map); this.crew(this.soloField()); this.grid(); }); }
  }
  backToGroup() {
    this.group?.leaveRace();
    if (this.group?.leads) this.group.endRace();
    this.toMenu(); this.screens.show('friends');
  }
  /** Pass news between the group and the cars here. */
  private exchange(dt: number) {
    const g = this.group;
    if (!g || !this.raceId || this.mode === 'menu') return;
    if (this.mode === 'waiting') {
      this.waited += dt;
      const away = g.players.filter((p) => g.race?.grid.includes(p.id) && p.loaded !== this.raceId);
      if (g.leads && (g.ready || this.waited > 25)) g.go();
      if (g.race?.id === this.raceId && g.race.go) { this.count = 4; this.setMode('countdown'); }
      else this.hud.wait(away.length ? `Waiting for ${away.map((p) => p.name).join(', ')}` : 'Waiting');
    }
    // Their distance is as old as the message; bring it up to now, or two cars side by side both feel ahead.
    const reach = (n: NetState) => n.dist + Math.hypot(n.vx, n.vz) * Math.min(0.4, Math.max(0, performance.now() / 1000 - n.at + 0.05));
    const aiHere = g.leads, players = new Map(g.players.map((p) => [p.id, p]));
    this.racers.forEach((r, i) => {
      const c = this.cars[i];
      if (r.kind === 'me') return;
      if (r.kind === 'net') {
        const p = players.get(r.id), gone = !p || (p.inRace !== this.raceId && this.mode !== 'waiting' && this.mode !== 'countdown');
        this.views[i].group.visible = !gone;
        if (gone) { c.net = { ...PARKED, at: performance.now() / 1000 }; this.race.report(c, -1e5, null, null); return; }
        c.net = p.car ?? c.net ?? this.hold(c);
        if (this.mode !== 'countdown' && this.mode !== 'waiting') this.race.report(c, reach(c.net), p.finish?.race === this.raceId ? p.finish.time : null, p.finish?.best ?? null);
      } else if (aiHere) { if (c.net) { c.net = null; this.drivers[i].reset(); } }
      else { const k = Number(r.id.slice(2)); c.net = g.ai.cars[k] ?? c.net ?? this.hold(c); if (this.mode === 'race' || this.mode === 'finished') this.race.report(c, reach(c.net), g.ai.finish[k] ?? null, null); }
    });
    if (this.mode === 'race' || this.mode === 'finished') for (const p of g.players) if (!p.me) for (const d of p.drops) this.items.add(p.id, d);
    if (this.mode === 'waiting' || (this.sendWait -= dt) > 0) return;
    this.sendWait = SEND;
    const pack = (i: number) => { const c = this.cars[i], k = c.controls; return packCar({ x: c.pos.x, y: c.pos.y, z: c.pos.z, yaw: c.yaw, pitch: c.pitch, roll: c.roll, vx: c.vel.x, vy: c.vel.y, vz: c.vel.z, steer: c.steer, boost: c.boosting, drift: c.drifting, brake: c.braking, star: c.star > 0, spin: c.spin > 0.3, gas: k.throttle > 0.1, nitro: c.nitro, dist: this.race.entries[i].dist }); };
    const bots = this.racers.map((r, i) => ({ r, i })).filter(({ r }) => r.kind === 'ai').sort((a, b) => (a.r.id < b.r.id ? -1 : 1));
    g.send(pack(0), aiHere && bots.length ? bots.map(({ i }) => pack(i)) : null, aiHere ? bots.map(({ i }) => this.race.entries[i].finish) : null);
  }
  /** Stand-in state for a car nobody has reported yet. */
  private hold(c: Car) { return { x: c.pos.x, y: c.pos.y, z: c.pos.z, yaw: c.yaw, pitch: 0, roll: 0, vx: 0, vy: 0, vz: 0, steer: 0, boost: false, drift: false, brake: false, gas: false, nitro: 0, dist: this.race.entries[c.index]?.dist ?? 0, at: performance.now() / 1000 }; }

  // ---- state -------------------------------------------------------------
  private grid() {
    const { world } = this, { track, terrain } = world;
    this.cars.forEach((c, i) => {
      const g = gridSlot(this.racers[i].slot);
      c.net = null;
      c.place(track, terrain, g.s, Math.sign(g.lat) * Math.min(Math.abs(g.lat), track.def.road - 2.6));
      c.nitro = i ? 0.3 : 0.35; c.power = 1; c.events.land = 0;
      Object.assign(c.controls, { throttle: 0, brake: 0, steer: 0, drift: false, nitro: false });
      this.drivers[i].reset(c.track.lat - track.line[c.track.i]);
      this.views[i].group.visible = true;
    });
    this.race.start(this.cars);
    this.collisions.reset();
    this.items.reset(this.cars.length);
    this.effects.clear();
    this.hud.clear();
    this.chase.snap(this.cars[0]);
    this.driftBank = this.acc = 0;
    // Let the springs settle before anyone looks.
    for (let k = 0; k < 90; k++) for (const c of this.cars) c.step(STEP, track, terrain, world.solid);
    for (const c of this.cars) c.events.land = 0;
  }

  private setMode(m: Mode) {
    this.mode = m; this.modeTime = 0; this.paused = false;
    this.input.driving = m === 'race' || m === 'countdown';
    this.ads.playing(m === 'race');
    this.hud.root.hidden = m === 'menu' || m === 'demo' || m === 'finished';
    this.touch.hidden = !this.input.touch.active || !(m === 'race' || m === 'countdown');
    this.slot.root.hidden = !this.rules.items || !(m === 'race' || m === 'countdown');
    this.demoName.hidden = this.wipeLine.hidden = m !== 'demo';
    this.tags.hidden = !this.group || m === 'menu';
    if (m !== 'waiting') this.hud.wait('');
  }

  toMenu() {
    // After a group race the start page shows one's own car alone again.
    if (this.racers.some((r) => r.kind === 'net')) this.crew(this.soloField());
    this.grid(); this.setMode('menu'); this.screens.show('menu');
  }
  private quit() { if (this.group) this.backToGroup(); else this.toMenu(); }
  /** A new solo race. Between two races there may be an ad, never before the first one. */
  private async next() {
    if (this.raced) { this.raced = false; const l = this.screens.loading; l.hidden = false; try { await this.ads.break(); } finally { l.hidden = true; } }
    await this.busy(() => this.startRace());
  }
  startRace() {
    if (this.group) return;
    this.loadMap(this.rules.map);
    this.crew(this.soloField());
    this.grid(); this.count = 4; this.setMode('countdown'); this.screens.show(null); this.lab.root.hidden = true;
  }
  startDemo() { this.grid(); this.demoTime = 0; this.setMode('demo'); this.screens.show(null); this.lab.root.hidden = true; }

  private finish() {
    this.raced = !this.group;
    const e = this.race.entries[0], best = Math.min(...e.laps);
    this.hud.banner('Finish');
    this.audio.lap();
    this.setMode('finished');
    this.hud.root.hidden = false;
    this.oldRecord = this.record;
    if (this.oldRecord === null || best < this.oldRecord) store.set(this.bestKey, String(best));
    this.group?.finished(e.finish!, best);
    this.drivers[0].reset(this.cars[0].track.lat - this.world.track.line[this.cars[0].track.i]);
  }
  private oldRecord: number | null = null;

  /** In a group nobody can stop the race: the menu opens, the car rolls on. */
  setPaused(p: boolean) {
    if (this.mode !== 'race' && this.mode !== 'countdown') return;
    this.paused = p;
    this.input.driving = !p;
    this.ads.playing(!p && this.mode === 'race');
    this.touch.hidden = p || !this.input.touch.active;
    this.slot.root.hidden = p || !this.rules.items;
    this.screens.show(p ? 'pause' : null);
  }
  private get frozen() { return this.paused && !this.group; }

  act(a: Action) {
    const typing = document.activeElement instanceof HTMLInputElement;
    if (typing && a !== 'pause') return;
    if (a === 'pause') {
      if (this.mode === 'demo') this.toMenu();
      else if (this.mode === 'menu') { if (this.screens.current !== 'menu') this.screens.show('menu'); }
      else if (this.paused && this.screens.current === 'settings') this.screens.back();
      else this.setPaused(!this.paused);
    } else if (a === 'reset') { if (this.mode === 'race' && !this.paused && this.resetWait <= 0) this.resetCar(this.cars[0]); }
    else if (a === 'item') { if (this.mode === 'race' && !this.paused) this.items.use(this.cars[0], this.racers[0].id, this.race.time); }
    else if (a === 'lab') { if (this.showcase && this.mode !== 'demo') this.lab.toggle(); }
    else if (a === 'demo') { if (this.mode === 'demo') this.toMenu(); else if (this.showcase && !this.group) this.startDemo(); }
    else if (a === 'mute') this.screens.setMuted(this.audio.toggleMute());
  }

  private resetCar(c: Car) {
    const { track, terrain } = this.world, L = track.length;
    // After a cut across the land, back to where the course was left.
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
  setQuality(m: QualityMode) { this.quality = m; this.trim.reset(); this.auto.reset(); this.applyPreset(); this.screens.setQuality(m); }
  private usePreset(p: Preset) {
    if (p === this.preset) return;
    this.preset = p;
    this.pipeline.configure(p);
    this.world.configure(p);
    this.world.shadows.configure(p);
    this.effects.particles.density = p.particles;
    this.effects.particles.limit = p.lite ? Math.round(2000 * p.particles) : 3000;
    this.snowfall.amount = p.lite ? p.particles : 1;
    this.contact.mesh.visible = p.lite;
    // Without a depth texture the effects are hidden by the ordinary depth test.
    for (const m of [this.effects.particles.mesh, this.flames.mesh, this.snowfall.mesh]) (m.material as Material).depthTest = p.lite;
  }
  private applyPreset() {
    const p = PRESETS[this.quality === 'auto' ? this.auto.preset : this.quality];
    this.usePreset(p);
    this.lab.setQuality(this.quality, p.off);
    this.resize();
  }
  /** The part of the page that is really on screen. Safari moves and zooms it on its own, often without telling. */
  private visible() {
    const v = visualViewport;
    return v ? { x: v.offsetLeft, y: v.offsetTop, w: Math.round(v.width), h: Math.round(v.height) } : { x: 0, y: 0, w: innerWidth, h: innerHeight };
  }
  private seen = this.visible();
  private moved = 0; private look0 = 0; private alert = 0;
  /** Every frame: follow the visible area once it has come to rest. */
  private fitScreen(dt: number) {
    if (document.activeElement instanceof HTMLInputElement) return; // the keyboard covers part of it for a moment
    // Asking the browser forces a layout. Ten times a second after it reported a change, otherwise once a second.
    if ((this.look0 += dt) < (performance.now() < this.alert ? 0.1 : 1)) return;
    dt = this.look0; this.look0 = 0;
    const n = this.visible(), o = this.seen;
    if (Math.abs(n.w - o.w) < 1 && Math.abs(n.h - o.h) < 1 && Math.abs(n.x - o.x) < 1 && Math.abs(n.y - o.y) < 1) { this.moved = 0; return; }
    this.alert = performance.now() + 700;
    if ((this.moved += Math.min(dt, 0.1)) < 0.12) return;
    this.moved = 0; this.seen = n;
    this.resize();
  }
  resize() {
    const v = this.seen;
    // A phone held upright gets the game lying on its side, so it always has the full length of the screen.
    const turned = this.input.touch.active && v.h > v.w && v.w < 600;
    const w = turned ? v.h : v.w, h = turned ? v.w : v.h, dpr = Math.min(devicePixelRatio || 1, this.preset.dpr), css = this.app.style;
    this.app.classList.toggle('turned', turned);
    css.width = w + 'px'; css.height = h + 'px';
    css.left = v.x + (turned ? v.w : 0) + 'px'; css.top = v.y + 'px';
    this.input.touch.turned = turned;
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    const k = dpr * this.preset.scale * (this.quality === 'auto' ? this.auto.scale : this.input.touch.active ? this.trim.scale : 1);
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
    const { track, terrain, solid } = this.world, { cars, race } = this, t = race.time;
    const moving = this.mode === 'race' || this.mode === 'finished' || this.mode === 'demo', now = performance.now() / 1000;
    this.resetWait -= dt;
    // Computer cars stay near the best placed person.
    const lead = this.group ? Math.max(...this.racers.map((r, i) => (r.kind === 'ai' ? -Infinity : race.entries[i].dist))) : race.entries[0].dist;
    cars.forEach((c, i) => {
      if (c.net) { c.follow(dt, now, track, terrain); return; }
      if (moving) {
        if (i === 0 && this.mode === 'race') { if (this.paused) Object.assign(c.controls, { throttle: 0, brake: 0, steer: 0, drift: false, nitro: false }); else this.input.read(c.controls); }
        else {
          this.drivers[i].step(dt, cars, t);
          if (this.drivers[i].wantsReset) this.resetCar(c);
        }
      } else if (this.mode === 'countdown' && i === 0) {
        this.input.read(c.controls);
        this.revving = c.controls.throttle;
        c.controls.throttle = c.controls.brake = 0; c.controls.nitro = c.controls.drift = false;
      }
      if (this.racers[i].kind === 'ai') c.power = rivalPower(RIVAL_SKILLS[this.racers[i].skill ?? 0].pace, race.entries[i].dist - lead);
      c.step(dt, track, terrain, solid);
    });
    this.collisions.step(cars, dt);
    if (this.rules.items && (this.mode === 'race' || this.mode === 'finished')) this.items.step(dt, cars, this.ids, t, (c) => race.position(c), (i) => this.racers[i].kind === 'ai');
    if (moving) for (const c of cars) if (!c.net && Math.abs(c.track.lat) > ROAM) { this.resetCar(c); if (!c.index) this.hud.toast('Back on the road'); }
    if (moving) race.step(dt);
    this.wedge(dt);
    this.handleEvents(dt);
  }
  private revving = 0;
  /** Pushing the pedals for three seconds without getting anywhere: say how to get out. */
  private wedge(dt: number) {
    const p = this.cars[0], c = p.controls;
    if (this.mode !== 'race' || !(c.throttle || c.brake) || p.pos.distanceTo(this.wedged) > 4) { this.wedged.copy(p.pos); this.wedgeTime = 0; return; }
    if ((this.wedgeTime += dt) > 3) { this.wedgeTime = 0; this.hud.toast('Stuck? Press R'); }
  }
  private readonly wedged = new Vector3(); private wedgeTime = 0;
  private ids: string[] = [];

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
    if (this.ads.open) return;
    const began = performance.now();
    this.advance(dt);
    // This page's own code; the rest of a slow frame is the graphics chip.
    this.last = performance.now() - began;
  }
  private advance(dt: number) {
    this.input.poll();
    this.fitScreen(dt);
    this.sampleFps(dt);
    const step = Math.min(dt, 0.1);
    this.exchange(dt);
    if (!this.frozen) {
      this.modeTime += step;
      if (this.mode === 'countdown') this.countdown();
      if (this.mode === 'finished') this.showResults();
      this.acc += step;
      while (this.acc >= STEP) { this.acc -= STEP; U.uTime.value += STEP; this.step(STEP); }
    }
    this.present(this.frozen ? 0 : step);
  }

  private countdown() {
    const n = 3 - Math.floor(Math.max(0, this.modeTime - 0.5));
    if (this.modeTime < 0.5 || n === this.count) return;
    this.count = n;
    if (n > 0) { this.hud.tick(String(n)); this.audio.beep(false); }
    else { const open = this.paused; this.hud.tick('GO'); this.audio.beep(true); this.setMode('race'); if (open) this.setPaused(true); }
  }

  private hudWait = 0;
  private resultsAt = 0;
  private showResults() {
    if (this.modeTime < 2.2) return;
    const s = this.screens;
    if (s.current !== 'results') { this.hud.root.hidden = true; s.show('results'); this.resultsAt = 0; }
    if (this.modeTime > this.resultsAt) { this.resultsAt = this.modeTime + 0.5; s.fillResults(this.race, this.racers, this.oldRecord); }
  }

  /** Update everything visible and draw. */
  present(dt: number) {
    const { cars, chase, race } = this, time = U.uTime.value;
    this.views.forEach((v, i) => { v.update(dt); if (!this.frozen) v.group.position.addScaledVector(cars[i].vel, this.acc); });
    if (this.mode === 'menu') chase.orbit(cars[0].pos, time, this.panel === 'settings');
    else if (dt || this.mode === 'countdown') chase.chase(cars[0], this.views[0].group.position, time, dt);
    const cam = chase.camera;
    cam.updateMatrixWorld();
    this.eye.copy(cam.position);
    this.effects.update(cars, this.eye, dt);
    this.effects.particles.flush();
    if (dt) this.flames.update(dt);
    if (this.contact.mesh.visible) this.contact.update();
    this.toys.update(cars, time, dt, this.rules.items && this.mode !== 'demo');
    if (!this.slot.root.hidden) { const s = this.items.slots[0]; if (this.slot.update(s.item, s.roll > 0, dt)) this.audio.wheel(); }
    uWakes.value.forEach((w, i) => { const c = cars[i]; if (c) w.set(c.pos.x, c.pos.z, c.wet * Math.min(1, c.speed / 18), 0); else w.set(0, 0, 0, 0); });
    for (const v of this.views) v.group.updateMatrixWorld(true);
    this.world.updateLods(cam);
    for (const v of this.views) v.detail(cam.position, this.preset.lod);
    cam.getWorldDirection(this.ahead).setY(0).normalize();
    this.world.shadows.follow(cars[0].pos, this.ahead);
    if (dt) this.world.tumbleweeds?.update(cars[0].pos, this.ahead, dt, time);
    // Text layout is dear on phones and nobody reads hundredths at 60 Hz.
    if ((this.testing || this.mode === 'race' || this.mode === 'countdown' || this.mode === 'waiting' || this.mode === 'finished') && ((this.hudWait -= dt) <= 0 || !dt)) {
      this.hudWait = this.input.touch.active ? 0.09 : 0.03;
      this.hud.update(cars[0], race.entries[0], race.position(cars[0]), race.entries.filter((e) => e.dist > -1e4).length, race.laps, race.time);
    }
    if (this.group && !this.tags.hidden) this.nameTags();
    const p = cars[0].controls, gas = p.throttle;
    if (this.mode === 'countdown') p.throttle = this.revving;
    this.audio.update(cars, this.eye, !this.frozen && this.mode !== 'menu');
    p.throttle = gas;

    const demo = this.mode === 'demo' && !this.testing ? this.demo(dt) : null;
    this.pipeline.render({ renderer: this.renderer, scene: this.world.scene, fx: this.fxScene, camera: cam }, demo?.state ?? this.tech, demo?.wipe ?? null);
    this.effects.skids.afterRender();
  }

  /** Names over other people's cars. */
  private nameTags() {
    const cam = this.chase.camera, w = parseFloat(this.app.style.width), h = parseFloat(this.app.style.height);
    this.racers.forEach((r, i) => {
      const t = this.tags.children[i] as HTMLElement, v = TAG.copy(this.views[i].group.position), d = v.distanceTo(cam.position);
      v.y += 3.3; v.project(cam);
      t.hidden = r.kind !== 'net' || !this.views[i].group.visible || v.z > 1 || d > 140 || Math.abs(v.x) > 1.1;
      if (!t.hidden) t.style.transform = `translate(${((v.x * 0.5 + 0.5) * w).toFixed(1)}px, ${((0.5 - v.y * 0.5) * h).toFixed(1)}px) translate(-50%, -100%)`;
    });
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

  /**
   * Runs the current view with one thing switched off at a time. Whatever makes the game faster when it is
   * missing is what holds this device back. Drives by itself; takes about 25 seconds.
   */
  private testing = false;
  private async speedTest() {
    if (this.testing || this.group) return;
    this.testing = true;
    this.lab.root.hidden = true;
    this.screens.show(null);
    this.startDemo(); this.setMode('demo'); this.demoName.hidden = true;
    const p = this.pipeline, W = this.world, own = { w: p.w, h: p.h }, draw = p.render, tech = { ...this.tech }, groups = [W.scenery.group, W.props.group, ...(W.herd ? [W.herd.group] : [])];
    const cars = this.views.slice(1).map((v) => v.group), size = (k: number) => p.resize(own.w * k, own.h * k), shadow = W.sun;
    const rows: [string, () => void, () => void][] = [
      ['Everything', () => {}, () => {}],
      ['Half the resolution', () => size(0.5), () => size(1)],
      ['No shadow map', () => { shadow.castShadow = false; }, () => { shadow.castShadow = true; }],
      ['No plants and stones', () => groups.forEach((g) => { g.visible = false; }), () => groups.forEach((g) => { g.visible = true; })],
      ['No other cars', () => { cars.forEach((g) => { g.visible = false; }); }, () => { cars.forEach((g) => { g.visible = true; }); }],
      ['No bloom', () => { this.tech.bloom = false; }, () => { this.tech.bloom = tech.bloom; }],
      ['No dust and flames', () => { this.fxScene.visible = false; }, () => { this.fxScene.visible = true; }],
      ['No text on screen', () => { this.hud.root.hidden = true; this.app.classList.add('bare'); }, () => { this.app.classList.remove('bare'); }],
      ['Nothing drawn', () => { p.render = () => {}; }, () => { p.render = draw; }],
      ['Everything again', () => {}, () => {}],
    ];
    const raf = () => new Promise<number>(requestAnimationFrame), out: string[][] = [];
    this.hud.root.hidden = false;
    for (const [name, off, on] of rows) {
      off();
      this.hud.wait(`Speed test: ${name}`);
      for (const end = performance.now() + 700; performance.now() < end; ) await raf();
      let n = 0, own2 = 0; const t0 = performance.now(); let t = t0;
      while (t - t0 < 1700) { await raf(); own2 += this.last; n++; t = performance.now(); }
      on();
      out.push([name, `${(n / ((t - t0) / 1000)).toFixed(0)} fps`, `${(own2 / n).toFixed(1)} ms code`]);
    }
    const v = W.scene; let verts = 0;
    v.traverseVisible((o) => { const g = (o as { geometry?: { attributes: { position?: { count: number } } }; count?: number }).geometry; if (g?.attributes.position) verts += g.attributes.position.count * ((o as { count?: number }).count ?? 1); });
    out.push(['', `${own.w}\u00d7${own.h}, ${this.quality}`, `${(verts / 1000).toFixed(0)}k points loaded`]);
    this.testing = false; this.hud.wait('');
    this.toMenu();
    this.lab.showTest(out);
  }
  private last = 0;

  private sampleFps(dt: number) {
    this.fpsAcc += dt; this.fpsN++;
    if (this.fpsAcc > 0.5) {
      this.fps = this.fpsN / this.fpsAcc; this.fpsAcc = this.fpsN = 0;
      const p = this.quality === 'auto' ? this.auto.preset : this.quality;
this.lab.setInfo(`${p[0].toUpperCase() + p.slice(1)}, ${this.pipeline.w}\u00d7${this.pipeline.h}, ${Math.round(this.fps)} fps`);
    }
    if (document.hidden || this.testing || !((this.mode === 'race' && !this.paused) || this.mode === 'demo')) return;
    if (this.quality === 'auto') this.auto.sample(dt);
    else if (this.input.touch.active) this.trim.sample(dt);
  }
}
const TAG = new Vector3();
/** Where cars of people who left are kept. */
const PARKED = { x: 0, y: -400, z: 0, yaw: 0, pitch: 0, roll: 0, vx: 0, vy: 0, vz: 0, steer: 0, boost: false, drift: false, brake: false, gas: false, nitro: 0, dist: -1e5 };
const NO_NET = 'Other players cannot be reached from here. Inside Claude you must be signed in and invited to this page. Otherwise open the game in a normal browser.';
