import { expect, test } from '@playwright/test';

test('to have url', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_controls');

  // FULL url
  await expect(page).toHaveURL('https://the-internet.herokuapp.com/dynamic_controls');

  // PARTIAL url
  await expect(page).toHaveURL(/the-internet\.herokuapp/);
await page.close();

});

test('to have title', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_controls');

  // Exact title
  await expect(page).toHaveTitle('The Internet');

  // Partial / case-insensitive title
  await expect(page).toHaveTitle(/the internet/i);
  await page.close();

});

