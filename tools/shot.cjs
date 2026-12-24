// Deterministic screenshots: node tools/shot.cjs <outDir> <[map@]scene[,scene]> [tech=all|none|id,id] [preset] [WxH]
const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const [, , out = 'shots', scenes = 'start', tech = 'all', preset = 'high', size = '1280x720'] = process.argv;
const [w, h] = size.split('x').map(Number);
(async () => {
  const port = Number(process.env.PORT) || 5200 + Math.floor(Math.random() * 500); // PORT: use a server that is already running
  const srv = process.env.PORT ? null : spawn('node_modules/.bin/vite', ['--port', String(port), '--strictPort'], { stdio: 'ignore' });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  let bad = 0;
  try {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    p.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver Message/.test(m.text())) { bad++; console.log('[' + m.type() + ']', m.text().slice(0, 1500)); } });
    p.on('pageerror', (e) => { bad++; console.log('[pageerror]', e.stack || e.message); });
    for (let i = 0; i < 40; i++) { try { await p.goto(`http://localhost:${port}/?manual`); break; } catch { await new Promise((r) => setTimeout(r, 250)); } }
    await p.waitForFunction(() => window.game, null, { timeout: 90000 });
    for (const name of scenes.split(',')) {
      for (const set of tech.split('/')) {
        const t0 = Date.now();
        const info = await p.evaluate(async ([name, set, preset]) => {
          const g = window.game;
          g.setQuality(preset);
          for (const k in g.tech) g.tech[k] = set === 'all' || set.split(',').includes(k) || (set[0] === '-' && !set.slice(1).split(',').includes(k));
          g.lab.sync();
          const run = (secs) => { for (let i = 0; i < secs * 60; i++) { for (let k = 0; k < 2; k++) { g.uTime.value += 1 / 120; g.step(1 / 120); } const c = g.chase; c.chase(g.cars[0], g.cars[0].pos, g.uTime.value, 1 / 60); g.views.forEach((v) => v.update(1 / 60)); g.effects.update(g.cars, c.camera.position, 1 / 60); g.flames.update(1 / 60); } };
          const auto = (secs) => { g.setMode('demo'); g.demoName.hidden = true; run(secs); g.setMode('race'); };
          if (window.chaseFn) g.chase.chase = window.chaseFn;
          Math.random = (() => { let a = 7; return () => ((a = (a * 16807) % 2147483647) - 1) / 2147483646; })();
          g.uTime.value = 100;
          const at = name.split('@'), [kind, a, ...rest] = at.at(-1).split(':');
          if (at.length > 1) { g.rules = { ...g.rules, map: at[0] }; g.loadMap(at[0]); g.crew(g.soloField()); }
          if (kind === 'menu') { g.toMenu(); }
          else { g.startRace(); g.screens.show(null); }
          if (kind === 'grid') run(0.4);
          if (kind === 'go') auto(Number(a));            // autopilot from the grid for a seconds
          if (kind === 'at') {                            // drop the pack at lap fraction a, drive on
            const { track, terrain } = g.world, s = Number(a) * track.length;
            g.cars.forEach((c, i) => { const d = i ? s + [9, 17, -9, 26, 36][i - 1] : s; c.place(track, terrain, d, track.line[track.index(d)] + (i ? [3, -3, 2, 2, -2][i - 1] : 0)); const v = 30; c.vel.set(c.fx * v, 0, c.fz * v); });
            g.race.start(g.cars); g.chase.snap(g.cars[0]); auto(Number(rest[0] ?? 1.2));
            if (rest.includes('nitro')) { g.cars.slice(0, 3).forEach((c) => { c.nitro = 1; }); for (let i = 0; i < 40; i++) { g.cars.slice(0, 3).forEach((c) => { c.boosting = true; }); g.effects.update(g.cars, g.chase.camera.position, 1 / 60); g.flames.update(1 / 60); } g.drivers.forEach((d) => { d.nitroHold = 9; }); }
            if (rest.includes('drift')) { g.setMode('race'); for (let i = 0; i < 70; i++) { Object.assign(g.input.touch, { active: true, steer: Number(rest[rest.indexOf('drift') + 1] ?? 1), drift: true }); g.uTime.value += 1 / 60; g.step(1 / 120); g.step(1 / 120); g.chase.chase(g.cars[0], g.cars[0].pos, 0, 1 / 60); g.effects.update(g.cars, g.chase.camera.position, 1 / 60); } g.input.touch.active = false; }
            const o = rest.find((x) => x.startsWith('cam=')); // cam=yaw/dist/height close-up of the car
            if (o) { const [y, d, hh] = o.slice(4).split('/').map(Number), c = g.cars[0], cam = g.chase.camera; g.freeze = () => { cam.fov = 42; cam.updateProjectionMatrix(); cam.position.set(c.pos.x + Math.sin(c.yaw + y) * d, c.pos.y + hh, c.pos.z + Math.cos(c.yaw + y) * d); cam.up.set(0, 1, 0); cam.lookAt(c.pos.x, c.pos.y + 0.9, c.pos.z); }; }
            else g.freeze = null;
          }
          window.chaseFn ??= g.chase.chase;
          g.chase.chase = kind === 'at' && g.freeze ? g.freeze : window.chaseFn;
          g.renderer.info.reset();
          g.present(1e-6);
          const gl = g.renderer.getContext(), px = new Uint8Array(4); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
          return { calls: g.renderer.info.render.calls, tris: g.renderer.info.render.triangles };
        }, [name, set, preset]);
        const file = `${out}/${name.replace('@', '_').replace(/[:=/]/g, '_')}${tech.includes('/') ? '_' + set.replace(/,/g, '+') : ''}.png`;
        await p.evaluate(() => { window.game.present(1e-6); });
        await p.screenshot({ path: file, timeout: 120000 });
        console.log(file, JSON.stringify(info), ((Date.now() - t0) / 1000).toFixed(1) + 's');
      }
    }
  } finally { await b.close(); srv?.kill(); }
  console.log(bad ? `${bad} console problems` : 'console clean');
})();
