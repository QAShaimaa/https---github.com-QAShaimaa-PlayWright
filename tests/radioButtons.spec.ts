import { expect, test } from '@playwright/test';

test('radio', async ({ page }) => {
  await page.goto('http://test.rubywatir.com/radios.php');
  await page.locator('[class="radioclass"]').check();

  await expect(page.locator('[id="radioId"]')).not.toBeChecked();
  await page.locator('[id="radioId"]').check();
  await expect(page.locator('[id="radioId"]')).toBeChecked();


await page.close();

});