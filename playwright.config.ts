import { defineConfig, devices } from '@playwright/test';

const prefix = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const port = Number(process.env.TEST_PORT || 3100);
const origin = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  workers: 2,
  reporter: 'list',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: origin,
    trace: 'retain-on-failure',
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH },
  },
  webServer: {
    command: 'npm start',
    url: `${origin}${prefix}/`,
    env: { HOST: '127.0.0.1', PORT: String(port), NEXT_PUBLIC_BASE_PATH: prefix },
    reuseExistingServer: false,
  },
});
