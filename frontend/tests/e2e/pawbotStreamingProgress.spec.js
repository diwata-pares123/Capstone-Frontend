// GAP FIX: the typing indicator used to be 3 bouncing dots with no content
// for the whole wait while a turn made 3+ sequential real LLM round trips --
// POST /chat/stream (real, rebuilt+re-verified live against the agent-layer
// dev's documented contract on 2026-11-24, see pawbotService.js's own
// header) now streams real progress text as each graph node completes.
// PawBotWidget.jsx's sendToChat renders that text live in .pawbot-typing-
// label instead of the old fixed rotation the instant any progress event
// arrives.
//
// First test drives the REAL agent (same justification as every other
// "can't deterministically script an LLM" case already documented in this
// suite's pawbotDataRefresh.spec.js etc.) -- a grooming-services question is
// used because it's confirmed live (via direct curl against the rebuilt
// agent service, 2026-11-24) to reliably produce 3 distinct progress events
// and a markdown-rich reply with bold text, lists, and a GFM table. Proves
// the real end-to-end contract, not a mocked stand-in.
//
// Second test mocks a mid-stream {type: "error"} event (the one real
// failure shape /chat/stream can send that /chat never could -- a stream
// can't become an HTTP 500 once headers are already sent) -- proves the
// widget surfaces a real error message instead of leaving the user stuck
// on "thinking..." forever.
import { test, expect } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
test.use({ storageState: path.join(__dirname, '.auth', 'petOwner.json') });

test('a real multi-step request shows at least two distinct real progress states, then a real markdown reply', async ({ page }) => {
  // A detailed real reply (a full grooming price table + add-ons list, as
  // the agent actually returns for this question -- confirmed live) can
  // legitimately take a while to synthesize; this timeout is generous on
  // purpose rather than tuned to one observed run.
  test.setTimeout(90000);
  await page.goto('/');
  await page.locator('.pawbot-fab').click();
  await page.locator('.pawbot-input').fill('What services do you offer for grooming?');
  await page.locator('.pawbot-send').click();

  const label = page.locator('.pawbot-typing-label');
  await expect(label).toBeVisible({ timeout: 10000 });

  const seen = new Set();
  const deadline = Date.now() + 30000;
  while (Date.now() < deadline && (await label.count()) > 0) {
    const text = await label.textContent().catch(() => null);
    if (text) seen.add(text);
    if (seen.size >= 2) break;
    await page.waitForTimeout(200);
  }
  expect(seen.size, `expected at least 2 distinct progress states, saw: ${[...seen].join(' | ')}`).toBeGreaterThanOrEqual(2);

  // The typing indicator must clear and a real reply must render -- real
  // markdown (the agent's grooming-price breakdown is a GFM table),
  // confirming ChatText actually parses it rather than a literal "| Size |".
  await expect(label).toHaveCount(0, { timeout: 60000 });
  const lastBotBubble = page.locator('.pawbot-message-row-bot .pawbot-bubble').last();
  await expect(lastBotBubble.locator('table, strong, li').first()).toBeVisible({ timeout: 5000 });
  await expect(lastBotBubble).not.toContainText('| Size |');
});

test('a mid-stream error event surfaces a real error message, never a stuck "thinking" state', async ({ page }) => {
  test.setTimeout(30000);
  await page.route('http://localhost:8000/chat/stream', async (route) => {
    const body = [
      `data: ${JSON.stringify({ type: 'progress', message: 'Got it — looking into that...' })}\n\n`,
      `data: ${JSON.stringify({ type: 'error', detail: 'Agent turn failed: simulated failure' })}\n\n`,
    ].join('');
    await route.fulfill({ status: 200, contentType: 'text/event-stream', body });
  });

  await page.goto('/');
  await page.locator('.pawbot-fab').click();
  await page.locator('.pawbot-input').fill('trigger a simulated mid-stream failure');
  await page.locator('.pawbot-send').click();

  // Never stuck: the typing indicator clears and a real, generic error
  // message renders (never the raw internal "Agent turn failed: ..." detail).
  await expect(page.locator('.pawbot-typing-label')).toHaveCount(0, { timeout: 10000 });
  await expect(page.getByText(/having trouble connecting/i)).toBeVisible({ timeout: 5000 });
  await expect(page.getByText(/simulated failure/i)).toHaveCount(0);
});
