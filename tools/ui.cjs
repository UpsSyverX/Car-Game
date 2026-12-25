// Drives the interface with real input: node tools/ui.cjs <outDir> [lab|touch|zoom|presets]. Needs PORT of a running dev server.
const { chromium, devices } = require('playwright');
const [, , out = 'shots', only = 'lab,touch,zoom,presets'] = process.argv;
const url = `http://localhost:${process.env.PORT || 5173}/?manual&lab`;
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
    await p.click('.menu .btn.main'); await p.click('.go .btn'); await frames(p, 300);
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
    await p.waitForTimeout(1000); ok('GO is gone', await p.evaluate(() => getComputedStyle(document.querySelector('.count')).opacity === '0'));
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
    const { deviceScaleFactor, viewport, screen, ...ph } = devices['iPhone 13'];
    const pt = (x, y, id) => ({ x, y, id });
    // Sideways with browser bars, then upright: there the game must lie on its side and steer along the long edge.
    for (const [name, w, h] of [['wide', 750, 330], ['safari', 728, 243], ['upright', 390, 664]]) {
      const p = await open(b, { ...ph, viewport: { width: w, height: h }, deviceScaleFactor: 2 }), up = h > w;
      await p.evaluate(() => game.setQuality('low')); await frames(p, 2);
      ok(name + ': no sound before a tap', await p.evaluate(() => !game.audio.running));
      await p.screenshot({ path: `${out}/phone_${name}_menu.png` });
      await p.tap('.menu .btn.main'); await p.tap('.go .btn'); await p.waitForTimeout(150);
      ok(name + ': sound runs after the tap', await p.evaluate(() => game.audio.running));
      ok(name + ': on its side', (await p.evaluate(() => document.querySelector('#app').classList.contains('turned'))) === up);
      ok(name + ': canvas fills the long side', await p.evaluate(() => Math.abs(game.chase.camera.aspect - Math.max(innerWidth, innerHeight) / Math.min(innerWidth, innerHeight)) < 0.01));
      await frames(p, 330);
      const gone = () => game.mode === 'race' && !document.querySelector('.count').getAnimations().length && getComputedStyle(document.querySelector('.count')).opacity === '0';
      ok(name + ': GO is gone', await p.waitForFunction(gone, null, { timeout: 6000 }).then(() => true, () => false));
      const c = await p.context().newCDPSession(p), touch = (type, touchPoints) => c.send('Input.dispatchTouchEvent', { type, touchPoints });
      const d = await p.locator('.t-drift').boundingBox(), D = pt(d.x + d.width / 2, d.y + d.height / 2, 2);
      // The round stick also drives: up is gas, down brakes and then reverses. [right, down] in the driver's view.
      const o = await p.evaluate(() => { const a = document.querySelector('.stick').getBoundingClientRect(); window.stickAt = [a.left, a.top].join(); return [a.left + a.width / 2, a.top + a.height / 2]; }), P = (x, y) => (up ? pt(o[0] - y, o[1] + x, 1) : pt(o[0] + x, o[1] + y, 1));
      // Browsers hand over finger moves with the next frame.
      const settle = () => p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r()))));
      const read = () => p.evaluate(() => { const c = game.cars[0].controls; return { steer: c.steer, gas: c.throttle, brake: c.brake, drift: c.drift, v: game.cars[0].forward }; });
      const hold = async (x, y, n = 3) => { await touch('touchMove', [P(x, y)]); await settle(); await frames(p, n); return read(); };
      await touch('touchStart', [P(0, 0)]);
      let r = await hold(0, -50, 90); ok(name + ': round, up = gas', r.gas === 1 && r.brake === 0 && Math.abs(r.steer) < 0.1 && r.v > 15, r.v.toFixed(0) + ' m/s');
      ok(name + ': the stick stays where it is', await p.evaluate(() => { const a = document.querySelector('.stick').getBoundingClientRect(); return [a.left, a.top].join() === window.stickAt; }));
      if (!up) { r = await hold(0, -h * 0.5); ok(name + ': far above it is still gas', r.gas === 1 && r.brake === 0); r = await hold(0, 4); ok(name + ': no brake before the middle', r.brake === 0); }
      r = await hold(40, -40); ok(name + ': round, up right = gas and right', r.gas > 0.9 && r.steer > 0.5);
      await p.screenshot({ path: `${out}/phone_${name}_race.png` });
      r = await hold(-50, 0); ok(name + ': round, left = left with some gas', r.steer < -0.8 && r.gas > 0.4);
      r = await hold(0, 36, 5); ok(name + ': round, down = brake', r.brake === 1 && r.gas === 0);
      r = await hold(0, 36, 260); ok(name + ': round, still down = reverse', r.v < -2, r.v.toFixed(1) + ' m/s');
      await touch('touchEnd', []); await frames(p, 2); r = await read(); ok(name + ': release', !r.steer && !r.gas && !r.brake);
      await p.tap('.t-pause'); await p.tap('.pause >> text=Settings'); await p.tap('text=Slider, auto gas >> visible=true'); await p.tap('text=Back >> visible=true'); await p.tap('text=Resume'); await frames(p, 60);
      ok(name + ': slider picked and saved', await p.evaluate(() => game.input.touch.mode === 'slider' && localStorage.getItem('scrapdash.stick') === 'slider'));
      ok(name + ': slider accelerates by itself', (await read()).gas === 1);
      await touch('touchStart', [P(0, 0)]); await touch('touchStart', [P(0, 0), D]); await touch('touchMove', [P(50, 0), D]); await settle(); await frames(p, 6); r = await read();
      ok(name + ': slider steers right while drifting', r.steer > 0.6 && r.drift);
      await touch('touchEnd', []); await frames(p, 2);
      const boxes = await p.evaluate(() => [...document.querySelectorAll('.touch button, .hud-pos, .hud-lap, .hud-time, .hud-speed, .stick')].map((e) => { const r = e.getBoundingClientRect(); return [e.className, r.left, r.top, r.right, r.bottom]; }));
      const hit = []; boxes.forEach((a, i) => boxes.slice(i + 1).forEach((q) => { if (a[1] < q[3] - 1 && q[1] < a[3] - 1 && a[2] < q[4] - 1 && q[2] < a[4] - 1) hit.push(a[0] + ' / ' + q[0]); }));
      ok(name + ': nothing overlaps', !hit.length, hit.join(', '));
      ok(name + ': all on screen', boxes.every((a) => a[1] >= 0 && a[2] >= 0 && a[3] <= w && a[4] <= h));
      await p.tap('.t-pause'); ok(name + ': pause', await p.isVisible('text=Resume')); await frames(p, 1);
      await p.screenshot({ path: `${out}/phone_${name}_pause.png` });
      await p.tap('.pause >> text=Settings'); await p.tap('text=Graphics Lab >> visible=true'); await frames(p, 1);
      await p.screenshot({ path: `${out}/phone_${name}_lab.png` });
      await p.context().close();
    }
  },
  // Safari zooms and shifts the page by itself; the game must stay on the visible part and fill it.
  async zoom(b) {
    const { deviceScaleFactor, viewport, screen, ...ph } = devices['iPhone 13'];
    for (const [name, w, h] of [['wide', 874, 292], ['upright', 402, 698]]) {
      const p = await open(b, { ...ph, viewport: { width: w, height: h }, deviceScaleFactor: 1 }), c = await p.context().newCDPSession(p);
      // Safari ignores the zoom limits a page asks for; make this browser ignore them too.
      await p.evaluate(() => { document.querySelector('meta[name=viewport]').content = 'width=device-width, initial-scale=1, viewport-fit=cover'; game.setQuality('low'); game.startRace(); });
      const fits = async (what) => { await frames(p, 20); const r = await p.evaluate(() => { const a = document.querySelector('#app').getBoundingClientRect(), v = visualViewport; return { d: Math.max(Math.abs(a.left - v.offsetLeft), Math.abs(a.top - v.offsetTop), Math.abs(a.right - v.offsetLeft - v.width), Math.abs(a.bottom - v.offsetTop - v.height)), s: v.scale, w: a.width, h: a.height }; }); ok(`${name}: fills the screen ${what}`, r.d < 2 && (what !== 'zoomed in' || r.s > 1.2), `off by ${r.d.toFixed(1)} px at zoom ${r.s.toFixed(2)}, ${r.w.toFixed(0)}x${r.h.toFixed(0)}`); };
      await fits('at first');
      await c.send('Emulation.setPageScaleFactor', { pageScaleFactor: 1.25 }); await p.waitForTimeout(200); await fits('zoomed in');
      await c.send('Emulation.setPageScaleFactor', { pageScaleFactor: 1 }); await p.waitForTimeout(200); await fits('zoomed back');
      await p.evaluate(() => { window.addEventListener('resize', (e) => e.stopImmediatePropagation(), true); }); await p.setViewportSize({ width: h, height: w }); await p.waitForTimeout(200); await fits('turned without notice');
      await p.context().close();
    }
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
