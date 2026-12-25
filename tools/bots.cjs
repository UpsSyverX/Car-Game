// Bots race through the real game, start page to results, and look for bugs: PORT=5173 node tools/bots.cjs [races] [first] [pages]
// Every race has a number that fixes map, rules, driving style and all luck, so `bots.cjs 1 137` repeats race 137.
const { chromium } = require('playwright');
const { writeFileSync } = require('node:fs');
const [, , races = '500', first = '0', pages = '4'] = process.argv, N = Number(races), A = Number(first), W = Math.min(N, Number(pages));
const MAPS = ['canyon', 'snow', 'jungle', 'circuit'];
const STYLES = ['clean', 'keys', 'wild', 'flatout', 'explorer', 'chaos', 'backwards', 'idle', 'shortcut', 'ram'];

/** Runs inside the page. */
function install() {
  const g = window.game, nothing = () => {};
  g.pipeline.render = nothing; g.setQuality('low');
  // Two streams of luck: one for the bot, one for the game, which starts anew with every step so that dust and sparks do not change a race.
  const luck = () => { let s = 1; const f = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; f.set = (v) => { s = v | 0; }; return f; };
  const rnd = luck(), world = luck(); let number = 0;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms)), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const press = (sel, text) => { const b = [...document.querySelectorAll(sel + ' button')].find((x) => x.textContent === text && x.offsetParent); if (!b || b.disabled) throw new Error('no button ' + text); b.click(); };
  let found, style, st;
  const bug = (kind, info = '') => { const f = (found[kind] ??= { n: 0, info: [] }); f.n++; if (f.info.length < 4) f.info.push(info); };
  const where = (c) => `car ${c.index} t=${g.race.time.toFixed(1)} s=${c.track.s.toFixed(0)} lat=${c.track.lat.toFixed(1)} v=${c.speed.toFixed(1)}`;

  const aim = (c, x, z, gain = 2.6) => clamp(-wrap(Math.atan2(x - c.pos.x, z - c.pos.z) - c.yaw) * gain + c.yawRate * 0.12, -1, 1);
  g.input.read = (out) => {
    const c = g.cars[0], t = g.world.track, T = g.race.time; Object.assign(out, { throttle: 0, brake: 0, steer: 0, drift: false, nitro: false });
    const line = (gripped = 0.97) => { const s = c.track.s + 7 + c.speed * 0.38, p = t.at(s, t.line[t.index(s)]), lim = Math.min(...[1, 2, 3].map((k) => t.speed[(c.track.i + Math.round(k * (2 + c.speed * 0.08))) % t.n])) * gripped; out.steer = aim(c, p.x, p.z); out.throttle = c.speed < lim ? 1 : 0; out.brake = c.speed > lim + 3 ? 1 : 0; out.nitro = lim > 55 && Math.abs(out.steer) < 0.2 && c.nitro > 0.3; };
    if (T >= st.next) { st.next = T + 0.3 + rnd() * 2.5; st.a = rnd() * 2 - 1; st.b = rnd(); st.c = rnd(); }
    if (style === 'clean') line();
    else if (style === 'keys') { line(); out.steer = Math.abs(out.steer) < 0.15 ? 0 : Math.sign(out.steer); out.drift = Math.abs(t.curv[(c.track.i + 14) % t.n]) > 0.014 && c.speed > 22; }
    else if (style === 'wild') { line(1.2); out.steer = clamp(out.steer + st.a * 0.8, -1, 1); out.drift = st.b > 0.6; }
    else if (style === 'flatout') { line(); out.throttle = 1; out.brake = 0; out.nitro = true; }
    else if (style === 'explorer') { if (T % 40 < 14) { const p = t.at(c.track.s + 40, st.side * 200); if (T % 40 < 0.1) st.side = rnd() < 0.5 ? -1 : 1; out.steer = aim(c, p.x, p.z); out.throttle = 1; } else line(); }
    else if (style === 'chaos') { if (T % 30 > 15) line(1.1); else { out.steer = st.a; out.throttle = st.b > 0.25 ? 1 : 0; out.brake = st.b < 0.3 ? 1 : 0; out.drift = st.c > 0.5; out.nitro = st.c < 0.4; } }
    else if (style === 'backwards') { if (T < 25) { const p = t.at(c.track.s - 25, 0); out.steer = aim(c, p.x, p.z); out.throttle = 1; } else line(); }
    else if (style === 'idle') { if (T > 30) line(); }
    else if (style === 'shortcut') { const far = T % 50 < 25, p = t.at(c.track.s + (far ? st.cut : 12), 0); out.steer = aim(c, p.x, p.z); out.throttle = 1; if (!far) line(); }
    else { line(); let o = null, d = 60; for (const k of g.cars.slice(1)) { const q = k.pos.distanceTo(c.pos); if (q < d) { d = q; o = k; } } if (o) { out.steer = aim(c, o.pos.x + o.vel.x * 0.15, o.pos.z + o.vel.z * 0.15); out.throttle = 1; out.nitro = true; out.brake = 0; } else out.throttle = T < 200 ? out.throttle * 0.8 : out.throttle; }
    // Human reflex: stuck for a while, press R.
    if (g.mode !== 'race' || c.spin > 0 || c.pos.distanceTo(st.spot) > 4) { st.spot.copy(c.pos); st.slow = 0; } else if (out.throttle || out.brake) st.slow += 1 / 120;
    if (st.slow > 4.5 && !g.hud.root.textContent.includes('Press R')) bug('no hint when stuck', where(c));
    if (st.slow > 5) { st.slow = 0; st.byHand++; g.act('reset'); }
    if (g.race.entries[0].off && (st.off += 1 / 120) > 3) { st.off = 0; g.act('reset'); }
  };

  const reset = g.resetCar.bind(g);
  g.resetCar = (c) => {
    const from = where(c); reset(c); st.car[c.index].from = 1e9; st.resets[c.index]++; if (c.index) st.places.push(from);
    const d = g.world.solid.distance(c.pos.x, c.pos.z); if (d < 1) bug('put back into rock', from);
    for (const o of g.world.obstacles) if (Math.hypot(o.x - c.pos.x, o.z - c.pos.z) < o.r * 0.9 + 0.8) bug('put back onto an obstacle', from);
    for (const o of g.cars) if (o !== c && o.pos.distanceTo(c.pos) < 2) bug('put back onto another car', from);
  };
  const step = g.step.bind(g);
  let k = 0;
  g.step = (dt) => {
    world.set(number * 7919 + k * 104729);
    step(dt);
    const { cars, race } = g, { terrain, solid, track } = g.world, driving = g.mode === 'race' || g.mode === 'finished';
    k++;
    for (const c of cars) {
      if (!Number.isFinite(c.pos.x + c.pos.y + c.pos.z + c.yaw + c.vel.x + c.vel.y + c.vel.z + c.nitro + c.pitch + c.roll)) { bug('not a number', where(c)); throw new Error('NaN'); }
      if (k % 6) continue;
      const h = c.pos.y - terrain.height(c.pos.x, c.pos.z), M = st.car[c.index];
      if (h < -0.9) bug('under the ground', where(c) + ` h=${h.toFixed(1)}`);
      if (c.grounded > 0) M.from = c.pos.y; else if (c.pos.y - M.from > 5) { bug('flying', where(c) + ` ${(c.pos.y - M.from).toFixed(1)} m up`); M.from = 1e9; }
      if (c.speed > c.top * 1.31 * 1.25 + 8) bug('too fast', where(c));
      if (c.nitro < 0 || c.nitro > 1) bug('nitro out of range', where(c));
      M.rock = solid.distance(c.pos.x, c.pos.z) < 0 ? M.rock + 0.05 : 0; if (M.rock > 1) { bug('inside rock', where(c)); M.rock = -5; }
      if (!driving) continue;
      if (c.index || style === 'clean' || style === 'keys') { M.t += 0.05; if (M.t > 15) { const e = race.entries[c.index]; if (Math.abs(e.dist - M.at) < 20) bug(c.index ? 'rival makes no progress' : 'clean driver makes no progress', where(c) + ` dist=${e.dist.toFixed(0)} was ${M.at.toFixed(0)}${e.off ? ' off course' : ''}`); M.at = e.dist; M.t = 0; } }
    }
    if (k % 12) return;
    const order = race.order(); if (new Set(order).size !== cars.length) bug('order broken');
    for (const e of race.entries) {
      if (e.lap < 1 || e.lap > race.laps || e.laps.length > race.laps || (e.finish !== null) !== (e.laps.length === race.laps)) bug('lap count broken', JSON.stringify([e.car.index, e.lap, e.laps, e.finish]));
    }
    for (const h of g.items.hazards) if (!Number.isFinite(h.x + h.y + h.z)) bug('item not a number', h.kind);
    if (g.items.hazards.length > 40) bug('too many things on the road', String(g.items.hazards.length));
    const p = g.chase.camera.position; if (!Number.isFinite(p.x + p.y + p.z)) bug('camera not a number'); else if (p.y < terrain.height(p.x, p.z)) bug('camera under the ground', where(cars[0]));
  };

  window.runRace = async (n, map, styleName) => {
    number = n; rnd.set(n * 7919 + 17); Math.random = world; found = {}; style = styleName; k = 0;
    const from = (list) => list[Math.floor(rnd() * list.length)];
    const rules = { map, laps: from([1, 1, 2, 2, 3, 3, 5]), top: from([120, 160, 190, 190, 240, 300]), rivals: from([0, 2, 3, 5, 5, 5]), items: rnd() < 0.75 };
    st = { next: 0, a: 0, b: 0, c: 0, side: 1, cut: 200 + rnd() * 700, slow: 0, spot: g.cars[0].pos.clone(), off: 0, byHand: 0, resets: Array(6).fill(0), places: [], car: Array.from({ length: 6 }, () => ({ rock: 0, t: 0, at: 0, from: 1e9 })) };
    const at = JSON.stringify(rules);
    try {
      if (g.mode !== 'menu' || g.screens.current !== 'menu') throw new Error('not on the start page: ' + g.mode + ' ' + g.screens.current);
      press('.menu', 'Play');
      g.setRules(rules); for (let i = 0; i < 100 && (g.world.def.id !== map || !g.screens.loading.hidden); i++) await wait(20);
      press('.setup', 'Start'); for (let i = 0; i < 200 && g.mode !== 'countdown'; i++) await wait(10);
      if (g.mode !== 'countdown') throw new Error('race does not start');
      if (g.world.def.id !== map) throw new Error(`wrong map: ${g.world.def.id} instead of ${map}`);
      k = 0; g.uTime.value = 0;
      if (g.cars.length !== rules.rivals + 1) bug('wrong number of cars', at);
      const dt = from([1 / 30, 1 / 30, 1 / 60, 1 / 25]), cap = 150 + rules.laps * (g.world.track.length / (Math.min(rules.top, 190) / 3.6)) * 2.6; let f = 0, over = 0;
      while (true) {
        g.frame(dt); f++;
        if (g.mode === 'race') {
          if (rules.items && rnd() < 0.01) g.act('item');
          if (style === 'chaos' && rnd() < 0.002) g.act('reset');
          if (rnd() < 0.0004) { const T = g.race.time; g.act('pause'); if (g.screens.current !== 'pause') bug('pause does not open'); press('.pause', 'Settings'); g.act('pause'); if (g.screens.current !== 'pause') bug('settings do not lead back to pause'); g.frame(dt); press('.pause', 'Resume'); if (g.race.time !== T || g.paused) bug('pause broken'); }
          if (f % 40 === 0 && /NaN|undefined|Infinity|null/.test(g.hud.root.textContent)) bug('text on screen', g.hud.root.textContent);
        }
        const done = g.race.entries.every((e) => e.finish !== null);
        if (done) over += dt;
        if (over > 3 || g.race.time > cap) break;
        if (f % 1500 === 0) await wait(0);
      }
      const E = g.race.entries, L = g.world.track.length, vmax = (rules.top / 3.6) * 1.31 * 1.25;
      for (const e of E) {
        if (e.finish === null) bug(e.car.index ? 'rival never finishes' : ['clean', 'keys'].includes(style) ? 'clean driver never finishes' : 'player not finished in time (style)', `${where(e.car)} lap ${e.lap}/${rules.laps} ${at}`);
        else { if (Math.abs(e.laps.reduce((a, b) => a + b, 0) - e.finish) > 0.01) bug('lap times do not add up', JSON.stringify(e.laps)); if (Math.min(...e.laps) < (L / vmax) * 0.85) bug('impossible lap', `car ${e.car.index} ${Math.min(...e.laps).toFixed(1)} s ${at}`); }
      }
      if (E[0].finish !== null) {
        if (g.screens.current !== 'results') bug('no results', at);
        const rows = [...document.querySelectorAll('table.results tbody tr')], place = rows.findIndex((r) => r.className === 'me') + 1;
        if (rows.length !== E.length) bug('results incomplete', `${rows.length} of ${E.length}`);
        if (/NaN|undefined|Infinity|:-/.test(g.screens.el.results.textContent)) bug('text on results', g.screens.el.results.textContent.slice(0, 200));
        if (place !== 1 + E.filter((e) => e.car.index && e.finish !== null && e.finish < E[0].finish).length) bug('wrong place in results', String(place));
        if (rnd() < 0.3) { press('.results', 'Race again'); for (let i = 0; i < 200 && g.mode !== 'countdown'; i++) await wait(10); for (let i = 0; i < 240; i++) g.frame(1 / 60); if (g.mode !== 'race' || g.race.time > 2) bug('race again broken', g.mode); g.act('pause'); press('.pause', 'Quit to menu'); }
        else press('.results', 'Main menu');
      } else { if (g.mode === 'race') g.act('pause'); press('.pause', 'Quit to menu'); }
      if (g.mode !== 'menu') bug('not back at the start page', g.mode);
      const m = g.renderer.info.memory;
      return { n, map, style, rules, found, resets: st.resets, places: st.places, byHand: st.byHand, time: g.world ? E[0].finish : null, best: E[0].laps.length ? Math.min(...E[0].laps) : null, ai: E.slice(1).flatMap((e) => e.laps), mem: [m.geometries, m.textures], dom: document.querySelectorAll('*').length };
    } catch (e) { bug('crash', String(e.stack || e).slice(0, 400)); try { g.toMenu(); } catch { /* next race tells */ } return { n, map, style, rules, found, resets: st.resets, places: st.places }; }
  };
}

