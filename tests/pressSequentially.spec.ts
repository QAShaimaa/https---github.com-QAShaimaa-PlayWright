import { expect, test } from '@playwright/test';

test('textbox', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.locator('[id="username"]').fill('tomsmith');
  await page.locator('[id="password"]').pressSequentially('SuperSecretPassword!'),({delay:0});
  await page.locator('[id="password"]').press('Enter');


await page.close();

});