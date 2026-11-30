import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const resolve = (path: string): string => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'chrome125',
    modulePreload: false,
    rolldownOptions: {
      input: { panel: resolve('panel.html'), background: resolve('src/background.ts') },
      output: {
        entryFileNames: '[name].js',
        minify: { compress: { dropConsole: true, dropDebugger: true } },
      },
    },
  },
});
