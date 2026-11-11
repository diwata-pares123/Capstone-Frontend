// Regression test for a real bug caught while reconciling this pass's
// manager/business-owner UI revisions: the new shared PetQrCode component
// generated a fake, actually-scannable QR code (encoding a plain
// "Pet ID: X | Name: Y" string nothing on the backend could look up) for any
// pet with no real backend-issued QR. This is the exact same class of bug
// already fixed once earlier this session for this same screen -- reverted
// to an honest placeholder instead of claiming a pet is QR-trackable when
// it isn't.
//
// Note: the real backend now auto-generates a real qr_code_url for every
// *newly created* pet (confirmed live via qr-tracking/core/pets/all), so the
// no-QR state can no longer be produced by registering a fresh pet. It is
// still real, though -- confirmed live that ~140 pre-existing pets (legacy
// fixtures predating the auto-QR behavior) still have a null qr_code_url --
// so the no-QR case below targets one of those real, stable fixtures.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const mgrAuthFile = path.join(__dirname, '.auth', 'manager.json');
const poAuthFile = path.join(__dirname, '.auth', 'petOwner.json');
test.use({ storageState: fs.existsSync(mgrAuthFile) ? mgrAuthFile : undefined });

const NO_QR_PET_NAME = 'Confirm Guard Dog';

async function openPetProfile(page, petName) {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('currentView', 'manager'));
  await page.reload();
  await page.getByRole('button', { name: 'Pet Profiles', exact: true }).click({ timeout: 15000 });
  await page.getByPlaceholder('Search by Pet ID, name, breed, type, or owner...').fill(petName);
  const row = page.locator('tr', { hasText: petName });
  await expect(row).toBeVisible({ timeout: 15000 });
  await row.getByRole('button', { name: 'View' }).click();
  await expect(page.getByRole('heading', { name: petName })).toBeVisible({ timeout: 10000 });
}

test('a real pet with no backend QR shows the honest placeholder, never a fake generated scannable code', async ({ page }) => {
  test.skip(!fs.existsSync(mgrAuthFile), 'No Manager test credential available.');

  await openPetProfile(page, NO_QR_PET_NAME);

  // The honest placeholder: an aria-labelled "no QR yet" indicator, never an
  // <img> (a real backend code) and never a generated QR matrix.
  await expect(page.getByRole('img', { name: `No QR code yet for ${NO_QR_PET_NAME}` })).toBeVisible();
  await expect(page.getByRole('img', { name: `QR code for ${NO_QR_PET_NAME}` })).toHaveCount(0);
});

test('a pet with a real backend QR shows the real backend-issued image, not a placeholder', async ({ page }) => {
  test.skip(!fs.existsSync(mgrAuthFile) || !fs.existsSync(poAuthFile), 'Manager / Pet Owner test credentials not available.');

  const poSession = JSON.parse(fs.readFileSync(poAuthFile, 'utf-8'));
  const poToken = poSession.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;

  // Every newly created pet gets a real qr_code_url from the backend at
  // creation time (confirmed live), so a fresh pet is a reliable real-QR
  // fixture.
  const petName = `E2E Real QR Pet ${Date.now()}`;
  const petRes = await fetch(`${BASE}/qr-tracking/core/pets`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${poToken}` },
    body: JSON.stringify({ name: petName, species: 'Dog', breed: 'Mixed', age: 2, weight: 10, sex: 'Male' }),
  }).then((r) => r.json());
  expect(petRes.success).toBe(true);

  await openPetProfile(page, petName);

  const realImg = page.getByRole('img', { name: `QR code for ${petName}` });
  await expect(realImg).toBeVisible();
  await expect(realImg).toHaveAttribute('src', /^https:\/\/api\.qrserver\.com\//);
  await expect(page.getByRole('img', { name: `No QR code yet for ${petName}` })).toHaveCount(0);
});
