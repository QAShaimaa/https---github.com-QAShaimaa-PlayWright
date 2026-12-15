import { expect, test } from '@playwright/test';

test('download', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/download');

  const download = await Promise.all([
    page.waitForEvent('download'),
    page.locator('[href="download/sample-upload.txt"]').click(),
  ]);

  const downloadedFile = download[0];
  const downloadedFilePath = await downloadedFile.path();
  const downloadedFileName = downloadedFile.suggestedFilename();
  await downloadedFile.saveAs("omar");
  console.log(`the downloaded file path is ${downloadedFilePath}`);

  page.close();
});