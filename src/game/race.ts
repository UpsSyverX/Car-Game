import { mod } from '../core/math';
import type { Track } from '../world/track';
import type { Car } from './car';

export interface Entry {
  car: Car;
  /** Unwrapped distance since the start line; negative on the grid. */
  dist: number;
  lastS: number;
  lap: number;
  lapStart: number;
  laps: number[];
  /** Furthest distance reached, so reversing over the line cannot add laps. */
  best: number;
  finish: number | null;
  wrongWay: number;
  /** Cut across to another part of the lap: nothing counts until the car returns or is put back. */
  off: boolean;
}

/** Longest jump along the lap, in metres, that still counts as following the course. */
const MAX_CUT = 130;

export class Race {
  time = 0;
  entries: Entry[] = [];
  onLap: (e: Entry) => void = () => {};
  onFinish: (e: Entry) => void = () => {};

  constructor(private readonly track: Track, readonly laps = 3) {}

  start(cars: readonly Car[]) {
    this.time = 0;
    this.entries = cars.map((car) => {
      const s = car.track.s, dist = s > this.track.length / 2 ? s - this.track.length : s;
      return { car, dist, lastS: s, lap: 1, lapStart: 0, laps: [], best: dist, finish: null, wrongWay: 0, off: false };
    });
  }

  /** Re-anchor a car after it was put back on the road. */
  relocate(car: Car) {
    const e = this.entries[car.index], L = this.track.length;
    e.dist += mod(car.track.s - e.lastS + L / 2, L) - L / 2;
    e.lastS = car.track.s;
    e.off = false;
  }

  step(dt: number) {
    this.time += dt;
    const L = this.track.length;
    for (const e of this.entries) {
      if (e.car.net) continue; // its own machine keeps count
      const s = e.car.track.s, d = mod(s - e.lastS + L / 2, L) - L / 2;
      // Short cuts over sand are slow and allowed; skipping a whole section is not.
      e.off = Math.abs(d) > (e.off ? 60 : MAX_CUT);
      if (e.off) { e.wrongWay = 0; continue; }
      e.lastS = s;
      e.dist += d;
      e.wrongWay = d < -0.004 && e.car.speed > 4 ? e.wrongWay + dt : 0;
      if (e.dist > e.best) {
        e.best = e.dist;
        if (e.finish === null && e.best >= e.lap * L) {
          // Interpolate the crossing for times finer than the physics step.
          const t = this.time - (e.best - e.lap * L) / Math.max(e.car.speed, 1);
          e.laps.push(t - e.lapStart);
          e.lapStart = t;
          if (e.lap >= this.laps) { e.finish = t; this.onFinish(e); }
          else { e.lap++; this.onLap(e); }
        }
      }
    }
  }

  /** News about a car that runs elsewhere. */
  report(car: Car, dist: number, finish: number | null, bestLap: number | null) {
    const e = this.entries[car.index];
    e.dist = dist; e.lastS = car.track.s;
    e.lap = Math.min(this.laps, Math.max(1, Math.floor(dist / this.track.length) + 1));
    if (finish !== null && e.finish === null) { e.finish = finish; e.laps = bestLap === null ? [] : [bestLap]; }
  }

  /** Finished cars by time, then everyone else by distance. */
  order(): Entry[] {
    return [...this.entries].sort((a, b) =>
      a.finish !== null && b.finish !== null ? a.finish - b.finish : a.finish !== null ? -1 : b.finish !== null ? 1 : b.dist - a.dist);
  }
  position(car: Car) { return this.order().findIndex((e) => e.car === car) + 1; }

  /** Results as they stand; cars still on track get a projected time from their pace so far. */
  results() {
    const L = this.track.length * this.laps;
    return this.order().map((e, i) => ({
      place: i + 1, index: e.car.index, player: e.car.index === 0,
      time: e.finish ?? this.time + (L - e.dist) / Math.max(e.dist / Math.max(this.time, 1), 12),
      best: e.laps.length ? Math.min(...e.laps) : null, projected: e.finish === null,
    }));
  }
}

export const formatTime = (t: number) => {
  const m = Math.floor(t / 60), s = t - m * 60;
  return `${m}:${s.toFixed(2).padStart(5, '0')}`;
};
