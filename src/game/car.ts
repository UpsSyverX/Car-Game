import { Euler, Quaternion, Vector3 } from 'three';
import { clamp, damp, wrapAngle } from '../core/math';
import type { CarSpec } from '../vehicles/cars';
import type { Solid } from '../world/solid';
import type { Terrain } from '../world/terrain';
import type { Track, TrackPos } from '../world/track';

export interface Controls { throttle: number; brake: number; steer: number; drift: boolean; nitro: boolean }
export const noControls = (): Controls => ({ throttle: 0, brake: 0, steer: 0, drift: false, nitro: false });

export const GRAVITY = 21;
const TRAVEL = 0.13; // static spring sag
const SPRING = GRAVITY / TRAVEL;
const DAMPER = 2 * 0.34 * Math.sqrt(SPRING);
/** Normal top speed, m/s (187 km/h), and what nitro makes of it. */
export const TOP_SPEED = 52;
const NITRO = 1.31;
/** Fastest climb a car leaves the ground with, m/s: about 3 m high. Steep banks would throw it far higher. */
const HOP = 11;
/** Length of a spin after driving into something, seconds. */
const SPIN = 1.05;

export interface CarEvents { bump: number; land: number; splash: number; scrape: number }

/** Latest word from the machine that drives a car. */
export interface NetState { x: number; y: number; z: number; yaw: number; pitch: number; roll: number; vx: number; vy: number; vz: number; steer: number; boost: boolean; drift: boolean; brake: boolean; gas: boolean; nitro: number; dist: number; at: number; star?: boolean; spin?: boolean }

export class Car {
  /** Chassis origin: ground level under the middle of the car when at rest. */
  readonly pos = new Vector3();
  readonly vel = new Vector3();
  yaw = 0; pitch = 0; roll = 0;
  yawRate = 0; pitchRate = 0; rollRate = 0;
  steer = 0;
  nitro = 0.35;
  boosting = false;
  drifting = false;
  /** Angle between where the car points and where it goes. */
  slip = 0;
  speed = 0;
  forward = 0;
  grounded = 4;
  wet = 0;
  braking = false;
  /** Tuning factors, used by the AI for skill and catch-up. */
  power = 1;
  /** Top speed on the flat, m/s, from the race settings. */
  top = TOP_SPEED;
  /** Sideways hold of the ground on this map. */
  hold = 1;
  /** 0..1, how much of the car stands on ice. */
  ice = 0;
  /** Driven by another player's machine: this one only follows. */
  net: NetState | null = null;
  /** Seconds left of what an item did: untouchable and faster, pushed, spinning, safe from the next hit. */
  star = 0; turbo = 0; spin = 0; safe = 0;
  readonly track: TrackPos = { i: -1, s: 0, lat: 0 };
  readonly controls = noControls();
  readonly wheelY: number[];
  readonly wheelSpin: number[];
  readonly events: CarEvents = { bump: 0, land: 0, splash: 0, scrape: 0 };
  readonly quat = new Quaternion();
  private readonly lastComp: number[];
  private airTime = 0;
  readonly index: number;

  constructor(readonly spec: CarSpec, index: number) {
    this.index = index;
    this.wheelY = spec.wheels.map(() => 0);
    this.wheelSpin = spec.wheels.map(() => 0);
    this.lastComp = spec.wheels.map(() => TRAVEL);
  }

  place(track: Track, terrain: Terrain, s: number, lat: number) {
    track.at(s, lat, this.pos);
    this.pos.y = terrain.height(this.pos.x, this.pos.z) + 0.15;
    this.vel.set(0, 0, 0);
    this.yaw = track.heading(s);
    this.pitch = this.roll = this.yawRate = this.pitchRate = this.rollRate = this.steer = this.slip = 0;
    this.boosting = this.drifting = false;
    this.star = this.turbo = this.spin = 0; this.safe = 1;
    this.lastComp.fill(TRAVEL);
    track.project(this.pos.x, this.pos.z, track.index(s), this.track);
    this.updateQuat();
  }

  get fx() { return Math.sin(this.yaw); }
  get fz() { return Math.cos(this.yaw); }

  /** Two turns that slow down. Only for the eye: the car keeps its direction underneath. */
  private get twirl() { if (this.spin <= 0) return 0; const k = this.spin / SPIN; return (1 - k * k) * Math.PI * 4; }
  private updateQuat() { this.quat.setFromEuler(E.set(this.pitch, this.yaw + this.twirl, this.roll, 'YXZ')); }
  private tick(dt: number) { this.star = Math.max(0, this.star - dt); this.turbo = Math.max(0, this.turbo - dt); this.spin = Math.max(0, this.spin - dt); this.safe = Math.max(0, this.safe - dt); }
  /** Spin out, unless something protects the car. */
  hit(): boolean {
    if (this.star > 0 || this.safe > 0 || this.spin > 0) return false;
    this.spin = SPIN; this.safe = SPIN + 2; this.turbo = 0;
    this.vel.y += 3;
    return true;
  }

