// GAP FIX: "Forgot Password" used to be entirely fake -- handleForgotSubmit
// only validated the email's format locally and showed a fake "submitted"
// screen, never calling any backend endpoint. Two real endpoints now exist:
// POST /auth/forgot-password (always returns the same generic message,
// deliberately never reveals whether an email is registered) and POST
// /auth/reset-password (token + new_password, single-use, 1-hour window).
// There was also no page at all for the emailed link to land on, and
// production had no SPA fallback rewrite -- a direct visit to
// /reset-password 404'd before the app even loaded (confirmed live against
// the real deployed site before this fix).
//
// The real reset email can't be received in this harness (Resend's sandbox
// sender only delivers to its own verified address, a separate pre-existing
// infra gap unrelated to this feature) -- so these tests seed a real,
// known reset token directly into the database with the Supabase admin
// client, the exact same technique the backend's own
// tests/integration/password-reset.spec.ts already uses for the identical
// reason ("there's no read API for a raw reset token by design").
//
// Uses a fresh, disposable signup account throughout, never one of the
// shared role fixtures (manager.json etc.) -- actually changing one of
// those accounts' real passwords here would break every other spec in this
// suite that logs in with its known password from .env.test.
import { test, expect } from '@playwright/test';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';

function loadEnvFile(envPath) {
  const env = {};
  if (!fs.existsSync(envPath)) return env;
  for (const line of fs.readFileSync(envPath, 'utf-8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    env[trimmed.slice(0, eq).trim()] = trimmed.slice(eq + 1).trim();
  }
  return env;
}
// Read-only, local-machine-only, gitignored, never printed or committed --
// same Supabase project the backend's own server process already uses.
const testEnv = loadEnvFile(path.join(__dirname, '..', '..', '.env.test'));
const admin = testEnv.SUPABASE_URL && testEnv.SUPABASE_SERVICE_ROLE_KEY
  ? createClient(testEnv.SUPABASE_URL, testEnv.SUPABASE_SERVICE_ROLE_KEY)
  : null;

async function signUpFreshAccount(label) {
  const email = `fe-e2e-${label}-${Date.now()}@mailinator.com`;
  const password = 'OriginalPass123!';
  const res = await fetch(`${BASE}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, name: `E2E ${label}` }),
  }).then((r) => r.json());
  expect(res.success).toBe(true);
  return { email, password, userId: res.data.user_id };
}

async function insertResetToken(userId, rawToken, expiresAt, usedAt = null) {
  const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
  const { error } = await admin.schema('core').from('password_reset_tokens').insert({
    user_id: userId,
    token_hash: tokenHash,
    expires_at: expiresAt.toISOString(),
    used_at: usedAt ? usedAt.toISOString() : null,
  });
  if (error) throw new Error(`Failed to seed test reset token: ${error.message}`);
}

test.describe('Forgot / Reset password', () => {
  test.skip(!admin, '.env.test is missing SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY on this machine.');

  test('the real "Forgot Password" form calls the real backend and shows the success screen', async ({ page }) => {
    test.setTimeout(30000);
    const account = await signUpFreshAccount('forgot');

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'login'));
    await page.reload();

    await page.getByText('Forgot Password?').click();
    await page.getByPlaceholder(/email/i).last().fill(account.email);

    const forgotResponse = page.waitForResponse((r) => r.url().includes('/auth/forgot-password'));
    await page.getByRole('button', { name: /send reset link/i }).click();
    const res = await forgotResponse;
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body.success).toBe(true);

    await expect(page.getByText(/we've sent a link to reset your password/i)).toBeVisible({ timeout: 10000 });

    // GAP FIX: a soft, non-committal hint on the success screen -- must
    // never confirm/deny the email is registered (the backend's own
    // response is already identical either way), just suggest double-
    // checking the typed address.
    await expect(page.getByText(/double-check you typed the address/i)).toBeVisible();
  });

  test('a real reset token actually changes the password, end to end, through the real UI', async ({ page }) => {
    test.setTimeout(30000);
    const account = await signUpFreshAccount('reset-ok');
    const rawToken = crypto.randomBytes(32).toString('hex');
    await insertResetToken(account.userId, rawToken, new Date(Date.now() + 60 * 60 * 1000));

    await page.goto(`/reset-password?token=${rawToken}`);
    await expect(page.getByText('Set a New Password')).toBeVisible({ timeout: 10000 });

    const newPassword = 'ResetByE2E789!';
    await page.getByPlaceholder('Enter your new password').first().fill(newPassword);
    await page.getByPlaceholder('Re-enter your new password').fill(newPassword);
    await page.getByRole('button', { name: /^reset password$/i }).click();

    await expect(page.getByText('Password Reset!')).toBeVisible({ timeout: 10000 });
    await page.getByRole('button', { name: /go to login/i }).click();
    await expect(page.getByText(/password reset successfully/i)).toBeVisible({ timeout: 5000 });

    // Ground truth: the real backend actually accepts the NEW password now.
    const loginRes = await fetch(`${BASE}/auth/login`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: account.email, password: newPassword }),
    }).then((r) => r.json());
    expect(loginRes.success).toBe(true);
    expect(loginRes.data.access_token).toBeTruthy();

    // And single-use: the same link can't be used again.
    const replayRes = await fetch(`${BASE}/auth/reset-password`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: rawToken, new_password: 'SomethingElse123!' }),
    });
    expect(replayRes.status).toBe(401);
  });

  test('an expired token shows a clear error through the real UI, not a silent failure', async ({ page }) => {
    test.setTimeout(30000);
    const account = await signUpFreshAccount('reset-expired');
    const rawToken = crypto.randomBytes(32).toString('hex');
    await insertResetToken(account.userId, rawToken, new Date(Date.now() - 60 * 1000));

    await page.goto(`/reset-password?token=${rawToken}`);
    await expect(page.getByText('Set a New Password')).toBeVisible({ timeout: 10000 });
    await page.getByPlaceholder('Enter your new password').first().fill('WontBeApplied123!');
    await page.getByPlaceholder('Re-enter your new password').fill('WontBeApplied123!');
    await page.getByRole('button', { name: /^reset password$/i }).click();

    await expect(page.getByText('Link Invalid or Expired')).toBeVisible({ timeout: 10000 });
    await expect(page.getByText(/this reset link is invalid or has expired/i)).toBeVisible();

    // Confirm the password genuinely was NOT changed.
    const loginRes = await fetch(`${BASE}/auth/login`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: account.email, password: 'WontBeApplied123!' }),
    });
    expect(loginRes.status).toBe(401);
  });

  test('visiting /reset-password with no token at all shows the invalid-link state immediately, no form', async ({ page }) => {
    test.setTimeout(20000);
    await page.goto('/reset-password');
    await expect(page.getByText('Link Invalid or Expired')).toBeVisible({ timeout: 10000 });
    await expect(page.getByPlaceholder('Enter your new password').first()).toHaveCount(0);
  });
});
