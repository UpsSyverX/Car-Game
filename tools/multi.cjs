// A group race between three browsers over the relay: npm run build && node tools/multi.cjs [outDir]
const { chromium, devices } = require('playwright');
const { spawn } = require('node:child_process');
const out = process.argv[2] || 'shots', port = 8123;
let bad = 0;
const ok = (name, v, extra = '') => { if (!v) bad++; console.log(v ? 'ok  ' : 'FAIL', name, extra); };
(async () => {
  const srv = spawn('node', ['server/serve.mjs'], { env: { ...process.env, PORT: String(port) }, stdio: 'ignore' });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows'] });
  const open = async (name, hash = '', opts = { viewport: { width: 900, height: 560 } }) => {
    const p = await (await b.newContext(opts)).newPage();
    p.on('pageerror', (e) => ok(name + ' page error', false, e.message)); p.on('console', (m) => { if (m.type() === 'error') ok(name + ' console', false, m.text().slice(0, 300)); });
    for (let i = 0; i < 30; i++) try { await p.goto(`http://localhost:${port}/?manual${hash}`); break; } catch { await new Promise((r) => setTimeout(r, 200)); }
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
    await B.tap('text=Play with friends'); await B.waitForSelector('text=Anna\'s group', { timeout: 8000 }); ok('B sees the open group', true);
    await B.tap('text=Anna\'s group'); await B.waitForSelector('.code', { timeout: 8000 });
    const C = await open('C', '#room-' + code); await C.waitForSelector('.players li:nth-child(3)', { timeout: 12000 });
    ok('C joined through the link', (await C.textContent('.code')) === code);
    await A.waitForSelector('.players li:nth-child(3)');
    ok('names are plain text', (await A.locator('.players').innerText()).includes('Ben <b>'));
    const flags = await A.evaluate(() => game.group.players.map((p) => p.flag)); ok('everyone has another flag', new Set(flags).size === 3, flags.join());
    ok('only the leader can start', (await A.isVisible('text=Start race')) && !(await B.isVisible('text=Start race')) && !(await C.isVisible('text=Start race')));
    await A.click('.panel.wide .map:has-text("Frost Pass")'); await A.click('[aria-label=Laps] >> visible=true >> text="1"'); await A.click('[aria-label="Top speed"] >> visible=true >> text=240'); await A.click('[aria-label="Computer rivals"] >> visible=true >> text="2"');
    await B.waitForFunction(() => { const r = game.group.rules; return r.map === 'snow' && r.laps === 1 && r.top === 240 && r.rivals === 2; }, null, { timeout: 5000 }); ok('settings reach the others', true);
    await shot(A, 'leader'); await shot(B, 'phone');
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
    const pos = await Promise.all([A, B, C].map((p) => p.evaluate(() => game.race.position(game.cars[0])))); const gaps = await A.evaluate(() => { const d = game.race.entries.map((e) => e.dist).sort((x, y) => x - y); return Math.min(...d.slice(1).map((v, i) => v - d[i])); }); ok('places differ', new Set(pos).size === 3 || gaps < 3, pos.join() + `, closest pair ${gaps.toFixed(1)} m`);
    await shot(A, 'race'); await shot(B, 'race_phone');
    await A.keyboard.press('Escape'); await new Promise((r) => setTimeout(r, 300)); ok('pause does not stop the others', await A.isVisible('text=Race goes on') && !(await A.isVisible('text=Restart race')));
    // The leader walks out: the next one must take over the computer cars.
    await A.close(); await B.waitForFunction(() => game.group.leads, null, { timeout: 5000 }); ok('B leads after A left', true);
    const before = await B.evaluate(() => game.race.entries.find((e) => game.racers[e.car.index].id === 'ai0').dist); await new Promise((r) => setTimeout(r, 3000));
    const after = await C.evaluate(() => game.race.entries.find((e) => game.racers[e.car.index].id === 'ai0').dist); ok('computer cars drive on', after > before + 40, `${(after - before).toFixed(0)} m in 3 s`);
    await Promise.all([B, C].map((p) => p.waitForFunction(() => !game.screens.el.results.hidden, null, { timeout: 80000 })));
    await C.waitForFunction(() => game.race.entries.filter((e) => e.finish !== null).length >= 4, null, { timeout: 30000 }).catch(() => {}); await new Promise((r) => setTimeout(r, 700));
    const table = await Promise.all([B, C].map((p) => p.evaluate(() => [...document.querySelectorAll('.results tbody tr')].map((r) => r.children[3].textContent).join(' ')))); ok('both see the same times', table[0] === table[1], table[0]);
    await shot(C, 'results');
    await B.tap('text=Back to group'); await C.click('text=Back to group'); await B.waitForSelector('text=Start race', { timeout: 5000 }); ok('back in the group, B can start the next race', true);
    await C.click('text=Leave group'); await B.waitForFunction(() => game.group.players.length === 1); ok('leaving is seen', true);
  } catch (e) { ok('test ran to the end', false, e.message.slice(0, 700)); } finally { await b.close(); srv.kill(); }
  console.log(bad ? `${bad} problems` : 'all good');
})();
