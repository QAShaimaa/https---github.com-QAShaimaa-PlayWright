import { expect, test } from '@playwright/test';

test('checkbox', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');
  await page.locator('//*[@id="checkboxes"]/input[1]').uncheck();
  await expect(page.locator('//*[@id="checkboxes"]/input[1]')).not.toBeChecked();
  await page.locator('//*[@id="checkboxes"]/input[2]').check();
  await expect(page.locator('//*[@id="checkboxes"]/input[2]')).toBeChecked();


await page.close();
});