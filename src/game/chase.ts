import { PerspectiveCamera, Vector3 } from 'three';
import { clamp, damp, lerp, noise1, wrapAngle } from '../core/math';
import type { Terrain } from '../world/terrain';
import type { Track, TrackPos } from '../world/track';
import type { Car } from './car';

const LOOK = new Vector3(), P = new Vector3();

export class ChaseCamera {
  readonly camera = new PerspectiveCamera(62, 1, 0.2, 4000);
  private yaw = 0;
  private boost = 0;
  private shake = 0;
  private dist = 6;
  private y = 0;
  private roll = 0;
  private readonly tp: TrackPos = { i: -1, s: 0, lat: 0 };

  constructor(private readonly track: Track, private readonly terrain: Terrain) {}

  kick(v: number) { this.shake = Math.min(1, this.shake + v); }

  snap(car: Car) {
    this.yaw = car.yaw; this.y = car.pos.y; this.dist = 6; this.boost = this.shake = this.roll = 0;
    this.tp.i = -1;
    this.chase(car, car.pos, 0, 0);
  }

  chase(car: Car, pos: Vector3, time: number, dt: number) {
    const cam = this.camera;
    // Follow where the car is going more than where it points, so slides are visible.
    const want = car.yaw + clamp(car.slip, -0.9, 0.9) * (car.forward > 3 ? 0.55 : 0);
    this.yaw = wrapAngle(this.yaw + wrapAngle(want - this.yaw) * damp(6.5, dt));
    this.boost += ((car.boosting ? 1 : 0) - this.boost) * damp(car.boosting ? 5 : 2.6, dt);
    this.shake *= Math.exp(-5 * dt);
    this.y += (pos.y - this.y) * damp(11, dt);
    const fast = clamp(car.speed / 55, 0, 1);
    this.dist += (lerp(5.9, 6.9, fast) + this.boost * 0.7 - (car.braking ? 0.6 : 0) - this.dist) * damp(4, dt);
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    P.set(pos.x - fx * this.dist, this.y + lerp(2.55, 2.2, fast), pos.z - fz * this.dist);

    // Stay inside the canyon and above the sand.
    this.track.project(P.x, P.z, this.tp.i < 0 ? car.track.i : this.tp.i, this.tp);
    const side = this.tp.lat > 0 ? 1 : -1, over = Math.abs(this.tp.lat) - (this.track.wall(this.tp.i, side) - 0.7);
    if (over > 0) { P.x += this.track.tz[this.tp.i] * side * over; P.z -= this.track.tx[this.tp.i] * side * over; }
    P.y = Math.max(P.y, this.terrain.height(P.x, P.z) + 0.9);

    const s = this.shake * 0.22 + this.boost * 0.026 + fast * 0.007, f = time * 24;
    P.x += noise1(f) * s; P.y += noise1(f + 50) * s; P.z += noise1(f + 90) * s;
    cam.position.copy(P);
    LOOK.set(pos.x + fx * 6.5, this.y + 1.25, pos.z + fz * 6.5);
    cam.up.set(0, 1, 0);
    cam.lookAt(LOOK);
    this.roll += (clamp(-car.yawRate * car.speed * 0.0011, -0.05, 0.05) - this.roll) * damp(4, dt);
    cam.rotateZ(this.roll);
    this.fov(lerp(60, 68, fast) + this.boost * 14);
  }

  /** Slow orbit used behind the menu. */
  orbit(pos: Vector3, time: number) {
    const a = 2.55 + Math.sin(time * 0.13) * 0.55, d = 6.4;
    P.set(pos.x + Math.sin(a) * d, pos.y + 1.35 + 0.35 * Math.sin(time * 0.21), pos.z + Math.cos(a) * d);
    P.y = Math.max(P.y, this.terrain.height(P.x, P.z) + 0.5);
    this.camera.position.copy(P);
    this.camera.up.set(0, 1, 0);
    // The car sits right of centre, clear of the menu column.
    const wide = this.camera.aspect > 1.1 ? 1.7 : 0;
    LOOK.set(pos.x - Math.cos(a) * wide, pos.y + 1.1, pos.z + Math.sin(a) * wide);
    this.camera.lookAt(LOOK);
    this.fov(46);
  }

  private fov(v: number) {
    // Portrait screens need a taller view to keep the road in frame.
    if (this.camera.aspect < 1) v = Math.min(92, v * 1.28);
    if (Math.abs(this.camera.fov - v) > 0.01) { this.camera.fov = v; this.camera.updateProjectionMatrix(); }
  }
}
