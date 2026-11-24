// Feature gap found while auditing PawBotWidget.jsx against the real
// payment-proof flow: the widget's one file picker was hardcoded to the
// pet-profile extraction turn (extractPetProfile -> POST /extract/pet-
// profile) -- nothing referenced paymentsService.js/uploadPaymentProof at
// all, so there was no way to upload proof of payment through chat.
//
// Unlike pet-profile extraction, this needs no OCR/LLM interpretation --
// PaymentProofModal.jsx already does the whole real upload correctly. The
// fix is to let the chat widget open that SAME existing modal (pre-filled
// with the reference the agent already resolved) rather than routing image
// bytes through the agent layer for no reason.
//
// The new interrupt type this depends on (`payment_proof_prompt`) does not
// exist on the real Capstone-AI agent service yet -- this is a proposed
// shape, pending confirmation from that session, not something already
// shipped. POST http://localhost:8000/chat/stream (the widget's real chat
// endpoint as of the /chat/stream migration -- see
// helpers/mockChatStream.js) is mocked here for exactly that reason (the
// real capability doesn't exist to test against yet), mirroring the
// documented {status, reply, interrupt} contract the three existing, real
// interrupt types already use. Everything else -- auth, the real booking,
// the real PaymentProofModal, the real POST /payments/proof call -- stays
// real.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fulfillChatStreamResult } from './helpers/mockChatStream.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const TINY_PNG_BASE64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';
test.use({ storageState: path.join(__dirname, '.auth', 'petOwner.json') });

async function createRealBookingForToken(page) {
  const token = await page.evaluate(() => localStorage.getItem('access_token'));
  const petRes = await fetch(`${BASE}/qr-tracking/core/pets`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ name: `E2E PawBot Proof Pet ${Date.now()}`, species: 'Dog', breed: 'Mixed', age: 2, weight: 10, sex: 'Male' }),
  }).then((r) => r.json());
  expect(petRes.success).toBe(true);

  // Fixed, small date/time-slot pool on the real backend -- a random pick
  // can collide with another booking already holding that slot (409).
  // Retry with a fresh random pick instead of treating one collision as
  // fatal, same pattern as discountRequest.spec.js/paymentProof.spec.js.
  const hours = ['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM'];
  let bookingRes;
  for (let attempt = 0; attempt < 8 && !bookingRes?.success; attempt += 1) {
    const day = 2 + Math.floor(Math.random() * 25);
    const time = hours[Math.floor(Math.random() * hours.length)];
    bookingRes = await fetch(`${BASE}/booking/submit`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ pet_id: petRes.pet_id, service_type: 'grooming', booking_date: `2027-07-${String(day).padStart(2, '0')}`, time_slot: time, size: 'Dog Medium (7.01kg - 12kg)', type_option: 'Full Grooming' }),
    }).then((r) => r.json());
  }
  expect(bookingRes.success).toBe(true);
  return { token, bookingId: bookingRes.booking_id };
}

// Mocks the one real network call this feature depends on that doesn't
// exist yet -- see file header. firstReply is returned once (the message
// that triggers the interrupt); every call after that returns a plain
// acknowledgement, simulating the agent resuming normally once the upload
// (or cancellation) comes back on the same thread.
async function mockChatInterruptOnce(page, interrupt) {
  let callCount = 0;
  await page.route('http://localhost:8000/chat/stream', async (route) => {
    callCount += 1;
    if (callCount === 1) {
      await fulfillChatStreamResult(route, { status: 'awaiting_input', interrupt });
    } else {
      await fulfillChatStreamResult(route, { status: 'complete', reply: 'Got it, thanks!' });
    }
  });
  return () => callCount;
}

test('the chat widget opens the real Payment Proof modal pre-filled with the agent-resolved booking, and uploading resumes the chat', async ({ page }) => {
  await page.goto('/');
  const { bookingId } = await createRealBookingForToken(page);

  await mockChatInterruptOnce(page, {
    type: 'payment_proof_prompt',
    reference_type: 'booking',
    reference_id: bookingId,
    message: 'Sure — go ahead and upload your payment proof below.',
  });

  await page.locator('.pawbot-fab').click();
  await page.locator('.pawbot-input').fill('I want to upload proof of payment');
  await page.locator('.pawbot-send').click();

  // The bot's own interrupt message appears, and the real modal opens --
  // not a second file picker, the exact same component Bookings/Orders use.
  await expect(page.getByText('go ahead and upload your payment proof')).toBeVisible({ timeout: 8000 });
  await expect(page.locator('.payment-proof-modal__title')).toHaveText('Upload Payment Proof');

  await page.locator('#payment-proof-reference-number').fill('E2E-PAWBOT-REF-001');
  await page.locator('#payment-proof-image').setInputFiles(path.join(__dirname, 'fixtures', 'dummy-waiver.png'));
  await Promise.all([
    page.waitForResponse((r) => r.url().includes('/payments/proof') && r.request().method() === 'POST'),
    page.locator('.payment-proof-form__save').click(),
  ]);

  // Modal closes, the chat shows the upload as a real turn, and the paused
  // thread resumes (the agent's own ack from the mock's second response).
  await expect(page.locator('.payment-proof-modal')).toHaveCount(0);
  await expect(page.getByText('Uploaded my payment proof')).toBeVisible({ timeout: 5000 });
  await expect(page.getByText('Got it, thanks!')).toBeVisible({ timeout: 8000 });
});

test('dismissing the payment-proof prompt without uploading closes the modal and does not resume the paused chat turn', async ({ page }) => {
  await page.goto('/');
  const { bookingId } = await createRealBookingForToken(page);

  const getCallCount = await mockChatInterruptOnce(page, {
    type: 'payment_proof_prompt',
    reference_type: 'booking',
    reference_id: bookingId,
    message: 'Sure — go ahead and upload your payment proof below.',
  });

  await page.locator('.pawbot-fab').click();
  await page.locator('.pawbot-input').fill('I want to upload proof of payment');
  await page.locator('.pawbot-send').click();
  await expect(page.locator('.payment-proof-modal__title')).toHaveText('Upload Payment Proof', { timeout: 8000 });

  await page.locator('.payment-proof-form__cancel').click();
  await expect(page.locator('.payment-proof-modal')).toHaveCount(0);
  await page.waitForTimeout(800);

  // Only the one call that produced the interrupt was ever made -- backing
  // out never silently resumed the thread on the user's behalf.
  expect(getCallCount()).toBe(1);
});
