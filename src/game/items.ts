import { clamp, mod } from '../core/math';
import type { Terrain } from '../world/terrain';
import type { Track } from '../world/track';
import type { Car } from './car';

/** Rocket: a push. Duck: dropped behind, spins out who hits it. Ball: rolls ahead along the road. Star: untouchable. */
export const ITEMS = ['turbo', 'duck', 'ball', 'star'] as const;
export type Item = (typeof ITEMS)[number];

export const STAR_TIME = 6, TURBO_TIME = 1.25;
const ROLL = 1.3, RESPAWN = 5, DUCK_LIFE = 45, BALL_LIFE = 3.6, MAX_DUCKS = 10;

/**
 * What a cube gives, for the car in front, in the middle and at the back. The leader mostly gets something to defend
 * with, and only the rear half ever sees a star.
 */
const ODDS: Record<Item, [number, number, number]> = { turbo: [24, 34, 44], duck: [68, 34, 10], ball: [8, 29, 28], star: [0, 3, 18] };
export function draw(rank: number, field: number, r = Math.random()): Item {
  if (field < 2) return r < 0.8 ? 'turbo' : 'star';
  const x = clamp((rank - 1) / (field - 1), 0, 1) * 2, a = Math.min(1, Math.floor(x)), t = x - a;
  const w = ITEMS.map((k) => ODDS[k][a] * (1 - t) + ODDS[k][a + 1] * t);
  let left = r * w.reduce((p, q) => p + q);
  for (let i = 0; i < w.length; i++) if ((left -= w[i]) < 0) return ITEMS[i];
  return 'turbo';
}

export interface Cube { s: number; lat: number; x: number; y: number; z: number; /** Seconds until it is back; 0 while it is there. */ gone: number }
export interface Hazard { key: string; who: string; kind: 'duck' | 'ball'; s: number; lat: number; v: number; born: number; x: number; y: number; z: number; r: number; at: number }
/** One thing left on the road, as it travels between players. */
export interface Drop { n: number; who: string; kind: 'duck' | 'ball'; s: number; lat: number; v: number; t: number }
export interface Slot { item: Item | null; /** The wheel still turns for this long. */ roll: number; wait: number }
/** Something computer drivers steer around (cost above 0) or towards (below 0). */
export interface Lure { s: number; lat: number; r: number; cost: number }

export class Items {
  readonly cubes: Cube[] = [];
  readonly hazards: Hazard[] = [];
  readonly lures: Lure[] = [];
  slots: Slot[] = [];
  onCube: (car: Car, c: Cube) => void = () => {};
  onUse: (car: Car, item: Item) => void = () => {};
  onHit: (car: Car, h: Hazard) => void = () => {};
  onDrop: (d: Drop) => void = () => {};
  private count = 0;
  private readonly known = new Set<string>();

  constructor(private readonly track: Track, private readonly terrain: Terrain, rocks: readonly { x: number; z: number; r: number }[]) {
    const L = track.length, rows = clamp(Math.round(L / 800), 3, 5), side = [-0.62, -0.21, 0.21, 0.62].map((k) => k * track.def.road);
    for (let k = 0; k < rows; k++) {
      // A straight, dry and clear spot near the even share of the lap.
      let best = 0, least = Infinity;
      for (let d = -110; d <= 110; d += 5) {
        const s = mod(((k + 0.45) / rows) * L + d, L), i = track.index(s);
        let cost = Math.abs(d) * 0.01 + Math.abs(track.curv[i]) * 400;
        for (const lat of side) { const p = track.at(s, lat); if (terrain.ground(p.x, p.z) < 0.1) cost += 20; for (const r of rocks) if (Math.hypot(r.x - p.x, r.z - p.z) < r.r + 2.5) cost += 10; }
        if (cost < least) { least = cost; best = s; }
      }
      for (const lat of side) { const p = track.at(best, lat); this.cubes.push({ s: best, lat, x: p.x, y: terrain.height(p.x, p.z) + 1.25, z: p.z, gone: 0 }); }
    }
  }

  reset(cars: number) {
    this.slots = Array.from({ length: cars }, () => ({ item: null, roll: 0, wait: 0 }));
    this.hazards.length = 0; this.known.clear(); this.count = 0;
    for (const c of this.cubes) c.gone = 0;
    this.lure();
  }

  private lure() {
    this.lures.length = 0;
    for (const h of this.hazards) if (h.kind === 'duck') this.lures.push({ s: h.s, lat: h.lat, r: h.r, cost: 9 });
    for (const c of this.cubes) if (!c.gone) this.lures.push({ s: c.s, lat: c.lat, r: 0.8, cost: -3 });
  }

