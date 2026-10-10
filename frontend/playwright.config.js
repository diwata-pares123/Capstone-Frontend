// Phase 3 (E2E harness) of the Pawsitive test roadmap. Separate world from
// jest.integration.config.cjs on purpose: this tier drives a real Chromium
// browser against the real running app, which itself talks to the real
// backend -- no mocks anywhere in the stack.
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30000,
  globalSetup: './tests/e2e/global-setup.js',
  fullyParallel: false, // --runInBand equivalent: avoids concurrent logins tripping the auth rate limit
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: true,
    timeout: 30000,
  },
});
