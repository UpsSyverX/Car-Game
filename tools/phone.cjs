// What a phone really shows, at full pixel density: PORT=5173 node tools/phone.cjs <outDir> <preset> <map:lapFraction,...>
const { chromium } = require('playwright');
const [, , out = 'shots', preset = 'low', list = 'canyon:0.03'] = process.argv;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await (await b.newContext({ viewport: { width: 874, height: 402 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true })).newPage();
  p.on('pageerror', (e) => console.log('page error', e.message)); p.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver/.test(m.text())) console.log(m.text().slice(0, 700)); });
  try {
    await p.goto(`http://localhost:${process.env.PORT || 5173}/?manual`); await p.waitForFunction(() => window.game, null, { timeout: 90000 });
    for (const item of list.split(',')) {
      const [map, f] = item.split(':');
      console.log(item, await p.evaluate(([map, f, preset]) => {
        const g = game, R = g.renderer, gl = R.getContext(), px = new Uint8Array(4); Math.random = (() => { let a = 7; return () => ((a = (a * 16807) % 2147483647) - 1) / 2147483646; })(); g.uTime.value = 100;
        g.setQuality(preset); g.rules = { ...g.rules, map }; g.startRace();
        const { track, terrain } = g.world; g.pipeline.R ??= g.pipeline.render; g.pipeline.render = () => {};
        g.cars.forEach((c, i) => { const s = f * track.length + [0, 9, 17, -9, 26, 36][i]; c.place(track, terrain, s, track.line[track.index(s)] + [0, 3, -3, 2, 2, -2][i]); c.vel.set(c.fx * 30, 0, c.fz * 30); });
        g.race.start(g.cars); g.chase.snap(g.cars[0]); g.setMode('demo'); for (let i = 0; i < 60; i++) g.frame(1 / 60); g.setMode('race'); g.hud.clear(); for (let i = 0; i < 6; i++) g.world.updateLods(g.chase.camera);
        g.pipeline.render = g.pipeline.R; R.info.reset(); g.present(0); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); const t = performance.now(); g.present(0); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
        return `${g.pipeline.w}x${g.pipeline.h} on ${R.domElement.width}x${R.domElement.height}, ${(performance.now() - t).toFixed(0)} ms, ${(R.info.render.triangles / 2000).toFixed(0)}k triangles, ${R.info.render.calls / 2} calls`;
      }, [map, Number(f), preset]));
      await p.screenshot({ path: `${out}/${preset}_${map}_${f}.png` });
    }
  } finally { await b.close(); }
})();
