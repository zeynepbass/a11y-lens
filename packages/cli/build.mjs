import { build } from 'esbuild';
import { copyFileSync } from 'node:fs';

await build({
  entryPoints: ['src/index.ts'],
  outfile: 'dist/index.js',
  bundle: true,
  platform: 'node',
  target: 'node22',
  format: 'esm',
  external: ['playwright-core', 'axe-core', '@sparticuz/chromium'],
  banner: { js: '#!/usr/bin/env node' },
  drop: ['console', 'debugger'],
  legalComments: 'none',
  minifySyntax: true,
});

copyFileSync('../../LICENSE', 'LICENSE');
