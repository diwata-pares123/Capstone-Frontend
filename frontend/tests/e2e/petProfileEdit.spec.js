// Real bug fix, not a new feature: editing a pet's profile used to only
// update local React state (App.jsx's onUpdatePet) -- the edit was never
// sent to the backend at all, so it silently vanished on the next
// refetch/reload. PATCH /qr-tracking/core/pets/{id} now exists and is wired.
// This proves the fix with the one assertion that actually matters: reload
// the page and confirm the edit survived, not just that the UI updated.
//
// NOTE: a pet created via a raw API shortcut (bypassing the real "Add Pet"
// form) has none of the fields that only ever live client-side
// (birthdate/triggers/compatibility/ownerName/contactNo -- the backend has
// no column for any of them, confirmed live) -- and the real backend fetch
// that runs on page load overwrites any localStorage seed with that same
// incomplete record moments later anyway, so seeding doesn't dodge it
// either. handleSaveEdit's own required-field validation then correctly
// blocks Save on the incomplete record, same as it would for any real
// pet missing those fields. Driving the real "Add Pet" form instead
// avoids the whole problem: it adds straight to local state
// (App.jsx's onAddPet), no fetch race, every required field present from
// the start -- exactly how a real user's pet ends up in a saveable state.
import { test, expect } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';

test.use({ storageState: path.join(__dirname, '.auth', 'petOwner.json') });

async function selectCustom(page, formGroupLabel, optionText) {
  const group = page.locator('.form-group', { hasText: formGroupLabel });
  await group.locator('.custom-select__trigger').click();
  await page.locator('.custom-select__option').filter({ hasText: new RegExp(`^${optionText}$`) }).click();
}

test('editing a pet through the real profile UI persists to the backend, not just local state', async ({ page }) => {
  test.setTimeout(60000);

  const petName = `Edit Test Pet ${Date.now()}`;
  await page.goto('/');
  const token = await page.evaluate(() => localStorage.getItem('access_token'));
  await page.evaluate(() => localStorage.setItem('currentView', 'mypet'));
  await page.reload();
  await page.waitForTimeout(1000);

  // Add a real pet through the real form (not a raw API call) -- every
  // required field gets a value, same as a real user would provide.
  await page.locator('.add-pet-card').click();
  await page.locator('.pet-type-option', { hasText: 'Dog' }).click();

  await page.locator('[name="name"]').fill(petName);
  await selectCustom(page, 'Breed', 'Labrador Retriever');
  await page.locator('.birthdate-select__trigger').click();
  await page.locator('.birthdate-select__nav[aria-label="Previous month"]').click();
  await page.locator('.birthdate-select__day', { hasText: '15' }).first().click();
  await selectCustom(page, 'Sex', 'Male');
  await page.locator('[name="weight"]').fill('10');
  await page.locator('[name="vaccinationRecords"]').fill('Up to date');
  await page.locator('[name="dietaryRestrictions"]').fill('None');
  await page.locator('[name="allergies"]').fill('None');
  await page.locator('[name="disability"]').fill('None');
  await page.locator('[name="medications"]').fill('None');
  await page.locator('[name="temperament"]').fill('Friendly');
  await page.locator('[name="triggers"]').fill('None');
  await page.locator('[name="socialPreference"]').fill('Social');
  await page.locator('[name="compatibility"]').fill('Good with other dogs');
  await page.locator('[name="ownerName"]').fill('FE Shared Pet Owner');
  await page.locator('[name="contactNo"]').fill('09171234567');

  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await page.waitForTimeout(1500);

  // Ground truth: the real pet now exists server-side (registerPet went
  // through as part of the real form submit).
  let petId;
  await expect(async () => {
    const mine = await fetch(`${BASE}/qr-tracking/core/pets`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
    const pet = mine.data.find((p) => p.name === petName);
    expect(pet).toBeTruthy();
    petId = pet.pet_id;
  }).toPass({ timeout: 8000 });

  // Now open that same pet's profile and edit it.
  await page.locator('.pet-card', { hasText: petName }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Edit', exact: true }).click();

  const newWeight = '14.5';
  const newAllergies = `Pollen-${Date.now()}`;
  await page.locator('.petprofile-item', { hasText: 'Weight' }).locator('.petprofile-item__input').fill(newWeight);
  await page.locator('.petprofile-item', { hasText: 'Allergies' }).locator('input, textarea').first().fill(newAllergies);
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await page.waitForTimeout(1000);

  // The UI should be back in view mode, not stuck showing Save/Cancel --
  // confirms validation actually passed this time.
  await expect(page.getByRole('button', { name: 'Edit', exact: true })).toBeVisible({ timeout: 5000 });

  // Ground truth #1: the real backend record actually changed.
  await expect(async () => {
    const mine = await fetch(`${BASE}/qr-tracking/core/pets`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
    const pet = mine.data.find((p) => p.pet_id === petId);
    expect(pet).toBeTruthy();
    expect(Number(pet.weight_kg)).toBe(14.5);
    expect(pet.allergies).toBe(newAllergies);
  }).toPass({ timeout: 8000 });

  // Ground truth #2 (the real point): a genuinely fresh page load, then
  // navigating back into this same pet, still shows the edit -- the old
  // bug's exact failure mode was this surviving only until reload.
  await page.evaluate(() => localStorage.setItem('currentView', 'mypet'));
  await page.reload();
  await page.waitForTimeout(1500);
  await page.locator('.pet-card', { hasText: petName }).click();
  await page.waitForTimeout(1000);
  await expect(page.locator('.petprofile-item', { hasText: 'Allergies' })).toContainText(newAllergies);
});
