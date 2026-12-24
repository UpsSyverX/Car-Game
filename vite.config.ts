import { defineConfig } from 'vite';

// Address friends get when a group link is copied. Empty: the address the game is running at.
process.env.VITE_SHARE_URL ??= '';

export default defineConfig({
  base: './',
  build: { target: 'es2022', chunkSizeWarningLimit: 1500 },
});
