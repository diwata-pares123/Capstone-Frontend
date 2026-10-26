// Phase 4: the real "Add Pet -> real QR generated" flow. Drives the actual
// 16-field form (pet-type modal, custom breed/sex dropdowns, custom
// birthdate picker, text fields, Save) exactly as a real user would, then
// verifies against the real backend that the new pet actually has a real,
// renderable qr_code_url -- not the client-side placeholder fallback.
import { test, expect } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
test.use({ storageState: path.join(__dirname, '.auth', 'petOwner.json') });

test('a Pet Owner can add a new pet through the real form and gets a real QR', async ({ page }) => {
  await page.goto('/');
  const token = await page.evaluate(() => localStorage.getItem('access_token'));
  await page.evaluate(() => localStorage.setItem('currentView', 'mypet'));
  await page.reload();

  await page.locator('.mypet-empty__btn, .add-pet-card').first().click();
  await page.locator('.pet-type-option', { hasText: 'Dog' }).click();

  const petName = `E2E AddPet ${Date.now()}`;
  await page.locator('input[name="name"]').fill(petName);

  // Breed -- custom dropdown, not a native <select>. Its first menu item is
  // the placeholder itself ("-- Select a Breed --"), not a real choice --
  // clicking plain .first() re-selects the placeholder and silently fails
  // validation (confirmed live: "Please select a breed." stayed on screen).
  await page.locator('.form-group', { hasText: 'Breed' }).locator('.custom-select__trigger').click();
  await page.locator('.custom-select__option:not(.custom-select__option--placeholder)').first().click();

  // Birthdate -- custom calendar dialog. Today/future are disabled (a pet
  // can't be born in the future), so pick day 1, always in the past. Age
  // itself is derived from birthdate -- there is no separate age input
  // anymore (confirmed live: no name="age" field exists in this form).
  await page.locator('.birthdate-select__trigger').click();
  await page.locator('.birthdate-select__day', { hasText: '1' }).first().click();

  await page.locator('.form-group', { hasText: 'Sex' }).locator('.custom-select__trigger').click();
  await page.locator('.custom-select__option:not(.custom-select__option--placeholder)').first().click();

  await page.locator('input[name="weight"]').fill('12');
  await page.locator('input[name="vaccinationRecords"]').fill('Up to date');
  await page.locator('input[name="dietaryRestrictions"]').fill('None');
  await page.locator('input[name="allergies"]').fill('None');
  await page.locator('input[name="disability"]').fill('None');
  await page.locator('input[name="medications"]').fill('None');
  await page.locator('input[name="temperament"]').fill('Friendly');
  await page.locator('input[name="triggers"]').fill('None');
  await page.locator('input[name="socialPreference"]').fill('Social');
  await page.locator('input[name="compatibility"]').fill('Dogs, Cats');
  await page.locator('input[name="ownerName"]').fill('FE E2E Add Pet Owner');
  await page.locator('input[name="contactNo"]').fill('09171234567');

  await page.locator('.pet-form-modal__action-btn--save').click();

  // The real backend call (registerPet -> generateQrCode) happens inside
  // handleSavePet; give it a moment then confirm against the real backend
  // that this exact pet now has a real, renderable qr_code_url -- the
  // actual thing this flow is supposed to produce.
  await expect(async () => {
    const res = await fetch('http://localhost:3000/api/qr-tracking/core/pets?page_size=50', {
      headers: { Authorization: `Bearer ${token}` },
    }).then((r) => r.json());
    expect(res.success).toBe(true);
    const newPet = res.data.find((p) => p.name === petName);
    expect(newPet).toBeTruthy();
    expect(newPet.qr_code_url).toEqual(expect.any(String));
    expect(newPet.qr_code_url.length).toBeGreaterThan(0);
  }).toPass({ timeout: 10000 });

  // UI-side confirmation: the new pet shows up in the list by name (the
  // modal closed and the save actually reflected in the visible app state,
  // not just the backend).
  await expect(page.locator('.pet-card__name', { hasText: petName }).first()).toBeVisible({ timeout: 10000 });
});