(async () => {
  const all = [], t0 = Date.now(); let next = A;
  await Promise.all(Array.from({ length: W }, async (_, w) => {
    const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
    const p = await b.newPage({ viewport: { width: 480, height: 270 } }), noise = [];
    p.on('pageerror', (e) => noise.push(e.message)); p.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver Message/.test(m.text())) noise.push(m.text().slice(0, 300)); });
    await p.goto(`http://localhost:${process.env.PORT || 5173}/?manual`); await p.waitForFunction(() => window.game, null, { timeout: 90000 }); await p.evaluate(install);
    while (next < A + N) {
      const n = next++, r = await p.evaluate(([n, m, s]) => runRace(n, m, s), [n, MAPS[n % 4], process.env.STYLE || STYLES[Math.floor(n / 4) % STYLES.length]]);
      if (noise.length) r.found['page error'] = { n: noise.length, info: noise.splice(0).slice(0, 4) };
      r.page = w; all.push(r);
      if (all.length % 50 === 0) console.log(`${all.length} races, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
    }
    await b.close();
  }));
  const sum = {};
  // Graphics memory at the start page: the same map must not need more each time it comes round in one page.
  for (let w = 0; w < W; w++) for (const m of MAPS) { const R = all.filter((r) => r.page === w && r.map === m && r.mem).slice(1); if (R.length < 6) continue; const grown = R.at(-1).mem[1] - R[0].mem[1]; if (grown > 4) R.at(-1).found['graphics memory grows'] = { n: 1, info: [`${grown} textures more after ${R.length} races`] }; }
  for (const r of all) for (const [k, f] of Object.entries(r.found)) { const s = (sum[k] ??= { races: 0, n: 0, eg: [] }); s.races++; s.n += f.n; if (s.eg.length < 6) s.eg.push(`#${r.n} ${r.map} ${r.style}: ${f.info[0]}`); }
  console.log(`\n${all.length} races, ${all.reduce((a, r) => a + r.rules.laps, 0)} laps each for up to six cars, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  for (const m of MAPS) { const R = all.filter((r) => r.map === m), ai = R.reduce((a, r) => a + r.resets.slice(1).reduce((x, y) => x + y, 0), 0); console.log(`  ${m}: ${R.length} races, ${R.filter((r) => r.time).length} finished by the bot, rivals put back ${ai} times in ${R.reduce((a, r) => a + r.rules.rivals * r.rules.laps, 0)} laps`); }
  for (const [k, s] of Object.entries(sum).sort((a, b) => b[1].races - a[1].races)) console.log(`\n${k}: in ${s.races} races, ${s.n} times\n   ${s.eg.join('\n   ')}`);
  if (process.env.OUT) writeFileSync(process.env.OUT, JSON.stringify(all));
  console.log(Object.keys(sum).length ? `\n${Object.keys(sum).length} kinds of findings` : '\nall good');
})();
