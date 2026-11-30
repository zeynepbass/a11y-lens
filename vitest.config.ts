import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const shared = {
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./apps/web/src', import.meta.url)) },
  },
};

const timeouts = { testTimeout: 60_000, hookTimeout: 60_000 };

export default defineConfig({
  test: {
    projects: [
      {
        ...shared,
        test: {
          ...timeouts,
          name: 'node',
          environment: 'node',
          include: ['{apps,packages}/*/test/**/*.test.ts'],
          exclude: ['**/*.dom.test.ts'],
        },
      },
      {
        ...shared,
        test: {
          ...timeouts,
          name: 'dom',
          environment: 'happy-dom',
          include: ['{apps,packages}/*/test/**/*.{dom.test.ts,test.tsx}'],
          setupFiles: ['./vitest.setup.ts'],
        },
      },
    ],
    coverage: {
      provider: 'v8',
      include: ['{apps,packages}/*/src/**/*.{ts,tsx}'],
      exclude: ['**/*.stories.tsx', '**/*.d.ts'],
      reporter: ['text-summary', 'json-summary', 'html'],
      thresholds: { statements: 80, branches: 80, functions: 80, lines: 80 },
    },
  },
});