  step(dt: number, track: Track, terrain: Terrain, solid: Solid) {
    const c = this.controls, fx = this.fx, fz = this.fz;
    this.tick(dt);
    if (this.spin > 0) { c.throttle = c.brake = c.steer = 0; c.drift = c.nitro = false; }
    const star = this.star > 0;
    // Local frame: forward (fx, fz), left (fz, -fx). Positive steer input means right.
    let vf = this.vel.x * fx + this.vel.z * fz;
    let vl = this.vel.x * fz - this.vel.z * fx;
    const speed = Math.hypot(vf, vl);
    const onGround = this.grounded >= 2;
    this.steer += (clamp(c.steer, -1, 1) - this.steer) * damp(c.steer === 0 ? 10 : 7.5, dt);

    // Nitro.
    const burn = c.nitro && this.nitro > 0 && (this.boosting || this.nitro > 0.04);
    this.boosting = burn || this.turbo > 0;
    if (burn && this.turbo <= 0) this.nitro = Math.max(0, this.nitro - dt / 2.9);

    const pace = this.top / TOP_SPEED, vmax = this.top * (this.boosting ? NITRO : star ? 1.17 : 1) * this.power, slick = star ? 1 : 1 - this.ice;
    let accel = 0;
    this.braking = false;
    if (onGround) {
      const gas = this.boosting ? 1 : c.throttle;
      if (gas > 0) {
        const push = (this.boosting ? 27 : star ? 23 : 17) * this.power * Math.max(1, pace) * (0.42 + 0.58 * slick);
        accel += gas * push * Math.max(vf > vmax ? -0.35 : 0, 1 - Math.pow(Math.max(vf, 0) / vmax, 1.7));
        if (vf < 0) accel += 14;
      }
      if (c.brake > 0) {
        if (vf > 1) { accel -= 27 * c.brake * (0.22 + 0.78 * slick); this.braking = true; }
        else if (vf > -11) accel -= 12 * c.brake;
      }
      if (gas === 0 && c.brake === 0) accel -= clamp(vf, -1, 1) * 3.2;
      accel -= (0.0011 / Math.max(1, pace)) * vf * Math.abs(vf);
      // Soft sand off the driven line, and shallow water.
      const off = clamp((Math.abs(this.track.lat) - track.def.road - 1.5) / 6, 0, 1);
      // Past the edge of the road the ground is loose: about half speed.
      const wild = clamp((Math.abs(this.track.lat) - track.wall(this.track.i, this.track.lat) + 1) / 5, 0, 1);
      accel -= vf * (off * 0.09 + wild * 0.46 + this.wet * 0.1) * (star ? 0.3 : 1);
      if (this.spin > 0) accel -= vf * 0.75;
    }

    // Drift: a held slide that keeps most of its speed.
    const wantDrift = c.drift && onGround && vf > 9;
    if (wantDrift && (this.drifting || Math.abs(this.steer) > 0.18)) this.drifting = true;
    else if (!wantDrift && Math.abs(this.slip) < 0.16) this.drifting = false;
    if (vf < 7 || !onGround) this.drifting = this.drifting && !onGround && vf > 9;

    if (onGround) {
      const grip = (this.drifting ? (c.drift ? 2.0 : 4.2) : 9.5) * this.hold * (0.1 + 0.9 * slick);
      const keep = Math.exp(-grip * dt), lost = Math.abs(vl) * (1 - keep);
      vl *= keep;
      if (this.drifting) vf += lost * 0.42 * Math.sign(vf);
      if (c.drift && !this.drifting && vf > 1) accel -= 5;
      vf += accel * dt;

      const rolling = Math.max(Math.abs(vf), 0);
      let rate = Math.min(rolling * 0.24, (this.drifting ? 46 : 33) / Math.max(rolling, 6));
      rate = Math.min(rate, this.drifting ? 2.1 : 1.75) * Math.sign(vf || 1);
      const target = -this.steer * rate * (0.72 + 0.28 * slick) * Math.min(1.1, 0.5 + 0.5 * this.hold);
      this.yawRate += (target - this.yawRate) * damp((this.drifting ? 5.5 : 10) * (0.3 + 0.7 * slick), dt);
    } else {
      this.yawRate += (-this.steer * 0.7 - this.yawRate) * damp(1.2, dt);
    }
    this.vel.x = vf * fx + vl * fz;
    this.vel.z = vf * fz - vl * fx;

    // Four sprung wheels carry height, pitch and roll.
    const sp = Math.sin(this.pitch), sr = Math.sin(this.roll);
    let lift = 0, tp = 0, tr = 0, contacts = 0, deepest = 0;
    const W = this.spec.wheels, share = 4 / W.length;
    for (let i = 0; i < W.length; i++) {
      const w = W[i];
      const gx = this.pos.x + fx * w.z + fz * w.x, gz = this.pos.z + fz * w.z - fx * w.x;
      const ground = terrain.height(gx, gz);
      const attach = this.pos.y - w.z * sp + w.x * sr;
      const comp = ground - attach + TRAVEL;
      const rate = (comp - this.lastComp[i]) / dt;
      this.lastComp[i] = comp;
      if (comp > 0) {
        contacts++;
        const bumpStop = Math.max(0, comp - 0.42) * SPRING * 2.4;
        const f = Math.max(0, SPRING * comp + bumpStop + DAMPER * clamp(rate, -9, 9)) * 0.25 * share;
        lift += f; tp -= f * w.z; tr += f * w.x;
        deepest = Math.max(deepest, comp);
      }
      const drop = clamp(ground - attach, -0.24, 0.3);
      this.wheelY[i] += (drop - this.wheelY[i]) * damp(40, dt);
      const locked = c.drift && w.z < 0 && this.drifting;
      this.wheelSpin[i] += ((locked ? vf * 0.35 : vf + (this.boosting && w.z < 0 ? 6 : 0)) / w.r) * dt;
    }
    const wasAir = this.grounded < 2;
    this.grounded = (contacts * 4) / W.length;
    if (this.grounded < 1) this.airTime += dt;
    else {
      if (wasAir && this.airTime > 0.22) this.events.land = Math.max(this.events.land, clamp(-this.vel.y / 9, 0.15, 1));
      this.airTime = 0;
    }
    this.vel.y += (lift - GRAVITY) * dt;
    if (!contacts) this.vel.y = Math.min(this.vel.y, HOP);
    if (deepest > 0.75) { this.pos.y += deepest - 0.75; this.vel.y = Math.max(this.vel.y, 0); }

    // Weight transfer is what makes it feel heavy.
    const lateral = this.yawRate * vf;
    const inertia = 1.75;
    this.pitchRate += ((tp - (onGround ? accel * 0.42 : 0)) / inertia) * dt;
    this.rollRate += ((tr + (onGround ? lateral * 0.3 : 0)) / 1.15) * dt;
    if (!contacts) { this.pitchRate += (0.12 - this.pitch) * 2.2 * dt; this.rollRate -= this.roll * 5 * dt; }
    const settle = Math.exp(-(contacts ? 1.4 : 0.9) * dt);
    this.pitchRate *= settle; this.rollRate *= settle;
    this.pitch = clamp(this.pitch + this.pitchRate * dt, -0.6, 0.6);
    this.roll = clamp(this.roll + this.rollRate * dt, -0.55, 0.55);
    this.yaw = wrapAngle(this.yaw + this.yawRate * dt);
    this.pos.addScaledVector(this.vel, dt);

    this.rock(solid);
    this.locate(dt, track);

    this.ice = terrain.ice(this.pos.x, this.pos.z) * (this.grounded > 1 ? 1 : 0);
    const depth = -terrain.height(this.pos.x, this.pos.z);
    const wet = clamp(depth / 0.2, 0, 1);
    if (wet > 0.3 && this.wet <= 0.3 && speed > 6) this.events.splash = clamp(speed / 40, 0.2, 1);
    this.wet = wet;

    this.forward = vf;
    this.speed = Math.hypot(this.vel.x, this.vel.z);
    this.slip = this.speed > 3 ? Math.atan2(vl, Math.abs(vf)) : 0;
    if (this.drifting && this.speed > 11 && onGround)
      this.addNitro(Math.min(Math.abs(this.slip), 0.8) * (this.speed / 45) * 0.52 * dt);
    this.updateQuat();
  }

