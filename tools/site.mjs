// Puts the built game into docs/, which GitHub Pages serves.  npm run site
import { rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';
const docs = fileURLToPath(new URL('../docs/', import.meta.url));
await rm(docs + 'assets', { recursive: true, force: true }); // only the last build; the README pictures beside it stay
await build({ root: fileURLToPath(new URL('..', import.meta.url)), logLevel: 'warn', build: { outDir: docs, emptyOutDir: false } });
await writeFile(docs + '.nojekyll', '');
