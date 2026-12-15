import { expect, test } from '@playwright/test';

test('upload', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload', {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  });

  const fileUpload = await Promise.all([
    page.waitForEvent('filechooser'),
    page.locator('[id="file-upload"]').click(),
  ]);

await fileUpload[0].setFiles('C:\\Users\\prizero\\Desktop\\new.txt');
  await page.locator('[id="file-submit"]').click();
  await page.waitForTimeout(2000);
});