  /** Track position. Far from the road the nearest section can change, so the whole lap is searched now and then. */
  private locate(dt: number, track: Track) {
    const far = Math.abs(this.track.lat) > track.wall(this.track.i, this.track.lat) + 6;
    this.search = far ? this.search - dt : 0.2;
    const all = this.search <= 0;
    if (all) this.search = 0.2;
    track.project(this.pos.x, this.pos.z, all ? -1 : this.track.i, this.track);
  }
  private search = 0;
  private spun = false;

  /** Follow the last message: run it forward to now and ease towards that. */
  follow(dt: number, now: number, track: Track, terrain: Terrain) {
    this.tick(dt);
    const n = this.net!, age = clamp(now - n.at + 0.05, 0, 0.4), tx = n.x + n.vx * age, ty = n.y + n.vy * age, tz = n.z + n.vz * age;
    this.vel.set(n.vx, n.vy, n.vz);
    this.pos.addScaledVector(this.vel, dt);
    const far = Math.hypot(tx - this.pos.x, tz - this.pos.z) > 14, k = far ? 1 : damp(9, dt);
    this.pos.x += (tx - this.pos.x) * k; this.pos.y += (ty - this.pos.y) * k; this.pos.z += (tz - this.pos.z) * k;
    this.pos.y = Math.max(this.pos.y, terrain.height(this.pos.x, this.pos.z) - 0.1);
    const before = this.yaw;
    this.yaw = wrapAngle(this.yaw + wrapAngle(n.yaw - this.yaw) * (far ? 1 : damp(12, dt)));
    this.yawRate = wrapAngle(this.yaw - before) / Math.max(dt, 1e-4);
    this.pitch += (n.pitch - this.pitch) * damp(12, dt); this.roll += (n.roll - this.roll) * damp(12, dt);
    this.steer += (n.steer - this.steer) * damp(12, dt);
    if (n.star) this.star = Math.max(this.star, 0.5);
    if (n.spin && !this.spun) { this.spin = SPIN; }
    this.spun = !!n.spin;
    this.boosting = n.boost; this.drifting = n.drift; this.braking = n.brake; this.nitro = n.nitro;
    Object.assign(this.controls, { throttle: +n.gas, brake: +n.brake, steer: n.steer, drift: n.drift, nitro: n.boost });
    this.speed = Math.hypot(n.vx, n.vz);
    this.forward = n.vx * this.fx + n.vz * this.fz;
    this.slip = this.speed > 3 ? Math.atan2(n.vx * this.fz - n.vz * this.fx, Math.abs(this.forward)) : 0;
    this.spec.wheels.forEach((w, i) => {
      const gx = this.pos.x + this.fx * w.z + this.fz * w.x, gz = this.pos.z + this.fz * w.z - this.fx * w.x;
      this.wheelY[i] += (clamp(terrain.height(gx, gz) - (this.pos.y - w.z * Math.sin(this.pitch) + w.x * Math.sin(this.roll)), -0.24, 0.3) - this.wheelY[i]) * damp(40, dt);
      this.wheelSpin[i] += (this.forward / w.r) * dt;
    });
    this.grounded = this.pos.y - terrain.height(this.pos.x, this.pos.z) < 0.45 ? 4 : 0;
    const wet = clamp(-terrain.height(this.pos.x, this.pos.z) / 0.2, 0, 1);
    if (wet > 0.3 && this.wet <= 0.3 && this.speed > 6) this.events.splash = clamp(this.speed / 40, 0.2, 1);
    this.wet = wet;
    this.locate(dt, track);
    this.updateQuat();
  }

