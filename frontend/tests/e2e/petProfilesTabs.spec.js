// Regression coverage for this pass's Pet Profiles fixes, across both views
// that share the real staff-wide pet list (GET /qr-tracking/core/pets/all):
// Manager's Type tabs are now derived live from real species values
// (case-merged -- confirmed live, real records have both "Dog" and "dog"),
// and Attendant/Groomer's dead "FILTER BY STATUS" section (every real pet's
// status is hardcoded "Active" server-side, so none of those checkboxes
// could ever match anything) was removed rather than left looking
// functional while silently broken; its search was also expanded to match
// breed/type, not just name/owner.
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'http://localhost:3000/api';
const managerAuthFile = path.join(__dirname, '.auth', 'manager.json');
const attendantAuthFile = path.join(__dirname, '.auth', 'attendant.json');
const petOwnerAuthFile = path.join(__dirname, '.auth', 'petOwner.json');

async function registerUniquePet(species) {
  const session = JSON.parse(fs.readFileSync(petOwnerAuthFile, 'utf-8'));
  const token = session.origins?.[0]?.localStorage?.find((kv) => kv.name === 'access_token')?.value;
  const uniqueBreed = `ZZ-TestBreed-${Date.now()}`;
  const petName = `PetProfilesTabsPet ${Date.now()}`;
  const res = await fetch(`${BASE}/qr-tracking/core/pets`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ name: petName, species, breed: uniqueBreed, age: 2, weight: 10, sex: 'Male' }),
  }).then((r) => r.json());
  return { petName, uniqueBreed, success: res.success };
}

test.describe('Manager: Type tabs case-merge real species values and genuinely filter', () => {
  test.use({ storageState: fs.existsSync(managerAuthFile) ? managerAuthFile : undefined });

  test('Dog tab shows a real Dog pet, Cat tab hides it even with the same search term', async ({ page }) => {
    test.skip(!fs.existsSync(managerAuthFile) || !fs.existsSync(petOwnerAuthFile), 'Manager/Pet Owner test credentials not available.');

    const { petName, success } = await registerUniquePet('Dog');
    expect(success).toBe(true);

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'manager'));
    await page.reload();

    await page.getByRole('button', { name: 'Pet Profiles', exact: true }).click();
    await page.waitForTimeout(1200);

    const tabs = page.locator('.pet-profiles-tabs');
    await expect(tabs.getByRole('button', { name: 'Dog', exact: true })).toBeVisible();
    await expect(tabs.getByRole('button', { name: 'Cat', exact: true })).toBeVisible();
    // Case-merge: a lowercase-only duplicate tab must never appear alongside it.
    await expect(tabs.getByRole('button', { name: 'dog', exact: true })).toHaveCount(0);
    await expect(tabs.getByRole('button', { name: 'cat', exact: true })).toHaveCount(0);

    await page.getByPlaceholder('Search by Pet ID, name, breed, type, or owner...').fill(petName);
    await tabs.getByRole('button', { name: 'Dog', exact: true }).click();
    await page.waitForTimeout(400);
    await expect(page.locator('.dashboard-table__body')).toContainText(petName);

    // The real point: switching to a tab the pet does NOT belong to, with
    // the same search term, must filter it out -- proving the tab is a real
    // AND condition with search, not just a label.
    await tabs.getByRole('button', { name: 'Cat', exact: true }).click();
    await page.waitForTimeout(400);
    await expect(page.locator('.dashboard-table__body')).toContainText('No data available');
  });
});

test.describe('Attendant/Groomer: dead "FILTER BY STATUS" section is gone, and search now matches breed too', () => {
  test.use({ storageState: fs.existsSync(attendantAuthFile) ? attendantAuthFile : undefined });

  test('FILTER BY STATUS is gone, real filters remain, and search matches a pet by breed', async ({ page }) => {
    test.skip(!fs.existsSync(attendantAuthFile) || !fs.existsSync(petOwnerAuthFile), 'Attendant/Pet Owner test credentials not available.');

    const { petName, uniqueBreed, success } = await registerUniquePet('Dog');
    expect(success).toBe(true);

    await page.goto('/');
    await page.evaluate(() => localStorage.setItem('currentView', 'grommer_attendant'));
    await page.reload();

    await page.getByText('Pet Profiles', { exact: true }).first().click();
    await page.waitForTimeout(1200);

    await expect(page.getByPlaceholder('Search by pet name, owner, breed, or type...')).toBeVisible();
    await expect(page.getByText('FILTER BY STATUS')).toHaveCount(0);

    await page.getByRole('button', { name: 'Filters' }).click();
    await expect(page.getByText('FILTER BY STATUS')).toHaveCount(0);
    await expect(page.getByText('NEEDS ATTENTION')).toBeVisible();
    await expect(page.getByText('Missing QR Code')).toBeVisible();
    await expect(page.getByText('Missing Vax Records')).toBeVisible();
    await page.getByRole('button', { name: 'Filters' }).click();

    await page.getByPlaceholder('Search by pet name, owner, breed, or type...').fill(uniqueBreed);
    await page.waitForTimeout(400);
    await expect(page.locator('.petprofiles-list')).toContainText(petName);

    await page.getByPlaceholder('Search by pet name, owner, breed, or type...').fill('zzz-nonexistent-breed-zzz');
    await page.waitForTimeout(400);
    await expect(page.getByText('No pets found.')).toBeVisible();
  });
});
