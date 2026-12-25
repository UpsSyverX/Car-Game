// Upload package for itch.io, Game Jolt and similar sites: npm run pack  ->  store/scrapdash.zip
import { execFileSync } from 'node:child_process';
import { rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';
const root = fileURLToPath(new URL('..', import.meta.url)), out = root + 'node_modules/.pack', zip = root + 'store/scrapdash.zip';
// The page a game site shows sits inside a frame, so links for friends lead to the game's own address.
process.env.VITE_SHARE_URL = 'https://upssyverx.github.io/Car-Game/';
await build({ root, logLevel: 'warn', build: { outDir: out, emptyOutDir: true } });
await rm(zip, { force: true });
execFileSync('zip', ['-qr', zip, '.'], { cwd: out });
