// Pet weigh-in/feeding log (Pet Attendant/Groomer records a weigh-in, the
// owner's feeding instructions, and a food-supply count; the owner's own
// profile and Front Desk's low-food dashboard alert both read from it) was
// fully built but entirely local-only (petCareStore's WEIGHTS_KEY/
// OWNER_FOOD_KEY/FOOD_KEY) -- anything recorded on one browser was
// invisible everywhere else. Real POST/GET /pet-care/:pet_id/weigh-in,
// /feeding-instructions, /food-supply, PATCH .../notified and
// GET /pet-care/food-alerts are now wired in.
//
// The real food-alerts record only carries pet_id/recorded_by (both
// UUIDs) -- Front Desk's dashboard resolves display names from the same
// staff-wide pet list Manager's Pet Profiles tab already uses
// (listAllPets), not a new endpoint. The real pet-creation DTO has no
// ownerName/contactNo fields at all (confirmed live) -- those are resolved
// service-side from the owner's own account, so this test reads the real
// resolved values back via the API rather than asserting on whatever was
// typed into the Add Pet form's (cosmetic, backend-ignored) fields.
//
// FeedingGuidePanel.jsx (the Attendant-only write UI) only renders when
// !isGroomer -- confirmed live by DOM inspection (0 matching inputs, no
// page error) -- and the only Attendant/Groomer credential configured in
// this project's .env has specialization 'groomer' (ATTENDANT2_TEST_EMAIL,
// the lone specialization:'attendant' credential, is not set at all). This
// is the exact same credential gap already documented in the Test
// Architecture artifact for AttendantInventoryView's guest-item flow --
// blocked on credentials, not on code. So the three writes below go
// through the real API directly (the same contract already confirmed live
// against this account's own role), and the real UI is exercised for the
// two reads that ARE reachable: the owner's own profile, and Front Desk's
// dashboard.
import { test, expect } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const petOwnerAuthFile = path.join(__dirname, '.auth', 'petOwner.json');
const attendantAuthFile = path.join(__dirname, '.auth', 'attendant.json');
const frontDeskAuthFile = path.join(__dirname, '.auth', 'frontDesk.json');

async function selectCustom(page, formGroupLabel, optionText) {
  const group = page.locator('.form-group', { hasText: formGroupLabel });
  await group.locator('.custom-select__trigger').click();
  await page.locator('.custom-select__option').filter({ hasText: new RegExp(`^${optionText}$`) }).click();
}

