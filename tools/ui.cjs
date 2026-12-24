// Drives the interface with real input: node tools/ui.cjs <outDir> [lab|touch|presets]. Needs PORT of a running dev server.
const { chromium, devices } = require('playwright');
const [, , out = 'docs/shots', only = 'lab,touch,presets'] = process.argv;
const url = `http://localhost:${process.env.PORT || 5173}/?manual`;
let bad = 0;
const ok = (name, v, extra = '') => { if (!v) bad++; console.log(v ? 'ok  ' : 'FAIL', name, extra); };
const args = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
async function open(b, opts) {
  const c = await b.newContext(opts), p = await c.newPage();
  p.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver Message/.test(m.text())) ok('console', false, m.text().slice(0, 500)); });
  p.on('pageerror', (e) => ok('page', false, e.message));
  await p.goto(url); await p.waitForFunction(() => window.game, null, { timeout: 90000 });
  return p;
}
const frames = (p, n, draw = false) => p.evaluate(([n, draw]) => { const g = game, r = g.pipeline.render; if (!draw) g.pipeline.render = () => {}; for (let i = 0; i < n - 1; i++) g.frame(1 / 60); g.pipeline.render = r; g.frame(1 / 60); }, [n, draw]);
const tests = {
  async lab(b) {
    const p = await open(b, { viewport: { width: 1120, height: 630 } });
    await p.evaluate(() => game.setQuality('medium'));
    await p.click('text=Start race'); await frames(p, 300);
    await p.keyboard.press('g');
    ok('G opens the lab', await p.isVisible('.lab'));
    ok('11 switches', (await p.locator('.tog').count()) === 11);
    for (const n of await p.locator('.tog').allTextContents()) {
      const t = p.locator('.tog', { hasText: n }), was = await t.getAttribute('aria-checked');
      await t.click(); const now = await t.getAttribute('aria-checked'); await t.click();
      if (was === now) ok(`toggle ${n}`, false);
    }
    await p.click('text=All off'); ok('All off', await p.evaluate(() => Object.values(game.tech).every((v) => !v))); await frames(p, 1);
    await p.screenshot({ path: out + '/lab_off.png' });
    await p.click('text=All on'); ok('All on', await p.evaluate(() => Object.values(game.tech).every((v) => v))); await frames(p, 1);
    await p.screenshot({ path: out + '/lab_on.png' });
    await p.click('.lab >> text=Low'); await frames(p, 1);
    ok('Low locks AO and planar', (await p.locator('.tog[disabled]').count()) === 2);
    await p.click('.lab >> text=Medium');
    await p.keyboard.press('g'); ok('G closes the lab', !(await p.isVisible('.lab')));
    await p.keyboard.press('v'); ok('V starts the demo', await p.evaluate(() => game.mode === 'demo'));
    for (const [i, t] of [[1, 3.6], [2, 12.6], [3, 27.5], [4, 33.6]]) {
      await p.evaluate((t) => { const r = game.pipeline.render; game.pipeline.render = () => {}; while (game.demoTime < t) game.frame(1 / 60); game.pipeline.render = r; game.frame(1 / 60); }, t);
      console.log('    demo', t, await p.locator('.demo-name').innerText().then((s) => s.replace(/\s+/g, ' ')));
      await p.screenshot({ path: `${out}/demo${i}.png` });
    }
    await p.keyboard.press('v'); ok('V leaves the demo', await p.evaluate(() => game.mode === 'menu'));
    // A gamepad: right trigger drives, stick steers, Start pauses.
    await p.evaluate(() => { window.pad = { connected: true, axes: [0, 0], buttons: Array.from({ length: 17 }, () => ({ value: 0, pressed: false })) }; navigator.getGamepads = () => [pad]; game.startRace(); pad.buttons[7] = { value: 1, pressed: true }; });
    await frames(p, 330);
    ok('gamepad drives', await p.evaluate(() => { pad.axes[0] = 0.6; game.frame(1 / 60); return game.cars[0].speed > 5 && game.cars[0].controls.steer > 0.4; }), String(await p.evaluate(() => game.cars[0].speed.toFixed(1) + ' m/s')));
    await p.evaluate(() => { pad.buttons[9] = { value: 1, pressed: true }; }); await frames(p, 1);
    ok('gamepad pauses', await p.isVisible('text=Resume'));
    await p.screenshot({ path: out + '/pause.png' });
  },
  async touch(b) {
    const { deviceScaleFactor, ...ph } = devices['iPhone 13 landscape'];
    const p = await open(b, { ...ph, deviceScaleFactor: 2 });
    await p.evaluate(() => game.setQuality('low')); await frames(p, 2);
    await p.screenshot({ path: out + '/phone_menu.png' });
    await p.tap('text=Start race'); await frames(p, 330);
    ok('touch accelerates by itself', await p.evaluate(() => game.cars[0].speed > 5));
    const s = await p.locator('.stick').boundingBox(), d = await p.locator('.t-drift').boundingBox(), c = await p.context().newCDPSession(p);
    const pt = (x, y, id) => ({ x, y, id });
    await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [pt(s.x + s.width * 0.85, s.y + s.height / 2, 1), pt(d.x + d.width / 2, d.y + d.height / 2, 2)] });
    await frames(p, 20);
    ok('stick and Drift together', await p.evaluate(() => game.cars[0].controls.steer > 0.5 && game.cars[0].controls.drift));
    await p.screenshot({ path: out + '/phone_race.png' });
    await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await frames(p, 2);
    ok('release', await p.evaluate(() => game.input.touch.steer === 0 && !game.input.touch.drift));
    await p.tap('.t-pause'); ok('touch pause', await p.isVisible('text=Resume'));
    await p.setViewportSize({ width: 390, height: 844 }); await p.tap('text=Resume'); await frames(p, 2);
    await p.screenshot({ path: out + '/phone_portrait.png' });
  },
  async presets(b) {
    const p = await open(b, { viewport: { width: 960, height: 540 } });
    for (const q of ['low', 'medium', 'high']) {
      const r = await p.evaluate((q) => {
        game.setQuality(q); game.startRace(); game.screens.show(null);
        const R = game.renderer; R.info.autoReset = false; const draw = game.pipeline.render.bind(game.pipeline); game.pipeline.render = () => {};
        for (let i = 0; i < 400; i++) game.frame(1 / 60);
        let calls = 0, tris = 0;
        for (let k = 0; k < 6; k++) { for (let i = 0; i < 30; i++) game.frame(1 / 60); R.info.reset(); game.pipeline.render = draw; game.frame(1 / 60); game.pipeline.render = () => {}; calls = Math.max(calls, R.info.render.calls); tris = Math.max(tris, R.info.render.triangles); }
        game.pipeline.render = draw; game.frame(1 / 60);
        const c = R.domElement; return `${c.width}x${c.height} peak draw calls ${calls}, triangles ${(tris / 1000).toFixed(0)}k, textures ${R.info.memory.textures}`;
      }, q);
      console.log('    ', q, r);
      await p.screenshot({ path: `${out}/preset_${q}.png` });
    }
  },
};
(async () => {
  for (const t of only.split(',')) { const b = await chromium.launch({ args }); try { await tests[t](b); } catch (e) { ok(t, false, e.message.slice(0, 600)); } finally { await b.close(); } }
  console.log(bad ? `${bad} problems` : 'all good');
})();
