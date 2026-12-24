// What one frame costs, on a phone-sized page: code time, draw calls, vertices per pass, and the slowest functions.
// PORT=5173 node tools/bench.cjs <map> [presets, comma separated] [profile]
const { chromium } = require('playwright');
const [map = 'canyon', presets = 'medium', profile] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await (await b.newContext({ viewport: { width: 728, height: 243 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true })).newPage();
  p.on('pageerror', (e) => console.log('ERROR', e.message));
  await p.addInitScript(() => {
    const P = WebGL2RenderingContext.prototype; window.gl = { on: false, dry: false, verts: 0, calls: 0, other: 0, pass: {}, now: 'screen' };
    for (const [f, n, i] of [['drawArrays', 2, -1], ['drawElements', 1, -1], ['drawArraysInstanced', 2, 3], ['drawElementsInstanced', 1, 4]]) {
      const o = P[f]; P[f] = function (...a) { const g = window.gl; if (g.on) { const k = (g.pass[g.now] ??= { calls: 0, verts: 0 }); k.calls++; k.verts += a[n] * (i < 0 ? 1 : a[i]); } if (!g.dry) return o.apply(this, a); };
    }
    let id = 0; const fb = P.bindFramebuffer; P.bindFramebuffer = function (t, x) { if (x) x.nr ??= ++id; window.gl.now = x ? 'target ' + x.nr : 'screen'; return fb.call(this, t, x); };
  });
  await p.goto(`http://localhost:${process.env.PORT || 5173}/?manual`);
  await p.waitForFunction(() => window.game, null, { timeout: 90000 });
  const cdp = await p.context().newCDPSession(p);
  for (const q of presets.split(',')) {
    const r = await p.evaluate(([q, map]) => {
      const g = game; g.setQuality(q); g.rules = { ...g.rules, map }; g.startRace(); g.setMode('race');
      gl.dry = true;
      const drive = (n) => { for (let i = 0; i < n; i++) { g.frame(1 / 60); const c = g.cars[0]; } };
      const you = g.drivers[0]; g.input.read = (c) => { you.step(1 / 120, g.cars, g.race.time); };
      drive(300);
      const T = []; for (let i = 0; i < 600; i++) { const t = performance.now(); g.frame(1 / 60); T.push(performance.now() - t); }
      T.sort((a, b) => a - b);
      gl.on = true; gl.pass = {}; for (let i = 0; i < 20; i++) g.frame(1 / 60); gl.on = false;
      const s = Object.entries(gl.pass).filter((x) => x[1].verts > 20 * 300).map(([, v]) => `${Math.round(v.verts / 20000)}k in ${Math.round(v.calls / 20)} calls`).join(' + ');
      return { ms: (T.reduce((a, b) => a + b) / T.length).toFixed(2), worst: T[594].toFixed(2), s };
    }, [q, map]);
    console.log(`${map} ${q}: ${r.ms} ms code, ${r.worst} ms in the worst 1%, vertices ${r.s}`);
  }
  if (profile) {
    await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 200 }); await cdp.send('Profiler.start');
    await p.evaluate(() => { for (let i = 0; i < 900; i++) game.frame(1 / 60); });
    const { profile: f } = await cdp.send('Profiler.stop'), self = new Map(), byId = new Map(f.nodes.map((n) => [n.id, n]));
    f.samples.forEach((s) => { const n = byId.get(s).callFrame, k = `${n.functionName || '(anonymous)'} ${n.url.split('/').pop().split('?')[0]}:${n.lineNumber + 1}`; self.set(k, (self.get(k) || 0) + 1); });
    for (const [k, v] of [...self].sort((a, b) => b[1] - a[1]).slice(0, 28)) console.log(((v / f.samples.length) * 100).toFixed(1).padStart(5) + '% ' + k);
  }
  await b.close();
})();
