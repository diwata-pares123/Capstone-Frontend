// Phase 3 (E2E harness) of the Pawsitive test roadmap. Separate world from
// jest.integration.config.cjs on purpose: this tier drives a real Chromium
// browser against the real running app, which itself talks to the real
// backend -- no mocks anywhere in the stack.
import { defineConfig, devices } from '@playwright/test';

// PLAYWRIGHT_BASE_URL lets this same suite point at a deployed environment
// later with no code changes; unset, everything behaves exactly as before
// (local baseURL, local dev server auto-started).
const baseURL = process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:5173';

// GAP FIX (found live, first real deploy-for-testing run): a non-production
// Vercel deployment is behind Vercel's own Deployment Protection wall --
// every request got a 302 to vercel.com/sso-api instead of the real app,
// so every locator.fill() timed out waiting for a form that never loaded.
// VERCEL_AUTOMATION_BYPASS_SECRET is Vercel's own documented mechanism for
// exactly this: an automated caller sends it back as this header and the
// wall lets it through. Unset locally, so local runs are unaffected.
const bypassSecret = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;

const config = {
  testDir: './tests/e2e',
  timeout: 30000,
  globalSetup: './tests/e2e/global-setup.js',
  fullyParallel: false, // --runInBand equivalent: avoids concurrent logins tripping the auth rate limit
  workers: 1,
  reporter: 'list',
  use: {
    baseURL,
    trace: 'retain-on-failure',
    ...(bypassSecret && {
      extraHTTPHeaders: {
        'x-vercel-protection-bypass': bypassSecret,
        'x-vercel-set-bypass-cookie': 'true',
      },
    }),
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
};

// A real deployed URL already has its app running -- never spin up a local
// dev server against it.
if (!process.env.PLAYWRIGHT_BASE_URL) {
  config.webServer = {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: true,
    timeout: 30000,
  };
}

export default defineConfig(config);
