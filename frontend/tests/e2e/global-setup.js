// Phase 3: builds one storageState file per role so each spec file opens
// the real app already logged in (test.use({ storageState })), without
// needing to drive the real login form every time -- that form itself is
// Phase 4's own "login" flow test, not harness setup.
//
// Pet Owner and every staff role all log into one fixed, persistent account
// each (PET_OWNER_TEST_EMAIL/PASSWORD, BUSINESS_OWNER_TEST_EMAIL/PASSWORD,
// etc. in .env.test) -- so a full E2E run's pets/bookings/orders/payments
// all land on the same 5 accounts every time, letting the user open any one
// of them in the real app afterward and see the exact data these specs
// created. Falls back to a disposable fresh signup for Pet Owner only if
// PET_OWNER_TEST_EMAIL/PASSWORD aren't set, so the suite still runs before
// that's configured. Staff roles can't be self-signed-up at all any more
// (a real backend security fix, confirmed live), so each is optional via
// its own *_TEST_EMAIL/*_TEST_PASSWORD env vars; a role with none set is
// skipped, and any spec file needing it skips itself too instead of failing.
import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE_URL = process.env.E2E_API_BASE_URL || 'http://localhost:3000/api';
const AUTH_DIR = path.join(__dirname, '.auth');

// Stable staff test credentials (gitignored, not part of the real app's
// .env) -- same file tests/integration/env.setup.cjs reads for the Jest
// integration suite.
function loadEnvFile(envPath) {
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf-8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (!(key in process.env)) process.env[key] = value;
  }
}
loadEnvFile(path.join(__dirname, '..', '..', '.env.test'));

const ROLE_STRING_BY_ID = { 1: 'bussowner', 2: 'frontdesk', 3: 'grommer_attendant', 4: 'pet_owner', 5: 'manager' };

async function signUpPetOwner() {
  const email = `fe-e2e-owner-${Date.now()}@mailinator.com`;
  const password = 'TestPass123!';
  const signupRes = await fetch(`${BASE_URL}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, name: 'FE E2E Pet Owner' }),
  }).then((r) => r.json());
  if (!signupRes?.success) throw new Error(`E2E global setup: failed to sign up Pet Owner: ${JSON.stringify(signupRes)}`);
  return loginAccount(email, password);
}

async function loginAccount(email, password) {
  const loginRes = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  }).then((r) => r.json());
  const user = loginRes?.data?.user;
  const accessToken = loginRes?.data?.access_token;
  if (!user || !accessToken) return null;
  return { email, name: user.name, userId: user.user_id, roleId: user.role_id, specialization: user.specialization, accessToken };
}

// Injects the exact localStorage keys App.jsx's handleLoginSuccess writes
// on a real "remember me" login, then saves the resulting storageState --
// decoupled from LoginPage.jsx's own DOM so this harness doesn't break if
// that form's markup changes (Phase 4 tests the form itself separately).
async function saveStorageStateFor(browser, account, outFile) {
  // Same Deployment Protection bypass as playwright.config.js -- this
  // context is created manually (globalSetup runs outside the configured
  // `use` block), so it needs the header set explicitly too, or this
  // page.goto() hits Vercel's own SSO wall instead of the real app.
  const bypassSecret = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
  const context = await browser.newContext(
    bypassSecret
      ? { extraHTTPHeaders: { 'x-vercel-protection-bypass': bypassSecret, 'x-vercel-set-bypass-cookie': 'true' } }
      : {}
  );
  const page = await context.newPage();
  await page.goto(process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:5173');
  await page.evaluate((acc) => {
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('role', acc.role);
    localStorage.setItem('userName', acc.name || '');
    localStorage.setItem('userPhone', '');
    localStorage.setItem('currentUserEmail', acc.email || '');
    localStorage.setItem('access_token', acc.accessToken || '');
    localStorage.setItem('user_id', acc.userId || '');
    if (acc.specialization) localStorage.setItem('specialization', acc.specialization);
  }, { role: ROLE_STRING_BY_ID[account.roleId], name: account.name, email: account.email, accessToken: account.accessToken, userId: account.userId, specialization: account.specialization });
  await page.reload();
  await context.storageState({ path: outFile });
  await context.close();
}

const ROLE_ACCOUNTS = [
  ['petOwner', 'PET_OWNER_TEST_EMAIL', 'PET_OWNER_TEST_PASSWORD'],
  ['businessOwner', 'BUSINESS_OWNER_TEST_EMAIL', 'BUSINESS_OWNER_TEST_PASSWORD'],
  ['manager', 'MANAGER_TEST_EMAIL', 'MANAGER_TEST_PASSWORD'],
  ['frontDesk', 'FRONT_DESK_TEST_EMAIL', 'FRONT_DESK_TEST_PASSWORD'],
  ['attendant', 'ATTENDANT_TEST_EMAIL', 'ATTENDANT_TEST_PASSWORD'],
  // specialization: 'attendant' (the shared 'attendant' credential above is
  // actually 'groomer') -- needed specifically for AttendantInventoryView's
  // guest-item lend/return/clean/damage tab, which only renders for it.
  ['attendant2', 'ATTENDANT2_TEST_EMAIL', 'ATTENDANT2_TEST_PASSWORD'],
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export default async function globalSetup() {
  fs.mkdirSync(AUTH_DIR, { recursive: true });
  const browser = await chromium.launch();

  for (const [index, [key, emailVar, passwordVar]] of ROLE_ACCOUNTS.entries()) {
    // The real /auth/login endpoint throttles by request rate, not by
    // account -- six logins fired back-to-back with zero delay reliably
    // tripped it (confirmed live, repeatedly), silently skipping whichever
    // roles came later in this list on every run. A small gap between
    // requests is cheap compared to debugging flaky downstream skips.
    if (index > 0) await sleep(8000);
    const outFile = path.join(AUTH_DIR, `${key}.json`);
    if (process.env[emailVar] && process.env[passwordVar]) {
      const account = await loginAccount(process.env[emailVar], process.env[passwordVar]);
      if (account) {
        await saveStorageStateFor(browser, account, outFile);
        continue;
      }
      console.warn(`[e2e setup] ${key} credentials did not log in -- specs needing it will be skipped.`);
    } else if (key === 'petOwner') {
      console.warn('[e2e setup] PET_OWNER_TEST_EMAIL/PASSWORD not set -- falling back to a disposable fresh signup. Set them in .env.test to consolidate all Pet Owner test data onto one account.');
      const petOwner = await signUpPetOwner();
      await saveStorageStateFor(browser, petOwner, outFile);
      continue;
    }
    if (fs.existsSync(outFile)) fs.unlinkSync(outFile); // stale from a previous run with different env
  }

  await browser.close();
}
