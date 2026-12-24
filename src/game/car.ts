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
const TOP_SPEED = 52;
const NITRO_SPEED = 68;

export interface CarEvents { bump: number; land: number; splash: number; scrape: number }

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
    this.lastComp.fill(TRAVEL);
    track.project(this.pos.x, this.pos.z, track.index(s), this.track);
    this.updateQuat();
  }

  get fx() { return Math.sin(this.yaw); }
  get fz() { return Math.cos(this.yaw); }

  private updateQuat() { this.quat.setFromEuler(E.set(this.pitch, this.yaw, this.roll, 'YXZ')); }

  step(dt: number, track: Track, terrain: Terrain, solid: Solid) {
    const c = this.controls, fx = this.fx, fz = this.fz;
    // Local frame: forward (fx, fz), left (fz, -fx). Positive steer input means right.
    let vf = this.vel.x * fx + this.vel.z * fz;
    let vl = this.vel.x * fz - this.vel.z * fx;
    const speed = Math.hypot(vf, vl);
    const onGround = this.grounded >= 2;
    this.steer += (clamp(c.steer, -1, 1) - this.steer) * damp(c.steer === 0 ? 10 : 7.5, dt);

    // Nitro.
    this.boosting = c.nitro && this.nitro > 0 && (this.boosting || this.nitro > 0.04);
    if (this.boosting) this.nitro = Math.max(0, this.nitro - dt / 2.9);

    const vmax = (this.boosting ? NITRO_SPEED : TOP_SPEED) * this.power;
    let accel = 0;
    this.braking = false;
    if (onGround) {
      const gas = this.boosting ? 1 : c.throttle;
      if (gas > 0) {
        const push = (this.boosting ? 27 : 17) * this.power;
        accel += gas * push * Math.max(vf > vmax ? -0.35 : 0, 1 - Math.pow(Math.max(vf, 0) / vmax, 1.7));
        if (vf < 0) accel += 14;
      }
      if (c.brake > 0) {
        if (vf > 1) { accel -= 27 * c.brake; this.braking = true; }
        else if (vf > -11) accel -= 12 * c.brake;
      }
      if (gas === 0 && c.brake === 0) accel -= clamp(vf, -1, 1) * 3.2;
      accel -= 0.0011 * vf * Math.abs(vf);
      // Soft sand off the driven line, and shallow water.
      const off = clamp((Math.abs(this.track.lat) - 9.5) / 6, 0, 1);
      // Past the edge of the road the ground is loose: about half speed.
      const wild = clamp((Math.abs(this.track.lat) - track.wall(this.track.i, this.track.lat) + 1) / 5, 0, 1);
      accel -= vf * (off * 0.09 + wild * 0.46 + this.wet * 0.1);
    }

    // Drift: a held slide that keeps most of its speed.
    const wantDrift = c.drift && onGround && vf > 9;
    if (wantDrift && (this.drifting || Math.abs(this.steer) > 0.18)) this.drifting = true;
    else if (!wantDrift && Math.abs(this.slip) < 0.16) this.drifting = false;
    if (vf < 7 || !onGround) this.drifting = this.drifting && !onGround && vf > 9;

    if (onGround) {
      const grip = this.drifting ? (c.drift ? 2.0 : 4.2) : 9.5;
      const keep = Math.exp(-grip * dt), lost = Math.abs(vl) * (1 - keep);
      vl *= keep;
      if (this.drifting) vf += lost * 0.42 * Math.sign(vf);
      if (c.drift && !this.drifting && vf > 1) accel -= 5;
      vf += accel * dt;

      const rolling = Math.max(Math.abs(vf), 0);
      let rate = Math.min(rolling * 0.24, (this.drifting ? 46 : 33) / Math.max(rolling, 6));
      rate = Math.min(rate, this.drifting ? 2.1 : 1.75) * Math.sign(vf || 1);
      const target = -this.steer * rate;
      this.yawRate += (target - this.yawRate) * damp(this.drifting ? 5.5 : 10, dt);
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
