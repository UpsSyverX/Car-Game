// Item cubes with real driving, keys and taps: PORT=5173 node tools/items.cjs [map]
const { chromium } = require('playwright');
const map = process.argv[2] || 'canyon';
let bad = 0; const ok = (n, v, x = '') => { if (!v) bad++; console.log(v ? 'ok  ' : 'FAIL', n, x); };
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const open = async (opt) => {
    const p = await (await b.newContext(opt)).newPage();
    p.on('pageerror', (e) => ok('page error', false, e.message)); p.on('console', (m) => { if (m.type() === 'error') ok('console', false, m.text().slice(0, 300)); });
    await p.goto(`http://localhost:${process.env.PORT || 5173}/?manual`); await p.waitForFunction(() => window.game, null, { timeout: 90000 });
    await p.evaluate((map) => {
      const g = game; g.setQuality('low'); g.setRules({ ...g.rules, map, items: true }); g.loadMap(map); g.pipeline.R = g.pipeline.render; g.pipeline.render = () => {};
      window.go = (n) => { for (let i = 0; i < n; i++) g.frame(1 / 60); };
      // Alone on a straight piece before the first cube, everybody else parked far behind.
      window.set = (back, lat = g.items.cubes[0].lat, v = 25) => { const { track, terrain } = g.world; g.cars.forEach((c, i) => c.place(track, terrain, g.items.cubes[0].s - (i ? 300 + i * 12 : back), i ? 0 : lat)); g.race.start(g.cars); const c = g.cars[0]; c.vel.set(c.fx * v, 0, c.fz * v); c.safe = 0; for (const h of g.items.hazards) h.born -= 1e3 * (h.kind === 'ball') + 5; };
      g.startRace(); g.setMode('race');
    }, map);
    return p;
  };
  try {
    const [p, t] = await Promise.all([open({ viewport: { width: 900, height: 500 } }), open({ viewport: { width: 728, height: 243 }, isMobile: true, hasTouch: true })]);
    const n = await p.evaluate(() => game.items.cubes.length); ok('a handful of cubes', n >= 12 && n <= 20, n + ' on the lap');
    ok('cubes stand on dry road', await p.evaluate(() => game.items.cubes.every((c) => Math.abs(c.lat) < game.world.track.def.road && game.world.terrain.ground(c.x, c.z) > 0)));
    const got = await p.evaluate(() => { set(12); go(45); const s = game.items.slots[0]; return [s.item, s.roll > 0, game.items.cubes[0].gone > 0, game.items.use(game.cars[0], 'me', 0)]; });
    ok('driving into a cube gives an item', !!got[0] && got[2], got[0]); ok('not usable while the wheel turns', got[1] && !got[3]);
    ok('ready after the wheel', await p.evaluate(() => { go(80); return document.querySelector('.item').classList.contains('ready'); }));
    ok('the cube comes back', await p.evaluate(() => { go(300); return game.items.cubes[0].gone === 0; }));
    const give = (q, item) => q.evaluate((item) => { set(120, 0); game.items.slots[0] = { item, roll: 0, wait: 9 }; go(1); }, item);
    const speed = (q) => q.evaluate(() => { go(50); return game.cars[0].speed * 3.6; });
    await give(p, 'turbo'); await p.keyboard.press('e'); const v = await speed(p); ok('rocket pushes', v > 120, v.toFixed(0) + ' km/h from 90'); ok('and is used up', await p.evaluate(() => !game.items.slots[0].item));
    await give(p, 'trap'); await p.keyboard.press('e'); ok('trap stays behind', await p.evaluate(() => game.items.hazards.length === 1 && game.items.hazards[0].kind === 'trap'));
    const spin = await p.evaluate(() => { const h = game.items.hazards[0], L = game.world.track.length, back = game.items.cubes[0].s - h.s; go(80); set(((back % L) + L) % L + 12, h.lat, 30); let hit = 0, low = 99; for (let i = 0; i < 120; i++) { go(1); if (game.cars[0].spin > 0) hit = 1; if (hit) low = Math.min(low, game.cars[0].speed); } return [hit, low * 3.6, game.items.hazards.length]; });
    ok('hitting a trap spins the car', spin[0] === 1 && spin[2] === 0, `down to ${spin[1].toFixed(0)} km/h`);
    ok('safe for a moment afterwards', await p.evaluate(() => { const c = game.cars[0]; c.safe = 1; return !c.hit(); }));
    await give(p, 'star'); await p.keyboard.press('Enter'); const star = await p.evaluate(() => { const c = game.cars[0], a = c.star; const no = c.hit(); go(1); return [a, no]; }); ok('star protects', star[0] > 5 && !star[1]);
    ok('star spins others', await p.evaluate(() => { const [a, o] = game.cars, { track, terrain } = game.world; o.place(track, terrain, a.track.s + 7, a.track.lat); o.safe = 0; a.vel.set(a.fx * 30, 0, a.fz * 30); for (let i = 0; i < 60; i++) { go(1); if (o.spin > 0) return true; } return false; }));
    ok('and ends', await p.evaluate(() => { go(400); return game.cars[0].star === 0; }));
    await p.evaluate(() => { game.items.hazards.length = 0; }); await give(p, 'ball'); await p.keyboard.press('e'); const ball = await p.evaluate(() => { const h = game.items.hazards[0], c = game.cars[0], a = h.at - c.track.s; go(60); return [a, h.at - c.track.s]; }); ok('ball rolls ahead', ball[1] > ball[0] + 8, ball.map((x) => x.toFixed(0) + ' m').join(' to '));
    ok('ball vanishes', await p.evaluate(() => { go(260); return game.items.hazards.length === 0; }));
    // Touch: the slot is a button and does not lie on the other ones.
    await give(t, 'turbo'); const rects = await t.evaluate(() => ['.item', '.t-nitro', '.t-drift', '.steer', '.t-pause', '.t-reset', '.hud-speed'].map((q) => { const r = document.querySelector(q).getBoundingClientRect(); return [q, r.left, r.top, r.right, r.bottom]; }));
    const me = rects[0], over = rects.slice(1).filter((r) => r[1] < me[3] && r[3] > me[1] && r[2] < me[4] && r[4] > me[2]).map((r) => r[0]); ok('item button is free and large enough', !over.length && me[3] - me[1] >= 40 && me[4] <= 243, over.join() || `${(me[3] - me[1]).toFixed(0)} px`);
    await t.touchscreen.tap((me[1] + me[3]) / 2, (me[2] + me[4]) / 2); ok('tapping it uses the item', await t.evaluate(() => game.cars[0].turbo > 0 && !game.items.slots[0].item));
    ok('no cubes when switched off', await p.evaluate(() => { game.setRules({ ...game.rules, items: false }); game.startRace(); game.setMode('race'); set(12); go(60); return !game.items.slots[0].item && document.querySelector('.item').hidden && !game.toys.group.visible; }));
  } catch (e) { ok('test ran to the end', false, e.message.slice(0, 500)); } finally { await b.close(); }
  console.log(bad ? `${bad} problems` : 'all good');
})();
