// Ads on every game site, with stand-ins for the sites' scripts: npm run pack for all sites first, see below.
// node tools/ads.cjs [site,...]    The Playgama script can be given for real: BRIDGE=path/to/playgama-bridge.js
const { chromium } = require('playwright'), http = require('node:http'), fs = require('node:fs'), path = require('node:path');
const root = path.join(__dirname, '../node_modules/.pack'), all = ['plain', 'crazygames', 'gamepix', 'playgama', 'y8', 'lagged', 'gamemonetize', 'gamedistribution'], list = process.argv[2] ? process.argv[2].split(',') : all;
// Each stand-in shows an "ad" for 1.5 s and keeps a log in window.log.
const AD = 'window.log=window.log||[];const ad=(a,b)=>{log.push("ad");a&&a();setTimeout(b,1500)};';
const FAKE = {
  crazygames: AD + 'window.CrazyGames={SDK:{init:async()=>log.push("init"),ad:{requestAd:(t,c)=>ad(c.adStarted,c.adFinished)},game:Object.fromEntries(["loadingStart","loadingStop","gameplayStart","gameplayStop"].map(k=>[k,()=>log.push(k)]))}}',
  gamepix: AD + 'window.GamePix={loading(){},loaded:async()=>log.push("loaded"),interstitialAd:()=>new Promise(r=>ad(0,()=>r({success:true})))}',
  y8: AD + 'window.y8={sdk:()=>({init:async(a,b)=>log.push("init "+a.appId+" "+b.gameId),showAd:async(o)=>ad(o.beforeAd,()=>{o.afterAd();o.adBreakDone({breakStatus:"viewed"})})})}',
  lagged: AD + 'window.LaggedAPI={init:(a,b)=>log.push("init "+a+" "+b),APIAds:{show:(f)=>ad(0,f)}}',
  gamemonetize: AD + 'const o=SDK_OPTIONS;log.push("init "+o.gameId);window.sdk={showBanner:()=>ad(()=>o.onEvent({name:"SDK_GAME_PAUSE"}),()=>o.onEvent({name:"SDK_GAME_START"}))};setTimeout(()=>o.onEvent({name:"SDK_READY"}),50)',
  gamedistribution: AD + 'const o=GD_OPTIONS;log.push("init "+o.gameId);window.gdsdk={showAd:async()=>ad(()=>o.onEvent({name:"SDK_GAME_PAUSE"}),()=>o.onEvent({name:"SDK_GAME_START"}))};setTimeout(()=>o.onEvent({name:"SDK_READY"}),50)',
  playgama: AD + 'let f;window.bridge={initialize:async()=>log.push("init"),platform:{sendMessage:async(m)=>log.push(m)},advertisement:{on:(e,g)=>{f=g},showInterstitial:()=>ad(()=>f("opened"),()=>f("closed"))}}',
};
let bad = 0; const ok = (n, v, x = '') => { if (!v) bad++; console.log(v ? 'ok  ' : 'FAIL', n, x); };
(async () => {
  const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'text/plain' }); r.end(e ? '' : d); }); }).listen(0);
  const base = `http://localhost:${srv.address().port}/`, b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const open = async (site, body) => {
    const p = await (await b.newContext({ viewport: { width: 700, height: 400 } })).newPage(), out = [];
    p.on('pageerror', (e) => ok(site + ' page error', false, e.message));
    await p.route((u) => !u.href.startsWith(base) && u.protocol.startsWith('http'), (r) => { const u = r.request().url(); if (/^wss?:|stun/.test(u)) return r.abort(); out.push(u); return body && r.request().resourceType() === 'script' ? r.fulfill({ contentType: 'text/javascript', body }) : r.abort(); });
    await p.goto(`${base}${site}/index.html?manual`); await p.waitForFunction(() => window.game, null, { timeout: 60000 });
    await p.evaluate(() => { game.setQuality('low'); game.pipeline.render = () => {}; window.go = (n) => { for (let i = 0; i < n; i++) game.frame(1 / 60); }; window.end = () => { game.setMode('race'); const e = game.race.entries[0]; e.laps.push(60); e.finish = 60; game.finish(); go(150); }; });
    return { p, out };
  };
  for (const site of list) try {
    const real = site === 'playgama' && process.env.BRIDGE, { p, out } = await open(site, real ? fs.readFileSync(process.env.BRIDGE, 'utf8') : FAKE[site]);
    if (site === 'plain') { ok('plain: loads nothing from elsewhere', out.length === 0, out.join()); await p.close(); continue; }
    await p.waitForFunction(() => game.ads.works, null, { timeout: 9000 });
    await p.click('.menu .btn.main'); await p.click('.go .btn'); await p.waitForFunction(() => game.mode === 'countdown'); const first = real ? 0 : await p.evaluate(() => log.filter((x) => x === 'ad').length);
    await p.evaluate(() => { go(300); end(); });
    await p.click('text=Race again');
    if (real) { await p.waitForFunction(() => game.mode === 'countdown', null, { timeout: 9000 }); ok('playgama: its real script runs and the race goes on', true); await p.close(); continue; }
    await p.waitForFunction(() => game.ads.open, null, { timeout: 3000 });
    const stands = await p.evaluate(() => { const t = game.uTime.value; go(30); return game.uTime.value === t && game.mode; });
    await p.waitForFunction(() => game.mode === 'countdown' && !game.ads.open, null, { timeout: 6000 });
    // The next finished race comes too soon for another ad.
    await p.evaluate(() => { go(300); end(); }); await p.click('text=Race again'); await p.waitForFunction(() => game.mode === 'countdown', null, { timeout: 2000 });
    const log = await p.evaluate(() => window.log), ads = log.filter((x) => x === 'ad').length;
    ok(`${site}: none before the first race, one after it, not another at once, game stands still`, first === 0 && ads === 1 && stands === 'finished', [...new Set(log)].join(', '));
    await p.close();
    const dead = await open(site, ''); await dead.p.click('.menu .btn.main'); await dead.p.click('.go .btn'); await dead.p.waitForFunction(() => game.mode === 'countdown'); await dead.p.evaluate(() => { go(300); end(); }); await dead.p.click('text=Race again'); await dead.p.waitForFunction(() => game.mode === 'countdown', null, { timeout: 7000 });
    ok(`${site}: plays on with an ad blocker`, true); await dead.p.close();
  } catch (e) { ok(site, false, e.message.slice(0, 300)); }
  await b.close(); srv.close(); console.log(bad ? `${bad} problems` : 'all good');
})();
