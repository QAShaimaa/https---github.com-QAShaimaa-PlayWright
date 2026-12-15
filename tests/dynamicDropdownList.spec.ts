import { expect, test } from '@playwright/test';

test('dynamic dropdown list', async ({ page }) => {
  const dropdown = page.locator('#dropdown');

  await page.goto('https://demo.automationtesting.in/Register.html');

  await page.locator('//*[@id="basicBootstrapForm"]/div[10]/div/span/span[1]/span').click();
  await page.locator('//*[@id="select2-country-results"]/li[6]').click();
 


  await page.close();
});