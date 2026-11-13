// Test-infrastructure coverage, not a product feature -- POST
// /tracking/check-out-bulk has no UI and nothing to wire into any screen.
// Built by the backend team specifically to fix a real outage this E2E
// suite caused earlier: all 23 shared kennels got exhausted by accumulated
// test check-ins that were never checked out, with no way to clear them
// except one sequential POST /tracking/check-out per kennel. This proves
// the real endpoint: Business Owner only (@Roles(1), same role matrix as
// every other kennel-admin action), best-effort per kennel_id (a
// not-found or already-released id in the batch never aborts the rest),
// and that it actually frees real kennels, not just reports success.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const petOwnerAuthFile = path.join(__dirname, '.auth', 'petOwner.json');
const fdAuthFile = path.join(__dirname, '.auth', 'frontDesk.json');
const boAuthFile = path.join(__dirname, '.auth', 'businessOwner.json');

function readToken(authFile) {
  const session = JSON.parse(fs.readFileSync(authFile, 'utf-8'));
  return session.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;
}

const TIME_SLOTS = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];

// Books, confirms and real-checks-in one fresh pet so there's a genuinely
// occupied kennel for the bulk endpoint to release -- same submit -> confirm
// -> check-in chain already used throughout this suite (e.g. feedbackFlow.spec.js).
async function checkInFreshPet(poToken, fdToken, label) {
  const petRes = await fetch(`${BASE}/qr-tracking/core/pets`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
    body: JSON.stringify({ name: `${label} ${Date.now()}`, species: 'Dog', breed: 'Mixed', age: 2, weight: 10, sex: 'Male' }),
  }).then((r) => r.json());
  const petId = petRes.pet_id;

  const qrRes = await fetch(`${BASE}/tracking/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
    body: JSON.stringify({ pet_id: petId }),
  }).then((r) => r.json());

  const d = new Date();
  d.setDate(d.getDate() + 600 + Math.floor(Math.random() * 60));
  const bookingDate = d.toISOString().slice(0, 10);
  const timeSlot = TIME_SLOTS[Math.floor(Math.random() * TIME_SLOTS.length)];
  const submitRes = await fetch(`${BASE}/booking/submit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
    body: JSON.stringify({ pet_id: petId, service_type: 'grooming', booking_date: bookingDate, time_slot: timeSlot, size: 'Dog Small (7kg & Below)', type_option: 'Bath & Blow-Dry / Full Shave Only' }),
  }).then((r) => r.json());
  if (!submitRes.success) return null;

  const confirmRes = await fetch(`${BASE}/booking/manage/${submitRes.booking_id}/confirm`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${fdToken}` },
  }).then((r) => r.json());
  if (!confirmRes.success) return null;

  const checkInRes = await fetch(`${BASE}/tracking/check-in`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${fdToken}` },
    body: JSON.stringify({ qr_string: qrRes.qr_string, service_request_id: confirmRes.service_request_id }),
  }).then((r) => r.json());
  if (!checkInRes.success) return null;
  return checkInRes.data.assigned_kennel.kennel_id;
}

test.describe('Bulk kennel check-out (test-infrastructure endpoint)', () => {
  test.skip(
    !fs.existsSync(petOwnerAuthFile) || !fs.existsSync(fdAuthFile) || !fs.existsSync(boAuthFile),
    'Pet Owner / Front Desk / Business Owner test credentials not available.'
  );

  test('Business Owner releases multiple real kennels in one call; each kennel_id is reported individually and a bad id never aborts the batch', async () => {
    test.setTimeout(60000);
    const poToken = readToken(petOwnerAuthFile);
    const fdToken = readToken(fdAuthFile);
    const boToken = readToken(boAuthFile);

    const kennelA = await checkInFreshPet(poToken, fdToken, 'Bulk Release Pet A');
    const kennelB = await checkInFreshPet(poToken, fdToken, 'Bulk Release Pet B');
    expect(kennelA, 'a real kennel genuinely occupied by a fresh check-in').toBeTruthy();
    expect(kennelB).toBeTruthy();

    const fakeId = '00000000-0000-0000-0000-000000000000';
    // kennelA appears twice -- the second occurrence lands after the first
    // has already released it within the SAME batch, exercising the
    // "already available" per-item failure path, not just a not-found one.
    const res = await fetch(`${BASE}/tracking/check-out-bulk`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${boToken}` },
      body: JSON.stringify({ kennel_ids: [kennelA, kennelB, fakeId, kennelA] }),
    }).then((r) => r.json());

    expect(res.success).toBe(true);
    expect(res.released_count).toBe(2);
    expect(res.failed_count).toBe(2);
    expect(res.results).toHaveLength(4);
    expect(res.results.filter((r) => r.success).map((r) => r.kennel_id).sort()).toEqual([kennelA, kennelB].sort());
    expect(res.results.find((r) => r.kennel_id === fakeId)?.success).toBe(false);

    // Ground truth: both real kennels are actually free now, not just
    // reported as released.
    const occupied = await fetch(`${BASE}/tracking/kennels?status=occupied&page=1&page_size=50`, {
      headers: { Authorization: `Bearer ${fdToken}` },
    }).then((r) => r.json());
    const occupiedIds = (occupied.data || []).map((k) => k.kennel_id);
    expect(occupiedIds).not.toContain(kennelA);
    expect(occupiedIds).not.toContain(kennelB);
  });

  test('Front Desk is blocked from the bulk release endpoint -- Business Owner only, same as the single check-out\'s own role gate', async () => {
    const fdToken = readToken(fdAuthFile);
    const res = await fetch(`${BASE}/tracking/check-out-bulk`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${fdToken}` },
      body: JSON.stringify({ kennel_ids: ['00000000-0000-0000-0000-000000000000'] }),
    });
    expect(res.status).toBe(403);
  });
});
