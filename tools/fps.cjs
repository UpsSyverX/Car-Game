// Real-time frame rate of every preset on this machine: npm run build && node tools/fps.cjs [WxH] [seconds]
const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const [, , size = '1920x1080', secs = '7'] = process.argv, [w, h] = size.split('x').map(Number);
(async () => {
  const srv = spawn('node_modules/.bin/vite', ['preview', '--port', '4199', '--strictPort'], { stdio: 'ignore' });
  const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--enable-gpu'] });
  try {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    for (let i = 0; i < 40; i++) { try { await p.goto('http://localhost:4199/'); break; } catch { await new Promise((r) => setTimeout(r, 250)); } }
    await p.waitForFunction(() => window.game, null, { timeout: 90000 });
    console.log(await p.evaluate(() => { const g = game.renderer.getContext(), e = g.getExtension('WEBGL_debug_renderer_info'); return g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER); }));
    for (const q of ['low', 'medium', 'high', 'auto']) {
      console.log(q, await p.evaluate(async ([q, secs]) => {
        const g = game, raf = () => new Promise(requestAnimationFrame);
        g.setQuality(q); g.startDemo(); g.setMode('race'); g.race.time = 0;
        for (let i = 0; i < 3; i++) await raf();
        const t0 = performance.now(); let n = 0;
        while (performance.now() - t0 < secs * 1000) { await raf(); n++; }
        const fps = n / (performance.now() - t0) * 1000, draw = g.pipeline.render;
        g.pipeline.render = () => {};
        const c0 = performance.now(); for (let i = 0; i < 240; i++) g.frame(1 / 60); const cpu = (performance.now() - c0) / 240;
        g.pipeline.render = draw;
        return `${fps.toFixed(1)} fps, game logic ${cpu.toFixed(2)} ms per frame, now rendering ${g.pipeline.w}x${g.pipeline.h}` + (q === 'auto' ? `, auto settled on ${g.auto.preset} x${g.auto.scale.toFixed(2)}` : '');
      }, [q, Number(secs)]));
    }
  } finally { await b.close(); srv.kill(); }
})();
