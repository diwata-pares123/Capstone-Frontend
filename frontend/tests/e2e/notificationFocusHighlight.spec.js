// GAP FIX: clicking a notification used to only ever switch tabs --
// confirmed live, a true no-op (nothing visibly happened at all) whenever
// Front Desk was already on the matching tab, even though the notification
// still got marked read right away. Facebook-style fix: a click always
// scrolls to and highlights the exact row the notification is about,
// whether or not the tab itself needed to change.
//
// Client Inquiries is the cleanest fully-local case to prove this against
// end to end (no backend dependency at all, unlike e.g. the real
// inventory-restock notification, which the backend now sends itself and
// doesn't carry a target reference yet -- a separate, later ask). The
// inquiry + its notification are seeded directly into the same
// localStorage keys addInquiry()/notify() themselves write to (same
// established technique this suite already uses for local-store state),
// so this exercises the REAL consuming code -- NotificationBell,
// FrontdeskInquiriesPage, useFocusHighlight -- not a mock of any of it.
import { test, expect } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
test.use({ storageState: path.join(__dirname, '.auth', 'frontDesk.json') });

function seedInquiryWithNotification(page, { id, name, text }) {
  return page.evaluate(({ id, name, text }) => {
    const inquiry = { id, clientKey: name.toLowerCase(), name, email: null, text, createdAt: new Date().toISOString(), status: 'unanswered', source: 'PawBot' };
    localStorage.setItem('pawsitive_client_inquiries', JSON.stringify([inquiry]));
    const notification = { id: `n-${id}`, audience: 'frontdesk', title: 'New client inquiry', body: `${name} asked: "${text}"`, link: 'Client Inquiries', targetId: id, createdAt: new Date().toISOString(), read: false };
    localStorage.setItem('pawsitive_notifications', JSON.stringify([notification]));
  }, { id, name, text });
}

test('clicking a notification while already on the matching tab still scrolls to and highlights the exact row', async ({ page }) => {
  const inquiryId = `inq-e2e-${Date.now()}`;
  await page.goto('/');
  await seedInquiryWithNotification(page, { id: inquiryId, name: 'E2E Focus Test', text: 'Does the highlight actually work?' });
  await page.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
  await page.reload();

  // Already ON the Client Inquiries tab BEFORE clicking the notification --
  // this is exactly the case that used to be a silent no-op.
  await page.getByRole('button', { name: /^Client Inquiries/ }).click({ timeout: 20000 });
  const row = page.locator(`[data-focus-id="${inquiryId}"]`);
  await expect(row).toBeVisible({ timeout: 10000 });
  await expect(row).not.toHaveClass(/focus-highlight/);

  await page.getByRole('button', { name: /Notifications/ }).click();
  await page.getByText('New client inquiry').click();

  // The real, visible effect this fix adds: the exact row gets highlighted,
  // even though the tab never had to change.
  await expect(row).toHaveClass(/focus-highlight/, { timeout: 5000 });
  // And it clears itself afterward rather than staying highlighted forever.
  await expect(row).not.toHaveClass(/focus-highlight/, { timeout: 5000 });

  // Still marked read, same as before -- this fix adds a real effect
  // alongside that, it doesn't change the read-tracking behavior. Checking
  // this ONE notification's own unread state, not "the whole bell is
  // empty" -- this is a real, shared, long-lived Front Desk test account
  // that already has other real unread notifications from the rest of
  // this suite, so "all caught up" was never a valid thing to assert here.
  await page.getByRole('button', { name: /Notifications/ }).click();
  const notifItem = page.locator('.notif-bell__item', { hasText: 'New client inquiry' });
  await expect(notifItem).not.toHaveClass(/notif-bell__item--unread/);
});

test('clicking the SAME notification a second time re-triggers the highlight', async ({ page }) => {
  const inquiryId = `inq-e2e-repeat-${Date.now()}`;
  await page.goto('/');
  await seedInquiryWithNotification(page, { id: inquiryId, name: 'E2E Repeat Click', text: 'Second click should still highlight.' });
  await page.evaluate(() => localStorage.setItem('currentView', 'frontdesk'));
  await page.reload();
  await page.getByRole('button', { name: /^Client Inquiries/ }).click({ timeout: 20000 });
  const row = page.locator(`[data-focus-id="${inquiryId}"]`);
  await expect(row).toBeVisible({ timeout: 10000 });

  // Mark it read first (mirrors a real second visit to an already-read
  // notification -- the bell still shows it, just not bolded).
  await page.evaluate((id) => {
    const all = JSON.parse(localStorage.getItem('pawsitive_notifications'));
    localStorage.setItem('pawsitive_notifications', JSON.stringify(all.map((n) => (n.id === `n-${id}` ? { ...n, read: true } : n))));
  }, inquiryId);

  await page.getByRole('button', { name: /Notifications/ }).click();
  await page.getByText('New client inquiry').click();
  await expect(row).toHaveClass(/focus-highlight/, { timeout: 5000 });
});
