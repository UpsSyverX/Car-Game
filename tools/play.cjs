// Plays a whole race in the real game loop with real key events, from the menu to the results screen.
// MAP=snow (canyon, snow, jungle or circuit) chooses another track.
// node tools/play.cjs <outDir> [preset] [WxH] [drawEvery]
const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const [, , out = 'shots', preset = 'low', size = '480x270', every = '40'] = process.argv;
const [w, h] = size.split('x').map(Number);
(async () => {
  const port = Number(process.env.PORT) || 5200 + Math.floor(Math.random() * 500);
  const srv = process.env.PORT ? null : spawn('node_modules/.bin/vite', ['--port', String(port), '--strictPort'], { stdio: 'ignore' });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  let bad = 0, paused = false;
  try {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    p.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver Message/.test(m.text())) { bad++; console.log('[' + m.type() + ']', m.text().slice(0, 800)); } });
    p.on('pageerror', (e) => { bad++; console.log('[pageerror]', e.stack || e.message); });
    for (let i = 0; i < 40; i++) { try { await p.goto(`http://localhost:${port}/?manual`); break; } catch { await new Promise((r) => setTimeout(r, 250)); } }
    await p.waitForFunction(() => window.game, null, { timeout: 90000 });
    await p.evaluate((q) => window.game.setQuality(q), preset);
    if (process.env.MAP) await p.evaluate((m) => { game.setRules({ ...game.rules, map: m }); }, process.env.MAP); await p.waitForFunction(() => document.querySelector('.loading').hidden && game.world.def.id === game.rules.map, null, { timeout: 60000 });
    await p.click('.menu .btn.main'); await p.click('.go .btn');
    // The page steps its own frames at 60 Hz and draws one in `every`; keys go through the real input code.
    const t0 = Date.now(); let last = -99;
    for (;;) {
      const s = await p.evaluate(async (every) => {
        const g = window.game, held = (window.held ??= new Set()), queue = (window.queue ??= []);
        const key = (c, on) => { if (on !== held.has(c)) { on ? held.add(c) : held.delete(c); dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code: c })); } };
        window.draw ??= g.pipeline.render.bind(g.pipeline);
        const end = performance.now() + 700;
        while (performance.now() < end && g.screens.el.results.hidden) {
          const n = (window.n = (window.n ?? 0) + 1);
          g.pipeline.render = n % every ? () => {} : window.draw;
          if (g.mode === 'race') {
            // A keyboard driver with a 130 ms reaction time: keys are fully on or off.
            const c = g.cars[0], t = g.world.track, s = c.track.s + 9 + c.speed * 0.42, P = t.at(s, t.line[t.index(s)] * 0.85);
            let e = Math.atan2(P.x - c.pos.x, P.z - c.pos.z) - c.yaw; e = Math.atan2(Math.sin(e), Math.cos(e)) - c.yawRate * 0.1;
            const limit = t.speed[t.index(c.track.s + 6 + c.speed * 0.25)], bend = Math.abs(t.curv[t.index(c.track.s + 14)]);
            queue.push({ KeyD: e < -0.05, KeyA: e > 0.05, KeyW: c.speed < limit, KeyS: c.speed > limit + 5, Space: bend > 0.014 && c.speed > 22 && Math.abs(e) > 0.2, ShiftLeft: limit > 58 && Math.abs(e) < 0.1 && (c.boosting || c.nitro > 0.3) });
            if (queue.length > 8) for (const [k, v] of Object.entries(queue.shift())) key(k, v);
          }
          g.frame(1 / 60);
        }
        const c = g.cars[0];
        return { mode: g.mode, v: c.speed, time: g.race.time, lap: g.race.entries[0].lap, pos: g.race.position(c), results: !g.screens.el.results.hidden };
      }, Number(every));
      if (s.time - last > 20) {
        last = s.time; console.log(`${s.mode} t=${s.time.toFixed(0)} lap ${s.lap} pos ${s.pos} ${(s.v * 3.6).toFixed(0)} km/h`);
        if (s.mode === 'race' && s.time > 5 && !paused) {
          paused = true;
          await p.keyboard.press('Escape');
          const a = await p.evaluate(() => { const g = window.game, t = g.race.time; for (let i = 0; i < 30; i++) g.frame(1 / 60); return [t, g.race.time, !g.screens.el.pause.hidden]; });
          console.log('pause: menu shown', a[2], ', clock held', a[0] === a[1]);
          await p.keyboard.press('Escape');
        }
      }
      if (s.results) { console.log('finished at', s.time.toFixed(1), 'position', s.pos); break; }
      if (Date.now() - t0 > 400000) throw new Error('timeout');
    }
    // Let the others finish too, so the table fills up.
    await p.evaluate(() => { game.pipeline.render = () => {}; for (let i = 0; i < 1500; i++) game.frame(1 / 60); game.pipeline.render = window.draw; game.frame(1 / 60); });
    await p.screenshot({ path: out + '/play_results.png' });
    console.log(await p.evaluate(() => document.querySelector('.screen.results').innerText));
    console.log('wall', ((Date.now() - t0) / 1000).toFixed(0) + 's');
    await p.click('text=Race again');
    await p.evaluate(() => { game.pipeline.render = () => {}; for (let i = 0; i < 300; i++) game.frame(1 / 60); });
    console.log('restart ->', await p.evaluate(() => window.game.mode + ' ' + window.game.race.time.toFixed(1)));
  } finally { await b.close(); srv?.kill(); }
  console.log(bad ? `${bad} console problems` : 'console clean');
})();