  step(dt: number, cars: readonly Car[], ids: readonly string[], time: number, place: (c: Car) => number, auto: (i: number) => boolean) {
    let changed = false;
    for (const c of this.cubes) if (c.gone > 0 && (c.gone -= dt) <= 0) { c.gone = 0; changed = true; }
    for (let i = this.hazards.length - 1; i >= 0; i--) {
      const h = this.hazards[i];
      if (time - h.born > (h.kind === 'duck' ? DUCK_LIFE : BALL_LIFE)) { this.hazards.splice(i, 1); changed = true; continue; }
      if (h.kind === 'ball') this.put(h, time);
    }
    cars.forEach((c, i) => {
      if (c.pos.y < -100) return;
      const slot = this.slots[i], len = c.spec.half[0] - c.spec.half[1], wide = c.spec.half[1];
      const touch = (x: number, y: number, z: number, r: number) => {
        const dx = x - c.pos.x, dz = z - c.pos.z;
        if (dx * dx + dz * dz > 30 || Math.abs(y - c.pos.y) > 2.6) return false;
        // Nearest point on the car's long axis.
        const k = clamp(dx * c.fx + dz * c.fz, -len, len);
        return Math.hypot(dx - c.fx * k, dz - c.fz * k) < r + wide;
      };
      for (const q of this.cubes) if (!q.gone && touch(q.x, q.y, q.z, 0.85)) {
        q.gone = RESPAWN; changed = true;
        // Cars driven elsewhere only make the cube vanish here; their own machine hands out what is in it.
        if (!c.net && !slot.item) { slot.item = draw(place(c), cars.filter((o) => o.pos.y > -100).length); slot.roll = ROLL; slot.wait = 1.2 + Math.random() * 4; }
        this.onCube(c, q);
      }
      for (let k = this.hazards.length - 1; k >= 0; k--) {
        const h = this.hazards[k];
        // Whoever dropped it gets a moment to get away.
        if ((h.who === ids[i] && time - h.born < 1.2) || !touch(h.x, h.y, h.z, h.r)) continue;
        this.hazards.splice(k, 1); changed = true;
        if (!c.net) c.hit();
        this.onHit(c, h);
      }
      if (slot.roll > 0) slot.roll -= dt;
      else if (slot.item && auto(i) && !c.net && c.spin <= 0 && (slot.wait -= dt) < 0) this.autoUse(i, cars, ids, time);
    });
    if (changed) this.lure();
  }

  /** Computer drivers wait for a sensible moment, but not for ever. */
  private autoUse(i: number, cars: readonly Car[], ids: readonly string[], time: number) {
    const c = cars[i], s = this.slots[i], L = this.track.length, late = s.wait < -8;
    const gap = (o: Car) => mod(o.track.s - c.track.s + L / 2, L) - L / 2;
    const good = s.item === 'star' ? true
      : s.item === 'turbo' ? this.track.speed[(c.track.i + 40) % this.track.n] > 52 && c.speed > 12
      : s.item === 'duck' ? cars.some((o) => o !== c && gap(o) < -5 && gap(o) > -45)
      : cars.some((o) => o !== c && gap(o) > 8 && gap(o) < 70 && Math.abs(o.track.lat - c.track.lat) < 2.2);
    if (good || late) this.use(c, ids[i], time);
  }

  /** Spend what the car holds. False if there is nothing to spend yet. */
  use(c: Car, id: string, time: number): boolean {
    const slot = this.slots[c.index], item = slot?.item;
    if (!item || slot.roll > 0 || c.spin > 0) return false;
    slot.item = null;
    if (item === 'star') c.star = STAR_TIME;
    else if (item === 'turbo') c.turbo = TURBO_TIME;
    else {
      const ball = item === 'ball', d: Drop = { n: ++this.count, who: id, kind: item, s: mod(c.track.s + (ball ? 5 : -5), this.track.length), lat: c.track.lat, v: ball ? Math.max(c.speed + 17, 42) : 0, t: time };
      this.add('me', d); this.onDrop(d);
    }
    this.onUse(c, item);
    return true;
  }

  /** Put something on the road, once per sender and number. */
  add(from: string, d: Drop) {
    const key = from + ':' + d.n;
    if (this.known.has(key)) return;
    this.known.add(key);
    const h: Hazard = { key, who: d.who, kind: d.kind, s: d.s, lat: d.lat, v: d.v, born: d.t, x: 0, y: 0, z: 0, r: d.kind === 'duck' ? 0.75 : 0.8, at: d.s };
    this.put(h, d.t);
    this.hazards.push(h);
    const ducks = this.hazards.filter((x) => x.kind === 'duck');
    if (ducks.length > MAX_DUCKS) this.hazards.splice(this.hazards.indexOf(ducks[0]), 1);
    this.lure();
  }
  heading(h: Hazard) { return this.track.heading(h.at); }
  private put(h: Hazard, time: number) {
    h.at = mod(h.s + h.v * Math.max(0, time - h.born), this.track.length);
    // The ball drifts to the middle of the road, so bends do not send it into the rocks.
    const lat = h.kind === 'ball' ? h.lat * Math.exp(-Math.max(0, time - h.born) * 0.35) : h.lat, p = this.track.at(h.at, lat);
    h.x = p.x; h.z = p.z;
    h.y = Math.max(0, this.terrain.height(h.x, h.z)) + (h.kind === 'ball' ? h.r : 0);
  }
}
