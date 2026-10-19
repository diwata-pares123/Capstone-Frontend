import { chromium } from '@playwright/test';

const browser = await chromium.launch();
const errors = [];

// Manager
const ctx1 = await (await chromium.launch()).newContext({ storageState: 'tests/e2e/.auth/manager.json', viewport: { width: 1280, height: 1200 } });
const page1 = await ctx1.newPage();
page1.on('pageerror', (e) => errors.push('Manager: ' + e.message));
await page1.goto('http://localhost:5173/');
await page1.evaluate(() => localStorage.setItem('currentView', 'manager'));
await page1.reload();
await page1.waitForTimeout(1500);
await page1.getByText('Pet Profiles', { exact: true }).first().click();
await page1.waitForTimeout(2500);
const placeholder1 = await page1.locator('.pet-profiles-search').getAttribute('placeholder');
const tabs1 = await page1.locator('.pet-profiles-tab').allTextContents();
console.log('Manager placeholder:', placeholder1);
console.log('Manager type tabs:', JSON.stringify(tabs1));

// Attendant/Groomer
const ctx2 = await (await chromium.launch()).newContext({ storageState: 'tests/e2e/.auth/attendant.json', viewport: { width: 1280, height: 1200 } });
const page2 = await ctx2.newPage();
page2.on('pageerror', (e) => errors.push('Attendant: ' + e.message));
await page2.goto('http://localhost:5173/');
await page2.evaluate(() => localStorage.setItem('currentView', 'grommer_attendant'));
await page2.reload();
await page2.waitForTimeout(1500);
await page2.getByText('Pet Profiles', { exact: true }).first().click();
await page2.waitForTimeout(2500);
const placeholder2 = await page2.locator('.petprofiles-search').getAttribute('placeholder');
console.log('Attendant placeholder:', placeholder2);
await page2.locator('.petprofiles-dropdown-trigger').click();
await page2.waitForTimeout(300);
const statusFilterExists = await page2.getByText('FILTER BY STATUS').count();
const attentionFilterExists = await page2.getByText('NEEDS ATTENTION').count();
console.log('Status filter still present (should be 0):', statusFilterExists);
console.log('Needs Attention filter present (should be 1):', attentionFilterExists);

console.log('ERRORS:', JSON.stringify(errors));
await ctx1.browser().close();
await ctx2.browser().close();
