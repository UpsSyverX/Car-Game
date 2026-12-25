import { clamp, damp, mod, noise1, wrapAngle } from '../core/math';
import type { Rock, Track } from '../world/track';
import { Vector3 } from 'three';
import type { Car } from './car';
import type { Lure } from './items';

export interface Skill { pace: number; grip: number; bold: number; seed: number }

export class Driver {
  /** Offset from the racing line, eased towards `goal`. */
  private lane = 0;
  private goal = 0;
  private stuck = 0;
  private reverse = 0;
  /** Backed out once already without getting away since. */
  private tried = false;
  private think = 0;
  private nitroHold = 0;
  private readonly p = new Vector3();
  wantsReset = false;
  /** Cubes and traps on the road; empty without items. */
  lures: readonly Lure[] = [];
  private mark = 0; private markTime = 0;

  constructor(readonly car: Car, readonly skill: Skill, private readonly track: Track, private readonly rocks: Rock[]) {}

  reset(lane = 0) { this.lane = this.goal = lane; this.stuck = this.reverse = this.nitroHold = this.markTime = 0; this.mark = -1e6; this.wantsReset = this.tried = false; }

  step(dt: number, cars: readonly Car[], time: number) {
    const { car, track, skill } = this, c = car.controls, i = car.track.i, n = track.n;
    if ((this.think -= dt) <= 0) { this.think = 0.12; this.plan(cars, time); }
    this.lane += (this.goal - this.lane) * damp(1.9, dt);

    // Steer at a point on the chosen line, further ahead when faster.
    const ahead = 7 + car.speed * 0.36, s = car.track.s + ahead, j = track.index(s);
    const room = (side: number) => track.wall(j, side) - 2.6;
    const lat = clamp(track.line[j] + this.lane, -room(-1), room(1));
    track.at(s, lat, this.p);
    const want = Math.atan2(this.p.x - car.pos.x, this.p.z - car.pos.z);
    const err = wrapAngle(want - car.yaw);
    c.steer = clamp(-err * 2.9 + car.yawRate * 0.12, -1, 1);

    // Match the speed profile a little ahead of the car.
    let limit = Infinity;
    for (let k = 1; k <= 3; k++) limit = Math.min(limit, track.speed[(i + Math.round(k * (2 + car.speed * 0.08))) % n]);
    limit *= skill.grip;
    const over = car.speed - limit;
    c.throttle = over < -0.5 ? 1 : over < 1 ? 0.4 : 0;
    c.brake = over > 2.5 ? clamp(over / 7, 0.2, 1) : 0;

    // Bold drivers slide through the tight stuff.
    const bend = Math.abs(track.curv[(i + 10) % n]);
    c.drift = bend > 0.0125 && car.speed > 24 && Math.abs(err) > 0.2 && skill.bold > 0.45;

    this.nitroHold -= dt;
    const straight = track.speed[(i + 60) % n] > 62 && track.speed[(i + 110) % n] > 48 && Math.abs(err) < 0.12;
    if (this.nitroHold <= 0 && car.nitro > 0.9 - skill.bold * 0.5 && straight) this.nitroHold = 1.2 + skill.bold * 1.6;
    c.nitro = this.nitroHold > 0 && limit > 50 && over < 0;

    // No progress for a while, whatever the wheels are doing: ask to be put back.
    if ((this.markTime += dt) > 7) {
      const L = track.length, moved = Math.abs(mod(car.track.s - this.mark + L / 2, L) - L / 2);
      if (moved < 25) this.wantsReset = true;
      this.mark = car.track.s; this.markTime = 0;
    }

    // Unstick: back out first, ask for a reset if that fails.
    if (this.reverse > 0) {
      this.reverse -= dt;
      c.throttle = 0; c.brake = 1; c.steer = -c.steer; c.nitro = c.drift = false;
    } else if (car.speed < 2.5) {
      this.stuck += dt;
      if (this.stuck > 1.6 && this.stuck < 1.7) { if (this.tried) this.wantsReset = true; else { this.tried = true; this.reverse = 1.1; } this.stuck = 1.8; }
      if (this.stuck > 4.5) { this.wantsReset = true; this.stuck = 0; }
    } else if (car.speed > 6) { this.stuck = 0; if (car.speed > 14) this.tried = false; }
  }

  /** Choose a lane: hold the line, dodge rocks, pass slower cars on the side with room. */
  private plan(cars: readonly Car[], time: number) {
    const { car, track } = this, L = track.length, me = car.track;
    const reach = 10 + car.speed * 0.95;
    let best = 0, bestCost = Infinity;
    const wander = noise1(time * 0.18 + this.skill.seed * 13) * 1.5;
    const near = this.rocks.filter((r) => mod(r.s - me.s, L) <= reach + 8);
    const seen = this.lures.filter((r) => mod(r.s - me.s, L) <= reach + 8);
    for (let k = -8; k <= 8; k++) {
      const lane = k * 1.15;
      let cost = Math.abs(lane - wander) * 0.5 + Math.abs(lane - this.goal) * 0.35;
      const j = track.index(me.s + reach * 0.6), lat = track.line[j] + lane;
      const edge = Math.min(track.wR[j] - lat, track.wL[j] + lat);
      if (edge < 4) cost += (4 - edge) * 5;
      for (const o of cars) {
        if (o === car) continue;
        const d = mod(o.track.s - me.s + L / 2, L) - L / 2;
        const closing = car.speed - o.speed;
        if (d > 0 && d < reach && closing > -2) {
          const gap = Math.abs(lat + (track.line[o.track.i] - track.line[j]) - o.track.lat);
          if (gap < 3) cost += (3 - gap) * (6 + Math.max(0, closing)) * (1.25 - d / reach);
        } else if (Math.abs(d) < 5) {
          // Someone alongside: leave them space.
          const gap = lat - o.track.lat, mine = me.lat - o.track.lat;
          if (Math.abs(gap) < 2.8 || Math.sign(gap) !== Math.sign(mine)) cost += 14;
        }
      }
      for (const r of near) {
        const q = track.index(r.s), gap = Math.abs(track.line[q] + lane - r.lat) - r.r;
        if (gap < 2.2) cost += (2.2 - gap) * 22;
      }
      for (const r of seen) {
        const q = track.index(r.s), gap = Math.abs(track.line[q] + lane - r.lat) - r.r;
        if (gap < 1.6) cost += (1.6 - gap) * r.cost;
      }
      if (cost < bestCost) { bestCost = cost; best = lane; }
    }
    this.goal = best;
  }
}
