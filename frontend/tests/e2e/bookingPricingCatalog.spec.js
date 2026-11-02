// GAP FIX: ServiceBookingPage.jsx used to carry its own hardcoded copy of
// every size/type_option/price (GROOMING_PRICING, HOTEL_PRICING, etc.) --
// a duplicate of the real source of truth, GET /booking/pricing-catalog,
// which the backend itself uses to compute every total_price server-side.
// applyLiveCatalog() (ServiceBookingPage.jsx) now overlays that real
// response onto the form -- labels/groupings/notes stay FE-owned (the
// backend has no equivalent), but every price and valid-option list is now
// the real backend data, with the hardcoded config kept only as a fallback
// if the fetch hasn't resolved yet or fails.
import { test, expect } from '@playwright/test';

const BASE = 'http://localhost:3000/api';
const FRONTEND = 'http://localhost:5173';

async function signUpAndLogin(label) {
  const email = `fe-e2e-${label}-${Date.now()}@mailinator.com`;
  const password = 'TestPass123!';
  await fetch(`${BASE}/auth/signup`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, name: `FE E2E ${label}` }),
  }).then((r) => r.json());
  const login = await fetch(`${BASE}/auth/login`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  }).then((r) => r.json());
  return { token: login?.data?.access_token, userId: login?.data?.user?.user_id, name: `FE E2E ${label}` };
}

async function loginAsPage(page, { token, userId, name }, currentView) {
  await page.goto('/');
  await page.evaluate(({ token, userId, name, currentView }) => {
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('role', 'pet_owner');
    localStorage.setItem('userName', name);
    localStorage.setItem('access_token', token);
    localStorage.setItem('user_id', userId || '');
    localStorage.setItem('currentView', currentView);
  }, { token, userId, name, currentView });
  await page.reload();
}

test('the real booking form fetches GET /booking/pricing-catalog and drives its prices from the real response, not the hardcoded fallback', async ({ page }) => {
  const account = await signUpAndLogin('catalog');
  expect(account.token).toBeTruthy();

  const realCatalog = await fetch(`${BASE}/booking/pricing-catalog`, { headers: { Authorization: `Bearer ${account.token}` } }).then((r) => r.json());
  expect(realCatalog.success).toBe(true);
  const realMediumFull = realCatalog.data.grooming.pricing_table['Dog Medium (7.01kg - 12kg)']['Full Grooming'];
  const realMediumBath = realCatalog.data.grooming.pricing_table['Dog Medium (7.01kg - 12kg)']['Bath & Blow-Dry / Full Shave Only'];

  const catalogRequests = [];
  page.on('request', (req) => { if (req.url().includes('/booking/pricing-catalog')) catalogRequests.push(req.url()); });

  await loginAsPage(page, account, 'booking');
  await page.waitForTimeout(1500); // let the catalog fetch resolve before reading prices
  expect(catalogRequests.length).toBeGreaterThan(0);

  await page.getByRole('button', { name: /Dog Medium/ }).click();
  await expect(page.getByText(`₱${realMediumFull.toLocaleString()}`).first()).toBeVisible({ timeout: 10000 });
  await expect(page.getByText(`₱${realMediumBath.toLocaleString()}`).first()).toBeVisible();

  // Real add-on price (Nail Trim & File) also comes from the real catalog,
  // read from the nested per-service add_ons, not the deprecated flat root.
  const realNailTrim = realCatalog.data.grooming.add_ons.nail_trim_file;
  await expect(page.locator('.add-on-item', { hasText: 'Nail Trim & File' })).toContainText(`₱${realNailTrim}`);
});

