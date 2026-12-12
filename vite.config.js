import { defineConfig } from 'vite';

// One codebase, two hosts:
//  - Vercel serves from the domain root            -> base '/'
//  - GitHub Pages serves from /<repository-name>/  -> BASE_PATH set by the Pages workflow
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    chunkSizeWarningLimit: 1200
  }
});