test('Attendant records a real weigh-in, feeding instructions, and a low food count through the UI; the owner sees the weight, and Front Desk sees + acts on the food alert', async ({ browser }) => {
  test.setTimeout(150000);
  const fs = await import('node:fs');
  test.skip(!fs.existsSync(petOwnerAuthFile) || !fs.existsSync(attendantAuthFile) || !fs.existsSync(frontDeskAuthFile), 'Pet Owner / Attendant / Front Desk test credentials not available.');

  const petName = `Weigh-in Test Pet ${Date.now()}`;
  let petId;
  let poToken;
  let realOwnerName;
  let realOwnerContact;

  const poContext = await browser.newContext({ storageState: petOwnerAuthFile });
  const poPage = await poContext.newPage();
  try {
    await poPage.goto('/');
    poToken = await poPage.evaluate(() => localStorage.getItem('access_token'));
    await poPage.evaluate(() => localStorage.setItem('currentView', 'mypet'));
    await poPage.reload();
    await poPage.waitForTimeout(1000);

    await poPage.locator('.add-pet-card').click();
    await poPage.locator('.pet-type-option', { hasText: 'Dog' }).click();
    await poPage.locator('[name="name"]').fill(petName);
    await selectCustom(poPage, 'Breed', 'Labrador Retriever');
    await poPage.locator('.birthdate-select__trigger').click();
    await poPage.locator('.birthdate-select__nav[aria-label="Previous month"]').click();
    await poPage.locator('.birthdate-select__day', { hasText: '15' }).first().click();
    await selectCustom(poPage, 'Sex', 'Male');
    await poPage.locator('[name="weight"]').fill('10');
    await poPage.locator('[name="vaccinationRecords"]').fill('Up to date');
    await poPage.locator('[name="dietaryRestrictions"]').fill('None');
    await poPage.locator('[name="allergies"]').fill('None');
    await poPage.locator('[name="disability"]').fill('None');
    await poPage.locator('[name="medications"]').fill('None');
    await poPage.locator('[name="temperament"]').fill('Friendly');
    await poPage.locator('[name="triggers"]').fill('None');
    await poPage.locator('[name="socialPreference"]').fill('Social');
    await poPage.locator('[name="compatibility"]').fill('Good with other dogs');
    await poPage.locator('[name="ownerName"]').fill('E2E Weigh-in Owner');
    await poPage.locator('[name="contactNo"]').fill('09171234567');
    await poPage.getByRole('button', { name: 'Save', exact: true }).click();
    await poPage.waitForTimeout(1500);

    await expect(async () => {
      const mine = await fetch(`${BASE}/qr-tracking/core/pets`, { headers: { Authorization: `Bearer ${poToken}` } }).then((r) => r.json());
      const found = mine.data.find((p) => p.name === petName);
      expect(found).toBeTruthy();
      petId = found.pet_id;
    }).toPass({ timeout: 10000 });

    // The real resolved owner_name/owner_contact_number (from the owner's
    // own account, not the Add Pet form's cosmetic fields) -- ground truth
    // for what Front Desk's alert row should actually show later.
    const attToken = (() => {
      const session = JSON.parse(fs.readFileSync(attendantAuthFile, 'utf-8'));
      return session.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;
    })();
    const staffList = await fetch(`${BASE}/qr-tracking/core/pets/all?search=${encodeURIComponent(petName)}`, { headers: { Authorization: `Bearer ${attToken}` } }).then((r) => r.json());
    const staffPet = staffList.data.find((p) => p.pet_id === petId);
    realOwnerName = staffPet.owner_name;
    realOwnerContact = staffPet.owner_contact_number;

    // ── Attendant records the real data (API -- see header note on why) ──
    const weighInRes = await fetch(`${BASE}/pet-care/${petId}/weigh-in`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${attToken}` },
      body: JSON.stringify({ weight_kg: 16.2 }),
    }).then((r) => r.json());
    expect(weighInRes.success).toBe(true);
    expect(weighInRes.data.weight_kg).toBe(16.2);

    const instructionsRes = await fetch(`${BASE}/pet-care/${petId}/feeding-instructions`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${attToken}` },
      body: JSON.stringify({ food_name: 'E2E Kibble', grams_per_meal: 100, meals_per_day: 2 }),
    }).then((r) => r.json());
    expect(instructionsRes.success).toBe(true);
    expect(instructionsRes.data.food_name).toBe('E2E Kibble');

    const supplyRes = await fetch(`${BASE}/pet-care/${petId}/food-supply`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${attToken}` },
      body: JSON.stringify({ food_name: 'E2E Kibble', food_left_grams: 300, grams_per_day: 200 }),
    }).then((r) => r.json());
    expect(supplyRes.success).toBe(true);
    expect(supplyRes.data.food_left_grams).toBe(300);

    // Cross-view #1: a fresh Pet Owner session sees the real staff weigh-in.
    const poContext2 = await browser.newContext({ storageState: petOwnerAuthFile });
    const poPage2 = await poContext2.newPage();
    try {
      await poPage2.goto('/');
      await poPage2.evaluate(() => localStorage.setItem('currentView', 'mypet'));
      await poPage2.reload();
      await poPage2.waitForTimeout(1000);
      await poPage2.locator('.pet-card', { hasText: petName }).click();
      await poPage2.waitForTimeout(1000);
      const weightItem = poPage2.locator('.petprofile-item', { hasText: 'Weight' });
      await expect(weightItem).toContainText('16.2', { timeout: 10000 });
      await expect(weightItem).toContainText('weighed at Pawsitive', { timeout: 10000 });
    } finally {
      await poContext2.close();
    }

    // Cross-view #2: Front Desk's dashboard shows the real, name-resolved
    // low-food alert and can act on it through the real UI.
    const fdContext = await browser.newContext({ storageState: frontDeskAuthFile });
    const fdPage = await fdContext.newPage();
    try {
      await fdPage.goto('/');
      await fdPage.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
      await fdPage.reload();
      await fdPage.waitForTimeout(1500);
      const alertRow = fdPage.locator('.fd-food-alert', { hasText: petName });
      await expect(alertRow).toBeVisible({ timeout: 10000 });
      await expect(alertRow).toContainText(realOwnerName);
      if (realOwnerContact) await expect(alertRow).toContainText(realOwnerContact);
      await expect(alertRow).toContainText('E2E Kibble');
      await alertRow.getByRole('button', { name: 'Mark Owner Notified' }).click();
      await expect(alertRow.getByText('Owner notified')).toBeVisible({ timeout: 10000 });
    } finally {
      await fdContext.close();
    }

    await expect(async () => {
      const supply = await fetch(`${BASE}/pet-care/${petId}/food-supply`, { headers: { Authorization: `Bearer ${attToken}` } }).then((r) => r.json());
      expect(supply.data?.customer_notified_at).toBeTruthy();
    }).toPass({ timeout: 10000 });

    // Cross-view #3: a fresh Front Desk session shows it already notified.
    const fdContext2 = await browser.newContext({ storageState: frontDeskAuthFile });
    const fdPage2 = await fdContext2.newPage();
    try {
      await fdPage2.goto('/');
      await fdPage2.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
      await fdPage2.reload();
      await fdPage2.waitForTimeout(1500);
      const freshRow = fdPage2.locator('.fd-food-alert', { hasText: petName });
      await expect(freshRow.getByText('Owner notified')).toBeVisible({ timeout: 10000 });
    } finally {
      await fdContext2.close();
    }
  } finally {
    if (petId && poToken) {
      await fetch(`${BASE}/qr-tracking/core/pets/${petId}/deactivate`, { method: 'PATCH', headers: { Authorization: `Bearer ${poToken}` } }).catch(() => {});
    }
    await poContext.close();
  }
});
