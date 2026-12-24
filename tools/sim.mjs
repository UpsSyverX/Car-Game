import { build } from 'vite';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
await build({ root, configFile: false, logLevel: 'error', build: { ssr: 'tools/sim.ts', outDir: 'node_modules/.sim', emptyOutDir: true, rollupOptions: { output: { entryFileNames: 'sim.mjs' } } }, ssr: { noExternal: true } });
await import(root + 'node_modules/.sim/sim.mjs');
