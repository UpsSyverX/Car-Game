// Runs races without rendering, to tune pace and catch driving bugs.  node tools/sim.mjs [map ...] [noitems]
import { World } from '../src/world/world';
import { MAPS } from '../src/world/maps';
import { Car } from '../src/game/car';
import { Collisions } from '../src/game/collide';
import { Driver } from '../src/game/ai';
import { Items, ITEMS } from '../src/game/items';
import { Race, formatTime } from '../src/game/race';
import { PLAYER, RIVALS } from '../src/vehicles/cars';
import { gridSlot, RIVAL_SKILLS, PLAYER_AUTO, rivalPower } from '../src/game/setup';

const plain = process.argv.includes('noitems'), want = process.argv.slice(2).filter((x) => x !== 'noitems');
for (const def of MAPS) {
  if (want.length && !want.includes(def.id)) continue;
  const t0 = performance.now(), world = new World(def), { track, terrain, solid, rocks } = world, built = performance.now() - t0;
  let minR = Infinity, close = Infinity, tight = Infinity, dry = 0;
  for (let i = 0; i < track.n; i++) {
    minR = Math.min(minR, 1 / Math.max(1e-6, Math.abs(track.curv[i])));
    for (const s of [-1, 1]) { const w = track.wall(i, s) * s, x = track.x[i] - track.tz[i] * w, z = track.z[i] + track.tx[i] * w; tight = Math.min(tight, solid.distance(x, z)); }
    if (terrain.ground(track.x[i], track.z[i]) < -0.05) dry++;
  }
  for (let i = 0; i < track.n; i += 4) for (let j = i + 150; j < track.n && j < i + track.n - 150; j += 4) close = Math.min(close, Math.hypot(track.x[i] - track.x[j], track.z[i] - track.z[j]));
  let g = 0; for (let i = 0; i < track.n; i++) g = Math.max(g, Math.abs(track.y[(i + 10) % track.n] - track.y[i]) / 10 / track.ds);
  console.log(`\n${def.name}: built in ${built.toFixed(0)} ms, ${track.length.toFixed(0)} m, min radius ${minR.toFixed(0)} m, steepest ${(g * 100).toFixed(0)}%, sections ${close.toFixed(0)} m apart, rock ${tight.toFixed(1)} m from the edge, ${dry} m of water or ice, grid ${terrain.nx}x${terrain.nz}, obstacles ${world.obstacles.length}`);
  const cars = [PLAYER, ...RIVALS].map((s, i) => new Car(s, i)), drivers = cars.map((c, i) => new Driver(c, i ? RIVAL_SKILLS[i - 1] : PLAYER_AUTO, track, rocks));
  const col = new Collisions(world.obstacles), race = new Race(track);
  cars.forEach((c, i) => { c.hold = def.grip; const g = gridSlot(i ? i - 1 : 5); c.place(track, terrain, g.s, g.lat); drivers[i].reset(g.lat - track.line[c.track.i]); });
  race.start(cars);
  const items = new Items(track, terrain, rocks), ids = cars.map((_, i) => String(i)), used = cars.map(() => ({ turbo: 0, trap: 0, ball: 0, star: 0 })), hit = cars.map(() => 0), ram = cars.map(() => 0);
  if (!plain) {
    items.reset(cars.length); for (const d of drivers) d.lures = items.lures;
    items.onUse = (c, k) => { used[c.index][k]++; }; items.onHit = (c) => { if (c.spin > 1) hit[c.index]++; }; col.onRam = (_, o) => { ram[o.index]++; };
    console.log(`  cubes at ${[...new Set(items.cubes.map((c) => c.s.toFixed(0)))].join(', ')} m`);
  }
  const stats = cars.map(() => ({ bump: 0, reset: 0, near: 0, top: 0, air: 0, ice: 0, offroad: 0 }));
  col.onNearMiss = (c) => stats[c.index].near++;
  const dt = 1 / 120;
  for (let k = 0; k < 120 * 480 && race.entries.some((e) => e.finish === null); k++) {
    cars.forEach((c, i) => {
      drivers[i].step(dt, cars, race.time);
      if (drivers[i].wantsReset) { c.place(track, terrain, c.track.s, track.line[c.track.i]); race.relocate(c); drivers[i].reset(); stats[i].reset++; }
      if (i) c.power = rivalPower(RIVAL_SKILLS[i - 1].pace, race.entries[i].dist - race.entries[0].dist);
      c.step(dt, track, terrain, solid);
      const st = stats[i];
      if (c.events.bump > 0.1) st.bump++; c.events.bump = c.events.land = c.events.splash = c.events.scrape = 0;
      st.top = Math.max(st.top, c.speed); if (c.grounded < 1) st.air += dt; if (c.ice > 0.5) st.ice += dt; if (Math.abs(c.track.lat) > track.wall(c.track.i, c.track.lat)) st.offroad += dt;
      if (!isFinite(c.pos.x + c.pos.y + c.yaw)) throw new Error('NaN ' + i + ' at ' + race.time);
    });
    col.step(cars, dt); if (!plain) items.step(dt, cars, ids, race.time, (c) => race.position(c), () => true); race.step(dt);
  }
  for (const r of race.results()) { const s = stats[r.index]; console.log(` ${r.place} ${cars[r.index].spec.name.padEnd(12)} ${formatTime(r.time)}${r.projected ? '*' : ' '} best ${r.best ? formatTime(r.best) : '-'}  bumps ${s.bump} resets ${s.reset} near ${s.near} top ${(s.top * 3.6).toFixed(0)} km/h air ${s.air.toFixed(1)} s ice ${s.ice.toFixed(1)} s off road ${s.offroad.toFixed(1)} s${plain ? '' : `  used ${ITEMS.map((k) => used[r.index][k] + ' ' + k).join(', ')}, spun ${hit[r.index]} by things, ${ram[r.index]} by stars`}`); }
}
