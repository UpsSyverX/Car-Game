// A group race between three browsers: npm run build && node tools/multi.cjs [outDir] [relay|p2p|p2p-blocked]
// relay: over server/serve.mjs. p2p: directly over WebRTC, introduced by a small local Nostr relay.
// p2p-blocked: the same, but the second and third player never reach each other directly.
const { chromium, devices } = require('playwright');
const { spawn } = require('node:child_process');
const out = process.argv[2] || 'shots', p2p = /^p2p/.test(process.argv[3] || ''), blocked = process.argv[3] === 'p2p-blocked', port = blocked ? 8126 : p2p ? 8124 : 8123;
/** The few Nostr messages the game needs to find its friends. */
function meetingPoint(port) {
  const { WebSocketServer } = require('ws'), subs = new Map(), order = [], apart = (a, b) => blocked && order.indexOf(a) > 0 && order.indexOf(b) > 0 && a !== b, wss = new WebSocketServer({ port });
  const fits = (f, e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.since || e.created_at >= f.since) && Object.entries(f).every(([k, v]) => k[0] !== '#' || e.tags.some((t) => t[0] === k[1] && v.includes(t[1])));
  wss.on('connection', (ws) => { order.push(ws); subs.set(ws, new Map()); ws.on('close', () => subs.delete(ws)); ws.on('message', (raw) => {
    const [type, a, ...rest] = JSON.parse(raw);
    if (type === 'REQ') { subs.get(ws).set(a, rest); ws.send(JSON.stringify(['EOSE', a])); }
    if (type === 'CLOSE') subs.get(ws).delete(a);
    if (type === 'EVENT') { ws.send(JSON.stringify(['OK', a.id, true, ''])); for (const [to, list] of subs) if (!apart(ws, to)) for (const [id, fs] of list) if (fs.some((f) => fits(f, a))) to.send(JSON.stringify(['EVENT', id, a])); }
  }); });
  return wss;
}
let bad = 0;
const ok = (name, v, extra = '') => { if (!v) bad++; console.log(v ? 'ok  ' : 'FAIL', name, extra); };
(async () => {
  const srv = p2p ? spawn('node_modules/.bin/vite', ['preview', '--port', String(port), '--strictPort'], { stdio: 'ignore' }) : spawn('node', ['server/serve.mjs'], { env: { ...process.env, PORT: String(port) }, stdio: 'ignore' });
  const meet = p2p ? meetingPoint(port + 1000) : null, query = p2p ? '?manual&meet=ws://localhost:' + (port + 1000) : '?manual';
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows'] });
  const open = async (name, hash = '', opts = { viewport: { width: 900, height: 560 } }) => {
    const p = await (await b.newContext(opts)).newPage();
    p.on('pageerror', (e) => ok(name + ' page error', false, e.message)); p.on('console', (m) => { if (m.type() === 'error') ok(name + ' console', false, m.text().slice(0, 300)); });
    for (let i = 0; i < 30; i++) try { await p.goto(`http://localhost:${port}/${query}${hash}`); break; } catch { await new Promise((r) => setTimeout(r, 200)); }
    await p.waitForFunction(() => window.game, null, { timeout: 60000 });
    // Real time without drawing: software rendering would crawl.
    await p.evaluate(() => { game.setQuality('low'); window.draw = game.pipeline.render.bind(game.pipeline); game.pipeline.render = () => {}; let t = performance.now(); setInterval(() => { const n = performance.now(); game.frame((n - t) / 1000); t = n; }, 16); });
    return p;
  };
  const shot = async (p, n) => { await p.evaluate(() => { game.pipeline.render = draw; game.present(0); game.pipeline.render = () => {}; }); await p.screenshot({ path: `${out}/multi_${n}.png` }); };
  const drive = (p) => p.evaluate(() => { const d = game.drivers[0]; game.input.read = () => {}; const s = game.step.bind(game); game.step = (dt) => { if (game.mode === 'race') d2().step(dt, game.cars, game.race.time); s(dt); }; const d2 = () => game.drivers[0]; void d; });
  try {
    const [A, B] = await Promise.all([open('A'), open('B', '', { ...devices['iPhone 13 landscape'] })]);
    await A.fill('#driver-name', 'Anna', { force: true }).catch(() => {});
    await A.evaluate(() => game.setLook({ name: 'Anna', paint: 1, flag: 0 })); await B.evaluate(() => game.setLook({ name: 'Ben <b>', paint: 5, flag: 0 }));
    await A.click('text=Play with friends'); await A.click('text=New group'); await A.waitForSelector('.code', { timeout: 8000 });
    const code = await A.textContent('.code'), link = await A.inputValue('[aria-label="Link to this group"]');
    ok('group has a code and a link', /^[a-z0-9]{5}$/.test(code) && link.endsWith('#room-' + code), link);
    await B.tap('text=Play with friends'); if (p2p) { await B.waitForSelector('#group-code'); ok('groups are not listed in public', !(await B.isVisible('text=Open groups'))); await B.fill('#group-code', code.toUpperCase()); await B.tap('text="Join"'); }
    else { await B.waitForSelector('text=Anna\'s group', { timeout: 8000 }); ok('B sees the open group', true); await B.tap('text=Anna\'s group'); }
    await B.waitForSelector('.players li:nth-child(2)', { timeout: 30000 });
    const C = await open('C', '#room-' + code); await C.waitForSelector('.players li:nth-child(3)', { timeout: 30000 });
    ok('C joined through the link', (await C.textContent('.code')) === code);
    await A.waitForSelector('.players li:nth-child(3)');
    ok('names are plain text', (await A.locator('.players').innerText()).includes('Ben <b>'));
    if (blocked) await new Promise((r) => setTimeout(r, 3000));
    const flags = await A.evaluate(() => game.group.players.map((p) => p.flag)); ok('everyone has another flag', new Set(flags).size === 3, flags.join());
    ok('only the leader can start', (await A.isVisible('text=Start race')) && !(await B.isVisible('text=Start race')) && !(await C.isVisible('text=Start race')));
    await A.click('.map:has-text("Frost Pass") >> visible=true'); await A.click('[aria-label=Laps] >> visible=true >> text="1"'); await A.click('[aria-label="Top speed"] >> visible=true >> text=240'); await A.click('[aria-label="Computer rivals"] >> visible=true >> text="2"');
    await B.waitForFunction(() => { const r = game.group.rules; return r.map === 'snow' && r.laps === 1 && r.top === 240 && r.rivals === 2; }, null, { timeout: 5000 }); ok('settings reach the others', true);
    await shot(A, 'leader'); await shot(B, 'phone');
    ok('everyone sees three players', (await Promise.all([A, B, C].map((p) => p.locator('.players li').count()))).every((n) => n === 3));
    await Promise.all([A, B, C].map(drive));
    await A.click('text=Start race');
    await Promise.all([A, B, C].map((p) => p.waitForFunction(() => game.mode === 'race', null, { timeout: 40000 })));
    const field = await Promise.all([A, B, C].map((p) => p.evaluate(() => [game.world.def.id, game.cars.length, game.race.laps, Math.round(game.cars[0].top * 3.6), new Set(game.racers.map((r) => r.flag)).size].join()))); ok('same race everywhere', new Set(field).size === 1 && field[0] === 'snow,5,1,240,5', field[0]);
    await new Promise((r) => setTimeout(r, 9000));
    // Where does everybody think the others are, compared with where they are?
    const where = (p) => p.evaluate(() => Object.fromEntries(game.racers.map((r, i) => [r.kind === 'me' ? game.group.me.id : r.id, [game.cars[i].pos.x, game.cars[i].pos.z, game.cars[i].speed]])));
    const [a, c, bb] = await Promise.all([where(A), where(C), where(B)]), ids = await Promise.all([A, B, C].map((p) => p.evaluate(() => game.group.me.id)));
    const off = (x, y, id) => Math.hypot(x[id][0] - y[id][0], x[id][1] - y[id][1]);
    const errs = [off(a, bb, ids[0]), off(a, c, ids[2]), off(bb, c, ids[1]), off(a, bb, 'ai0'), off(a, c, 'ai1')]; ok('cars are where the others see them', Math.max(...errs) < 5, errs.map((e) => e.toFixed(1) + ' m').join(', ') + ' at ' + (a[ids[0]][2] * 3.6).toFixed(0) + ' km/h');
    // Something dropped by one must lie on everyone's road.
    const spot = await A.evaluate(() => { game.items.slots[0] = { item: 'trap', roll: 0, wait: 99 }; game.cars[0].spin = 0; game.act('item'); const h = game.items.hazards.find((x) => x.key.startsWith('me:') && x.who === game.group.me.id); return h && [h.x, h.z]; });
    const seen = await Promise.all([B, C].map((p) => p.waitForFunction((id) => game.group.players.some((q) => q.id === id && q.drops.length) && game.items.known.has(id + ':' + game.group.players.find((q) => q.id === id).drops[0].n), ids[0], { timeout: 6000 }).then(() => true, () => false))); ok('a trap lies on every road', !!spot && seen.every(Boolean), seen.join());
    const pos = await Promise.all([A, B, C].map((p) => p.evaluate(() => game.race.position(game.cars[0])))); const gaps = await A.evaluate(() => { const d = game.race.entries.map((e) => e.dist).sort((x, y) => x - y); return Math.min(...d.slice(1).map((v, i) => v - d[i])); }); ok('places differ', new Set(pos).size === 3 || gaps < 3, pos.join() + `, closest pair ${gaps.toFixed(1)} m`);
    await shot(A, 'race'); await shot(B, 'race_phone');
    await A.keyboard.press('Escape'); await new Promise((r) => setTimeout(r, 300)); ok('pause does not stop the others', await A.isVisible('text=Race goes on') && !(await A.isVisible('text=Restart race')));
    if (blocked) { console.log(bad ? `${bad} problems` : 'all good'); return; } // without the one in the middle the other two are apart
    // The leader walks out: the next one must take over the computer cars.
    await A.close(); await B.waitForFunction(() => game.group.leads, null, { timeout: 12000 }); ok('B leads after A left', true);
    const before = await B.evaluate(() => game.race.entries.find((e) => game.racers[e.car.index].id === 'ai0').dist); await new Promise((r) => setTimeout(r, 3000));
    const after = await C.evaluate(() => game.race.entries.find((e) => game.racers[e.car.index].id === 'ai0').dist); ok('computer cars drive on', after > before + 40, `${(after - before).toFixed(0)} m in 3 s`);
    await Promise.all([B, C].map((p) => p.waitForFunction(() => !game.screens.el.results.hidden, null, { timeout: 80000 })));
    await C.waitForFunction(() => game.race.entries.filter((e) => e.finish !== null).length >= 4, null, { timeout: 30000 }).catch(() => {}); await new Promise((r) => setTimeout(r, 1500));
    const table = await Promise.all([B, C].map((p) => p.evaluate(() => [...document.querySelectorAll('.results tbody tr')].map((r) => r.children[3].textContent).join(' ')))); ok('both see the same times', table[0] === table[1], table.join(' | '));
    await shot(C, 'results');
    await B.tap('text=Back to group'); await C.click('text=Back to group'); await B.waitForSelector('text=Start race', { timeout: 5000 }); ok('back in the group, B can start the next race', true);
    await C.click('text=Leave group'); await B.waitForFunction(() => game.group.players.length === 1); ok('leaving is seen', true);
  } catch (e) { ok('test ran to the end', false, e.message.slice(0, 700)); } finally { await b.close(); srv.kill(); meet?.close(); }
  console.log(bad ? `${bad} problems` : 'all good');
})();
