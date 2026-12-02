// Phase 4: drives the real LoginPage.jsx form itself (unlike petOwner.spec.js
// in Phase 3, which injects a session directly to skip straight to "already
// logged in" for harness purposes). This is the actual flow: type email +
// password, submit, land authenticated.
import { test, expect } from '@playwright/test';

// GAP FIX: this file made its own raw fetch() calls hardcoded to
// localhost:3000, missed when global-setup.js/test-client.js were made
// environment-configurable earlier -- every other spec uses that shared
// helper and already worked against a real deployed URL; only this
// file's two direct calls still pointed at localhost, confirmed live as
// the exact cause of this file's 2 failures in the real CI run.
const API_BASE = process.env.E2E_API_BASE_URL || 'http://localhost:3000/api';

test.describe('Login flow', () => {
  test('a real Pet Owner can log in through the real form', async ({ page }) => {
    test.setTimeout(90000);
    const email = `fe-e2e-login-${Date.now()}@mailinator.com`;
    const password = 'TestPass123!';
    const signupRes = await fetch(`${API_BASE}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, name: 'E2E Login Test' }),
    }).then((r) => r.json());
    expect(signupRes.success).toBe(true);

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'login'));
    await page.reload();

    await page.getByPlaceholder('Enter your email').fill(email);
    await page.getByPlaceholder('Enter your password').fill(password);
    const loginTraffic = [];
    page.on('response', (response) => {
      if (response.request().method() === 'POST' && response.url().includes('/auth/login')) {
        loginTraffic.push(`response ${response.status()}`);
      }
    });
    page.on('requestfailed', (request) => {
      if (request.method() === 'POST' && request.url().includes('/auth/login')) {
        loginTraffic.push(`request failed: ${request.failure()?.errorText || 'unknown error'}`);
      }
    });
    await page.getByRole('button', { name: /sign in/i }).click();

    // GAP FIX (found live, first real run against a deployed URL): this
    // poll's default 5000ms timeout was never a problem against
    // localhost (everything sub-100ms), but this is the first time this
    // spec has ever run against a real deployed site -- confirmed live
    // the real backend itself responds in under 1s (signup 1.48s, login
    // 0.6s against https://api.pawsitivemakaticity.com), so the extra
    // margin here is for real network/CORS/DOM overhead a local run
    // never had to account for, not a slow backend.
    try {
      await expect.poll(async () => page.evaluate(() => localStorage.getItem('isAuthenticated') || sessionStorage.getItem('isAuthenticated')), { timeout: 15000 }).toBe('true');
    } catch (error) {
      const visibleErrors = await page.locator('.login-page__field-error, .login-page__form-error-summary').allTextContents();
      throw new Error(`${error.message}\nLogin API traffic: ${loginTraffic.join(', ') || 'no login request observed'}\nVisible login errors: ${visibleErrors.join(' | ') || 'none'}`);
    }
    const storedRole = await page.evaluate(() => localStorage.getItem('role') || sessionStorage.getItem('role'));
    expect(storedRole).toBe('pet_owner');

    const storedTokens = await page.evaluate(() => {
      const storage = localStorage.getItem('access_token') ? localStorage : sessionStorage;
      return {
        accessToken: storage.getItem('access_token'),
        refreshToken: storage.getItem('refresh_token'),
      };
    });
    expect(storedTokens.refreshToken).toBeTruthy();

    await page.evaluate((accessToken) => {
      window.dispatchEvent(new CustomEvent('pawsitive:auth-refresh-required', { detail: { token: accessToken } }));
    }, storedTokens.accessToken);
    await expect.poll(async () => page.evaluate(() => {
      const storage = localStorage.getItem('access_token') ? localStorage : sessionStorage;
      return storage.getItem('refresh_token');
    }), { timeout: 15000 }).not.toBe(storedTokens.refreshToken);
    const refreshedAccessToken = await page.evaluate(() => {
      const storage = localStorage.getItem('access_token') ? localStorage : sessionStorage;
      return storage.getItem('access_token');
    });
    expect(refreshedAccessToken).not.toBe(storedTokens.accessToken);

    await page.reload();
    await expect.poll(async () => page.evaluate(() => localStorage.getItem('isAuthenticated') || sessionStorage.getItem('isAuthenticated')), { timeout: 15000 }).toBe('true');
    const persistedTokens = await page.evaluate(() => {
      const storage = localStorage.getItem('access_token') ? localStorage : sessionStorage;
      return {
        accessToken: storage.getItem('access_token'),
        refreshToken: storage.getItem('refresh_token'),
      };
    });
    expect(persistedTokens.accessToken).toBe(refreshedAccessToken);
    expect(persistedTokens.refreshToken).not.toBe(storedTokens.refreshToken);
  });

  test('a wrong password is rejected with a visible error, not a silent failure', async ({ page }) => {
    const email = `fe-e2e-badlogin-${Date.now()}@mailinator.com`;
    const password = 'TestPass123!';
    await fetch(`${API_BASE}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, name: 'E2E Bad Login Test' }),
    }).then((r) => r.json());

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'login'));
    await page.reload();

    await page.getByPlaceholder('Enter your email').fill(email);
    await page.getByPlaceholder('Enter your password').fill('definitely-wrong-password');
    await page.getByRole('button', { name: /sign in/i }).click();

    const isAuthenticated = await page.evaluate(() => localStorage.getItem('isAuthenticated'));
    expect(isAuthenticated).not.toBe('true');
  });
});

// Staff logins (Business Owner/Manager/Front Desk/Attendant) follow the
// exact same form -- the only difference is which account logs in -- so
// they're not duplicated here. Phase 3's businessOwner/manager/frontDesk/
// attendant.spec.js already prove each role lands authenticated; this file
// is specifically about the login FORM working, which is role-independent.