test('a shared add-on key resolves to the correct service-specific price, not the deprecated flat/ambiguous one', async ({ page }) => {
  // GAP FIX: boarding's "Medication Administration" and vet's own
  // "Medication" share the raw key "medication" -- the backend's real
  // computeBookingPrice() resolves this per service_type, and the catalog
  // endpoint now nests add_ons the same way (grooming.add_ons,
  // boarding.add_ons, vet_consultations.add_ons, daycare.add_ons) so a
  // client can too. The deprecated flat catalog.add_ons.medication always
  // returns boarding's null -- this proves the form reads the correct
  // nested value for vet specifically, not that ambiguous one.
  const account = await signUpAndLogin('medication');
  const realCatalog = await fetch(`${BASE}/booking/pricing-catalog`, { headers: { Authorization: `Bearer ${account.token}` } }).then((r) => r.json());
  const realVetMedicationPrice = realCatalog.data.vet_consultations.add_ons.medication;
  expect(realVetMedicationPrice).toBe(300);
  expect(realCatalog.data.add_ons.medication).toBeNull(); // the deprecated flat root stays ambiguous by construction

  await page.goto('/');
  await page.evaluate(({ token, userId, name }) => {
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('role', 'pet_owner');
    localStorage.setItem('userName', name);
    localStorage.setItem('access_token', token);
    localStorage.setItem('user_id', userId || '');
    localStorage.setItem('currentView', 'vet');
  }, account);
  await page.reload();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Book Consultation' }).click();
  await page.waitForTimeout(1500);

  await expect(page.locator('.add-on-item', { hasText: 'Medication' })).toContainText(`₱${realVetMedicationPrice}`);
});

test('a real grooming booking still submits correctly after the catalog refactor, and the real charged total matches the on-screen preview', async ({ page }) => {
  const account = await signUpAndLogin('catalogsubmit');
  const petName = `CatalogSubmit Pet ${Date.now()}`;

  await loginAsPage(page, account, 'booking');
  await page.waitForTimeout(1500);

  const petRes = await fetch(`${BASE}/qr-tracking/core/pets`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${account.token}` },
    body: JSON.stringify({ name: petName, species: 'Dog', breed: 'Mixed', age: 2, weight: 10, sex: 'Male' }),
  }).then((r) => r.json());
  expect(petRes.success).toBe(true);
  await page.evaluate(({ userName, petId, petName }) => {
    localStorage.setItem(`pawsitive_pets_${userName}`, JSON.stringify([{ id: petId, name: petName, type: 'Dog', breed: 'Mixed', age: '2 years old', weight: '10 kg' }]));
  }, { userName: account.name, petId: petRes.pet_id, petName });
  await page.reload();
  await page.waitForTimeout(1500);

  const monthsAhead = 2 + Math.floor(Math.random() * 10);
  for (let i = 0; i < monthsAhead; i += 1) await page.locator('.calendar-nav').nth(1).click();
  const enabledDays = page.locator('.calendar-day:not([disabled])');
  await enabledDays.nth(Math.floor(Math.random() * (await enabledDays.count()))).click();
  const enabledSlots = page.locator('.slot-btn:not([disabled])');
  await enabledSlots.nth(Math.floor(Math.random() * (await enabledSlots.count()))).click();

  await page.locator('.pet-card', { hasText: petName }).click();
  await page.getByRole('button', { name: /Dog Medium/ }).click();
  await page.getByRole('button', { name: /Full Grooming/ }).click();
  await page.locator('.waiver-box input[type="checkbox"]').check();
  await page.getByLabel('Upload Signed Waiver').setInputFiles('tests/e2e/fixtures/dummy-waiver.png');

  const previewTotalText = await page.locator('.summary-row', { hasText: 'Total Service Cost' }).locator('.summary-row__value').textContent();

  const submitBtn = page.locator('button.submit-btn');
  await expect(submitBtn).toBeEnabled();
  await submitBtn.click();

  await expect(async () => {
    const res = await fetch(`${BASE}/booking/my-bookings?page_size=50`, { headers: { Authorization: `Bearer ${account.token}` } }).then((r) => r.json());
    const booking = res.data.find((b) => b.pet_name === petName);
    expect(booking).toBeTruthy();
    expect(`₱${booking.total_price.toLocaleString()}`).toBe(previewTotalText.trim());
  }).toPass({ timeout: 10000 });
});

test('if the catalog fetch fails, the form falls back to the hardcoded config instead of breaking', async ({ page }) => {
  const account = await signUpAndLogin('catalogfallback');
  await page.route('**/booking/pricing-catalog', (route) => route.abort());
  await loginAsPage(page, account, 'booking');
  await page.waitForTimeout(1500);

  // The form still renders real, usable pricing chips (the hardcoded
  // fallback values), not a blank/broken page.
  await page.getByRole('button', { name: /Dog Medium/ }).click();
  await expect(page.getByText('₱700').first()).toBeVisible({ timeout: 10000 });
});
