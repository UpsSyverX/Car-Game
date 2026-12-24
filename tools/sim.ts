// Runs races without rendering, to tune pace and catch AI bugs.  node tools/sim.mjs
import { Track, placeRocks } from '../src/world/track';
import { Terrain } from '../src/world/terrain';
import { Material } from 'three';
import { Solid } from '../src/world/solid';
import { Cliffs, buildMesas } from '../src/world/cliffs';
import { Car } from '../src/game/car';
import { Collisions } from '../src/game/collide';
import { Driver } from '../src/game/ai';
import { Race, formatTime } from '../src/game/race';
import { PLAYER, RIVALS } from '../src/vehicles/cars';
import { gridSlot, RIVAL_SKILLS, PLAYER_AUTO, rivalPower } from '../src/game/setup';

const track = new Track(), terrain = new Terrain(track), rocks = placeRocks(track);
const t0 = performance.now(), cliffs = new Cliffs(track, terrain); cliffs.build(new Material());
const solid = new Solid(terrain, [...cliffs.solids, { geometry: buildMesas(track, new Material()).geometry, x: 0, z: 0 }]);
let tight = Infinity, inside = 0; for (let i = 0; i < track.n; i++) for (const s of [-1, 1]) { const w = track.wall(i, s) * s, d = solid.distance(track.x[i] - track.tz[i] * w, track.z[i] + track.tx[i] * w); tight = Math.min(tight, d); if (d < 1.5) inside++; }
console.log('rock built in', (performance.now() - t0).toFixed(0), 'ms; closest rock to the road edge', tight.toFixed(1), 'm;', inside, 'samples under 1.5 m');
for (const r of rocks) r.y = terrain.height(r.x, r.z);
let minR = Infinity;
for (let i = 0; i < track.n; i++) minR = Math.min(minR, 1 / Math.max(1e-6, Math.abs(track.curv[i])));
console.log(`length ${track.length.toFixed(0)} m, min radius ${minR.toFixed(0)} m, line speed min ${Math.min(...track.speed).toFixed(1)}, rocks ${rocks.length}, grid ${terrain.nx}x${terrain.nz}`);
let close = Infinity;
for (let i = 0; i < track.n; i += 4) for (let j = i + 150; j < track.n && j < i + track.n - 150; j += 4) close = Math.min(close, Math.hypot(track.x[i] - track.x[j], track.z[i] - track.z[j]));
console.log('closest approach between road sections', close.toFixed(0), 'm');

const cars = [PLAYER, ...RIVALS].map((s, i) => new Car(s, i));
const drivers = cars.map((c, i) => new Driver(c, i ? RIVAL_SKILLS[i - 1] : PLAYER_AUTO, track, rocks));
const col = new Collisions(rocks), race = new Race(track);
cars.forEach((c, i) => { const g = gridSlot(i); c.place(track, terrain, g.s, g.lat); drivers[i].reset(g.lat - track.line[c.track.i]); });
race.start(cars);
const stats = cars.map(() => ({ bump: 0, reset: 0, near: 0, top: 0, air: 0, drift: 0 }));
col.onNearMiss = (c) => stats[c.index].near++;
race.onLap = (e) => { if (e.car.index === 0) console.log('lap', e.lap - 1, formatTime(e.laps.at(-1)!), 'pos', race.position(e.car)); };
const dt = 1 / 120; let passes = 0, last = '';
for (let k = 0; k < 120 * 400 && race.entries.some((e) => e.finish === null); k++) {
  cars.forEach((c, i) => {
    drivers[i].step(dt, cars, race.time);
    if (drivers[i].wantsReset) { c.place(track, terrain, c.track.s, track.line[c.track.i]); race.relocate(c); drivers[i].reset(); stats[i].reset++; }
    if (i) c.power = rivalPower(RIVAL_SKILLS[i - 1].pace, race.entries[i].dist - race.entries[0].dist);
    c.step(dt, track, terrain, solid);
    const st = stats[i];
    if (c.events.bump > 0.1) st.bump++; c.events.bump = c.events.land = c.events.splash = c.events.scrape = 0;
    st.top = Math.max(st.top, c.speed); if (c.grounded < 1) st.air += dt; if (c.drifting) st.drift += dt;
    if (!isFinite(c.pos.x + c.pos.y + c.yaw)) throw new Error('NaN ' + i + ' at ' + race.time);
  });
  col.step(cars, dt); race.step(dt);
  if (k % 60 === 0) { const o = race.order().map((e) => e.car.index).join(''); if (o !== last) passes++; last = o; }
}
console.table(race.results().map((r) => ({ ...r, tint: undefined, time: formatTime(r.time), best: r.best && formatTime(r.best) })));
console.table(stats.map((s, i) => ({ car: cars[i].spec.name, ...s })));
console.log('order changes', passes);
