// GAP FIX: a PawBot-marked SOP item (the agent's own tool call writes the
// real completion straight to PATCH /sop/:item_id/complete) left an
// already-open SOP Checklist page reading its own stale fetch from mount --
// the real checkmark/progress bar only showed up after a manual reload.
// SopChecklistPage.jsx now listens for PAWBOT_DATA_CHANGED_EVENT directly
// (it owns its own completions state locally, unlike bookings/orders/
// payment-proofs which live in App.jsx).
//
// The real agent isn't driven here (no deterministic way to make an LLM
// complete a specific SOP item on command) -- POST
// http://localhost:8000/chat/stream (the widget's real chat endpoint as of
// the /chat/stream migration -- see helpers/mockChatStream.js) is mocked
// to return a plain completed turn, exactly like the agent would once its
// own tool call already succeeded. The SOP completion itself is a real
// PATCH against the real backend, same justification as
// pawbotDataRefresh.spec.js's mock.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fulfillChatStreamResult } from './helpers/mockChatStream.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
test.use({ storageState: path.join(__dirname, '.auth', 'attendant2.json') });

function readToken() {
  const session = JSON.parse(fs.readFileSync(path.join(__dirname, '.auth', 'attendant2.json'), 'utf-8'));
  return session.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;
}

test('an SOP item completed outside the normal UI flow shows up on an already-open SOP Checklist page once a chat turn completes, with no manual reload', async ({ page }) => {
  test.setTimeout(60000);
  const token = readToken();
  const itemId = 'pa-6';

  // Start clean: make sure this item isn't already marked complete today.
  await fetch(`${BASE}/sop/${itemId}/complete`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } }).catch(() => {});

  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('currentView', 'grommer_attendant'));
  await page.reload();
  await page.getByRole('button', { name: /SOP Checklist/i }).click({ timeout: 20000 });

  const row = page.locator('li, div', { hasText: "Update each owner's food count" }).first();
  await expect(row).toBeVisible({ timeout: 10000 });

  try {
    // The real mutation, through the real backend, happening "elsewhere" --
    // exactly as if the chat agent's own tool call had just completed it.
    const res = await fetch(`${BASE}/sop/${itemId}/complete`, { method: 'PATCH', headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
    expect(res.success).toBe(true);

    // Still not reflected -- this page has no polling of its own.
    await expect(page.locator('input[type="checkbox"]').first()).toBeVisible();

    await page.route('http://localhost:8000/chat/stream', async (route) => {
      await fulfillChatStreamResult(route, { status: 'complete', reply: 'All set!' });
    });
    await page.locator('.pawbot-fab').click();
    await page.locator('.pawbot-input').fill('mark the food count SOP item done');
    await page.locator('.pawbot-send').click();
    await expect(page.locator('.pawbot-message-row-bot', { hasText: 'All set!' })).toBeVisible({ timeout: 10000 });

    // The actual thing under test: no reload, no navigation -- the real
    // completion made outside this page's own lifecycle is now showing on it.
    await expect(page.getByText(/Done by/i).last()).toBeVisible({ timeout: 10000 });
  } finally {
    await fetch(`${BASE}/sop/${itemId}/complete`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } }).catch(() => {});
  }
});
