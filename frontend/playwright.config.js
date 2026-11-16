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
//
// GAP FIX on the first fix (found live immediately after, via a direct
// debug script against the real deployment): sending the bypass as a
// blanket extraHTTPHeaders on every request broke things worse than the
// wall did -- it attached the header to the page's own JS chunk/image
// requests too (all failed net::ERR_ABORTED) and to cross-origin font
// requests (rejected by their own CORS preflight, since they don't
// allowlist this custom header), so the app's JS never finished loading
// and rendered nothing at all -- confirmed via console logs showing an
// empty page body where the login form should have been.
//
// Correct fix, matching Vercel's own documented pattern: visit the
// bypass URL via query params ONCE (globalSetup, below), which makes
// Vercel set a real cookie -- then every later request just carries
// that cookie automatically, the normal way browsers do, with zero
// custom headers and zero preflight involved. storageState here is the
// DEFAULT for any test that doesn't override it (e.g. login.spec.js,
// which never loads a role's storageState); saveStorageStateFor below
// does the same bypass navigation for the per-role files.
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
      storageState: './tests/e2e/.auth/bypass-only.json',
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
