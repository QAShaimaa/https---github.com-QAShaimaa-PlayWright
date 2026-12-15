import { expect, test } from '@playwright/test';

test('to have screenshot', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
  await expect(page).toHaveScreenshot();


await page.close();

});