import { defineConfig, devices } from '@playwright/test';

const PORT = 8799;
const CI = !!process.env['CI'];

/**
 * Las pruebas corren contra el build real en `wrangler dev`: mismo Worker y una D1 local vacía.
 * Antes hay que ejecutar `pnpm build`.
 */
export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e.ts',
  forbidOnly: CI,
  retries: CI ? 1 : 0,
  // Todas comparten la misma base de datos.
  workers: 1,
  reporter: CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: `http://localhost:${PORT}`, trace: 'retain-on-failure' },
  projects: [
    { name: 'setup', testMatch: 'bootstrap.e2e.ts' },
    { name: 'desktop', use: devices['Desktop Chrome'], dependencies: ['setup'], testIgnore: 'bootstrap.e2e.ts' },
    { name: 'mobile', use: devices['Pixel 7'], dependencies: ['setup'], testMatch: 'site.e2e.ts' },
  ],
  webServer: {
    command: [
      `node -e "require('node:fs').rmSync('.wrangler/e2e', { recursive: true, force: true })"`,
      `wrangler dev --env="" --port ${PORT} --persist-to .wrangler/e2e --env-file e2e/e2e.vars`,
    ].join(' && '),
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
