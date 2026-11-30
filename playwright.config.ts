import { defineConfig, devices } from '@playwright/test';

const port = Number(process.env.E2E_PORT ?? 3300);

export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  fullyParallel: true,
  workers: 2,
  retries: process.env.CI ? 1 : 0,
  forbidOnly: Boolean(process.env.CI),
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    ...devices['Desktop Chrome'],
    baseURL: `http://localhost:${port}`,
    channel: 'chromium',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: `pnpm --filter @a11y-lens/web exec next start -p ${port}`,
    port,
    reuseExistingServer: !process.env.CI,
    env: { A11Y_LENS_RATE_LIMIT: '1000', A11Y_LENS_MAX_CONCURRENT: '8' },
  },
});
