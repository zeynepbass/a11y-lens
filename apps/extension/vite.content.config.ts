import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  publicDir: false,
  build: {
    outDir: 'dist',
    emptyOutDir: false,
    target: 'chrome125',
    lib: {
      entry: fileURLToPath(new URL('src/content/index.ts', import.meta.url)),
      formats: ['iife'],
      name: 'a11yLensBundle',
      fileName: () => 'content.js',
    },
    rolldownOptions: {
      output: { minify: { compress: { dropConsole: true, dropDebugger: true } } },
    },
  },
});
