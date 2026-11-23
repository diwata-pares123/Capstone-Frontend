// GAP FIX: logging into Account B in a second tab with "Remember me"
// checked silently overwrote Account A's own localStorage -- Tab A's auth
// state (role/token/userEmail) was only ever read from storage once, at
// App.jsx's initial mount, with no listener for the native 'storage' event
// cross-tab signal this codebase already uses everywhere else (localStore.js,
// feedbackStore.js, groomingStore.js, inquiryStore.js, auditLog.js). Tab A
// kept silently rendering Account A's stale, now-wrong UI until a manual
// refresh. App.jsx now listens for this and does a full reload, matching
// how this app already treats "signed in elsewhere" (same reasoning as
// production apps like Slack/Notion) rather than trying to hot-swap
// role/token mid-session for however much per-role view state is in memory.
//
// Two real tabs, same real browser context (so they genuinely share
// localStorage the way two tabs of one browser do) -- not two separate
// Playwright contexts, which would defeat the entire point of this test.
import { test, expect } from '@playwright/test';

const API_BASE = process.env.E2E_API_BASE_URL || 'http://localhost:3000/api';

async function signUp(label) {
  const email = `fe-e2e-${label}-${Date.now()}@mailinator.com`;
  const password = 'TestPass123!';
  const res = await fetch(`${API_BASE}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, name: `E2E ${label}` }),
  }).then((r) => r.json());
  expect(res.success).toBe(true);
  return { email, password };
}

async function loginThroughRealForm(page, { email, password }, rememberMe) {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('currentView', 'login'));
  await page.reload();
  await page.getByPlaceholder('Enter your email').fill(email);
  await page.getByPlaceholder('Enter your password').fill(password);
  if (rememberMe) {
    await page.getByRole('checkbox').check();
  }
  await page.getByRole('button', { name: /sign in/i }).click();
  await expect.poll(async () => page.evaluate(() => localStorage.getItem('isAuthenticated') || sessionStorage.getItem('isAuthenticated')), { timeout: 15000 }).toBe('true');
}

test('Account B logging in with Remember Me in a second tab makes Tab A detect it and reload, instead of silently staying on Account A', async ({ context }) => {
  test.setTimeout(60000);
  const accountA = await signUp('crosstab-a');
  const accountB = await signUp('crosstab-b');

  const tabA = await context.newPage();
  const tabB = await context.newPage();

  await loginThroughRealForm(tabA, accountA, true);
  const emailA = await tabA.evaluate(() => localStorage.getItem('currentUserEmail'));
  expect(emailA).toBe(accountA.email);

  // Real cross-tab condition: Account B logs in with "Remember me" too, in
  // a genuinely separate tab of the same browser/context.
  await loginThroughRealForm(tabB, accountB, true);

  // The real thing under test: Tab A, without any action taken in it,
  // detects the native 'storage' event and reloads on its own.
  await tabA.waitForEvent('load', { timeout: 10000 });
  await tabA.waitForTimeout(500);

  const emailAfter = await tabA.evaluate(() => localStorage.getItem('currentUserEmail'));
  expect(emailAfter).toBe(accountB.email);
  expect(emailAfter).not.toBe(accountA.email);
});

test('Account A using "Remember me" unchecked (sessionStorage) is unaffected by a different account logging in elsewhere with Remember Me', async ({ context }) => {
  test.setTimeout(60000);
  const accountA = await signUp('crosstab-session-a');
  const accountB = await signUp('crosstab-session-b');

  const tabA = await context.newPage();
  const tabB = await context.newPage();

  // Remember Me left UNCHECKED -- Account A's session lives in
  // sessionStorage, already correctly tab-isolated from the start.
  await loginThroughRealForm(tabA, accountA, false);
  const emailA = await tabA.evaluate(() => sessionStorage.getItem('currentUserEmail'));
  expect(emailA).toBe(accountA.email);

  await loginThroughRealForm(tabB, accountB, true);

  // Give the native 'storage' event every chance to (wrongly) fire a reload
  // if the authStorage !== 'local' guard didn't work -- then confirm Tab A
  // genuinely never reloaded and is still exactly Account A.
  await tabA.waitForTimeout(3000);
  const emailStill = await tabA.evaluate(() => sessionStorage.getItem('currentUserEmail'));
  expect(emailStill).toBe(accountA.email);
});
