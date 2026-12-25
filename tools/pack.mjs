// Upload packages for game sites: npm run pack [-- site ...]  ->  store/scrapdash-<site>.zip
// Without a name: every package that needs no id. Ids come from the site after the game is registered there:
//   ID=<game id> npm run pack -- gamemonetize      ID=<app id> ID2=<game id> npm run pack -- y8
import { execFileSync } from 'node:child_process';
import { rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';
const root = fileURLToPath(new URL('..', import.meta.url));
/** Ids each site hands out. `plain` has no ads and suits itch.io, Game Jolt, Wavedash and the like. */
const SITES = { plain: [], crazygames: [], gamepix: [], playgama: [], y8: ['ID', 'ID2'], lagged: ['ID', 'ID2'], gamemonetize: ['ID'], gamedistribution: ['ID'] };
const asked = process.argv.slice(2), list = asked.length ? asked : Object.keys(SITES).filter((s) => !SITES[s].length);
for (const site of list) {
  if (!SITES[site]) throw new Error(`Unknown site ${site}. Known: ${Object.keys(SITES).join(', ')}`);
  for (const k of SITES[site]) if (!/^[\w-]{3,80}$/.test(process.env[k] ?? '')) throw new Error(`${site} needs ${SITES[site].join(' and ')}, see the comment in tools/pack.mjs`);
  const out = `${root}node_modules/.pack/${site}`, zip = `${root}store/scrapdash-${site}.zip`;
  Object.assign(process.env, { VITE_PORTAL: site === 'plain' ? '' : site, VITE_PORTAL_ID: process.env.ID ?? '', VITE_PORTAL_ID2: process.env.ID2 ?? '', VITE_SHARE_URL: site === 'plain' ? 'https://upssyverx.github.io/Car-Game/' : '' });
  await build({ root, logLevel: 'warn', build: { outDir: out, emptyOutDir: true } });
  if (site === 'playgama') await writeFile(out + '/playgama-bridge-config.json', JSON.stringify({ advertisement: { minimumDelayBetweenInterstitial: 180 } }, null, 2));
  await rm(zip, { force: true });
  execFileSync('zip', ['-qr', zip, '.'], { cwd: out });
  console.log('store/scrapdash-' + site + '.zip');
}
