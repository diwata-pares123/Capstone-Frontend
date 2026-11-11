// Real bug fix, not a new feature: App.jsx's PetProfilePage call site passed
// the raw, unmapped `bookings` array (only ever pending/confirmed/cancelled)
// instead of `apiMyBookings` (which already prefers the real
// service_request_status, same GAP FIX as My Bookings/Leave Feedback).
// findPetBooking -> normalizeStatus could therefore never see a real
// check-in/check-out, so "Track" only ever showed real content for a
// local-demo booking. Confirmed by reading PetProfilePage.jsx/App.jsx
// directly, not guessed. Setup reuses the exact same proven
// create-pet -> submit -> confirm -> check-in -> check-out pipeline already
// passing in frontdeskConfirmCheckinCheckout.spec.js.
import { test, expect } from '@playwright/test';

test('a real checked-out booking makes the owner\'s own pet profile show live Completed status, not the generic idle state', async ({ browser }) => {
  test.setTimeout(120000);

  const ownerEmail = `fe-e2e-track-owner-${Date.now()}@mailinator.com`;
  const ownerPassword = 'TestPass123!';
  await fetch('http://localhost:3000/api/auth/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: ownerEmail, password: ownerPassword, name: 'FE E2E Track Owner' }),
  }).then((r) => r.json());
  const ownerLogin = await fetch('http://localhost:3000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: ownerEmail, password: ownerPassword }),
  }).then((r) => r.json());
  const ownerToken = ownerLogin.data.access_token;
  const ownerUserId = ownerLogin.data.user.user_id;
  const ownerName = ownerLogin.data.user.name;

  const petName = `E2E Track Pet ${Date.now()}`;
  const petRes = await fetch('http://localhost:3000/api/qr-tracking/core/pets', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${ownerToken}` },
    body: JSON.stringify({ name: petName, species: 'Dog', breed: 'Mixed', age: 2, weight: 10, sex: 'Male' }),
  }).then((r) => r.json());

  // Without a real QR code, check-in/check-out silently fall through to a
  // local-only fake branch instead of touching the backend at all -- same
  // setup gap already documented and fixed in frontdeskConfirmCheckinCheckout.spec.js.
  await fetch('http://localhost:3000/api/tracking/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${ownerToken}` },
    body: JSON.stringify({ pet_id: petRes.pet_id }),
  }).then((r) => r.json());

  const daysOut = 2 + Math.floor(Math.random() * 300);
  const date = new Date();
  date.setDate(date.getDate() + daysOut);
  const dateStr = date.toISOString().slice(0, 10);
  const hour = 9 + Math.floor(Math.random() * 9);
  const minute = Math.floor(Math.random() * 60);
  const timeStr = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;

  const bookingRes = await fetch('http://localhost:3000/api/booking/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${ownerToken}` },
    body: JSON.stringify({ pet_id: petRes.pet_id, service_type: 'grooming', booking_date: dateStr, time_slot: timeStr, size: 'Dog Large (12.01 kg - 19kg)', type_option: 'Full Grooming' }),
  }).then((r) => r.json());
  expect(bookingRes.success).toBe(true);

  const fs = await import('node:fs');
  const path = await import('node:path');
  const { fileURLToPath } = await import('node:url');
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const fdAuthFile = path.join(__dirname, '.auth', 'frontDesk.json');
  test.skip(!fs.existsSync(fdAuthFile), 'No Front Desk test credential available.');

  // Front Desk drives the real confirm -> check-in -> check-out through the
  // real UI (already-proven flow, reused verbatim).
  const fdContext = await browser.newContext({ storageState: fdAuthFile });
  const fdPage = await fdContext.newPage();
  try {
    await fdPage.goto('/');
    await fdPage.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
    await fdPage.reload();
    await fdPage.locator('.frontdesk-search').fill(petName);
    const row = fdPage.locator('tr', { hasText: petName });
    // GAP FIX (test only): this view refetches the full real booking list
    // (no server-side date filter) on load -- confirmed to genuinely settle
    // around 14-20s under real data volume, same documented slowness as
    // every other real Front Desk list test in this suite.
    await expect(row).toBeVisible({ timeout: 40000 });

    await row.getByRole('button', { name: 'Confirm', exact: true }).click();
    await fdPage.locator('.confirm-modal').getByRole('button', { name: 'Confirm', exact: true }).click();
    await expect(row.getByText('Confirmed ✓')).toBeVisible({ timeout: 30000 });
    // A real confirm success reopens the same modal with a real "assign
    // staff now?" follow-up -- dismiss with "Later" so it doesn't block
    // the next click (same fix as frontdeskConfirmCheckinCheckout.spec.js).
    await fdPage.locator('.confirm-modal').getByRole('button', { name: 'Later', exact: true }).click();

    await row.getByRole('button', { name: 'Check In', exact: true }).click();
    await fdPage.getByRole('button', { name: 'Save & check in' }).click();
    await expect(row.getByText('In Progress', { exact: true })).toBeVisible({ timeout: 30000 });

    await row.getByRole('button', { name: 'Check Out', exact: true }).click();
    await fdPage.locator('.confirm-modal').getByRole('button', { name: 'Check Out', exact: true }).click();
    await expect(row.locator('.status-badge')).toHaveText('Completed', { timeout: 30000 });
  } finally {
    await fdContext.close();
  }

  // Ground truth: the real booking is genuinely completed server-side.
  await expect(async () => {
    const res = await fetch(`http://localhost:3000/api/booking/my-bookings`, { headers: { Authorization: `Bearer ${ownerToken}` } }).then((r) => r.json());
    const match = res.data.find((b) => b.booking_id === bookingRes.booking_id);
    expect(match?.service_request_status).toBe('completed');
  }).toPass({ timeout: 10000 });

  // The real point of this test: the owner's own pet profile now shows real
  // live-tracking content (not the generic idle placeholder), and Track
  // navigates through without error.
  // Injects the exact localStorage keys global-setup.js's own
  // saveStorageStateFor uses for a real logged-in session, rather than
  // guessing at App.jsx's auth-reading keys.
  const poContext = await browser.newContext();
  const poPage = await poContext.newPage();
  try {
    await poPage.goto('/');
    await poPage.evaluate(({ token, email, name, userId }) => {
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('role', 'pet_owner');
      localStorage.setItem('userName', name || '');
      localStorage.setItem('userPhone', '');
      localStorage.setItem('currentUserEmail', email);
      localStorage.setItem('access_token', token);
      localStorage.setItem('user_id', userId || '');
      localStorage.setItem('currentView', 'mypet');
    }, { token: ownerToken, email: ownerEmail, name: ownerName, userId: ownerUserId });
    await poPage.reload();
    await poPage.waitForTimeout(1500);
    await poPage.locator('.pet-card', { hasText: petName }).click();
    await poPage.waitForTimeout(1500);

    const trackingSection = poPage.locator('.live-tracking, [class*="live-tracking"]').first();
    await expect(trackingSection).toContainText('completed', { timeout: 10000 });

    await poPage.getByRole('button', { name: new RegExp(`Track ${petName}`) }).click();
    await expect(poPage.locator('.tracking-stay__title', { hasText: petName })).toBeVisible({ timeout: 10000 });
  } finally {
    await poContext.close();
  }
});
