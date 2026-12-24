// Drawing cost of a preset on a phone-sized screen, as time per frame in the software renderer. Only useful to compare versions.
// PORT=5173 node tools/cost.cjs [preset] [outDir] [map]
const { chromium, devices } = require('playwright');
const [, , preset = 'low', out, map = 'canyon'] = process.argv;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  try {
    const p = await (await b.newContext(devices['iPhone 13 landscape'])).newPage();
    p.on('console', (m) => { if (m.type() === 'error') console.log(m.text().slice(0, 900)); });
    p.on('pageerror', (e) => { console.log('page error', e.stack || e.message); process.exit(1); });
    await p.goto(`http://localhost:${process.env.PORT || 5173}/?manual`); await p.waitForFunction(() => window.game, null, { timeout: 90000 });
    await p.evaluate((m) => { game.rules = { ...game.rules, map: m }; game.loadMap(m); game.crew(game.soloField()); }, map);
    let sum = 0;
    for (const f of [0.03, 0.2, 0.33, 0.58, 0.8]) {
      const r = await p.evaluate(([preset, f]) => {
        const g = game, { track, terrain } = g.world, gl = g.renderer.getContext(), R = g.renderer, draw = g.pipeline.render;
        g.setQuality(preset); g.startRace(); g.screens.show(null);
        g.cars.forEach((c, i) => { const s = f * track.length + [0, 9, 17, -9, 26, 36][i]; c.place(track, terrain, s, track.line[track.index(s)] + [0, 3, -3, 2, 2, -2][i]); c.vel.set(c.fx * 30, 0, c.fz * 30); });
        g.race.start(g.cars); g.chase.snap(g.cars[0]); g.setMode('demo'); g.pipeline.render = () => {}; for (let i = 0; i < 60; i++) g.frame(1 / 60); g.setMode('race'); g.hud.clear();
        g.pipeline.render = draw; const px = new Uint8Array(4), done = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
        g.present(0); done();
        const ts = []; for (let i = 0; i < 7; i++) { R.info.reset(); const t = performance.now(); g.present(0); done(); ts.push(performance.now() - t); }
        return { ms: ts.sort((a, b) => a - b)[3], calls: R.info.render.calls, tris: R.info.render.triangles, size: `${g.pipeline.w}x${g.pipeline.h}` };
      }, [preset, f]);
      sum += r.ms; console.log(f, r.ms.toFixed(0) + ' ms', r.calls + ' calls', (r.tris / 1000).toFixed(0) + 'k triangles', r.size);
      if (out) await p.screenshot({ path: `${out}/${preset}_${f}.png` });
    }
    console.log('mean', (sum / 5).toFixed(0), 'ms');
  } finally { await b.close(); }
})();