  addNitro(v: number) { this.nitro = Math.min(1, this.nitro + v); }

  /** Real rock faces, tested with one circle at each end of the car. */
  private rock(solid: Solid) {
    const r = this.spec.half[1], d = this.spec.half[0] - r;
    if (solid.distance(this.pos.x, this.pos.z) > this.spec.half[0] + 1) return;
    for (const k of [d, -d]) {
      const x = this.pos.x + this.fx * k, z = this.pos.z + this.fz * k, over = r + 0.1 - solid.distance(x, z);
      if (over <= 0) continue;
      const [nx, nz] = solid.normal(x, z, N);
      this.pos.x += nx * over; this.pos.z += nz * over;
      const vn = this.vel.x * nx + this.vel.z * nz;
      if (vn >= 0) continue;
      this.vel.x -= nx * vn * 1.25; this.vel.z -= nz * vn * 1.25;
      const hit = -vn, scrub = clamp(1 - hit * 0.02, 0.62, 1);
      this.vel.x *= scrub; this.vel.z *= scrub;
      // Nudge the nose along the face so nobody gets stuck looking at it.
      const s = this.fx * nz - this.fz * nx > 0 ? 1 : -1, diff = wrapAngle(Math.atan2(nz * s, -nx * s) - this.yaw);
      if (this.forward > 0) this.yaw += clamp(diff, -0.5, 0.5) * Math.min(0.3, 0.05 + hit * 0.02);
      if (hit > 3) this.events.bump = Math.max(this.events.bump, clamp(hit / 18, 0, 1));
      this.events.scrape = 1;
    }
  }
}
const N: [number, number] = [0, 0];
const E = new Euler();
