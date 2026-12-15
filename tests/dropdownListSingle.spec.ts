import { expect, test } from '@playwright/test';

test('dropdown', async ({ page }) => {
  const dropdown = page.locator('#dropdown');

  await page.goto('https://the-internet.herokuapp.com/dropdown');

  await dropdown.selectOption({ value: '1' });
  await page.pause();

  await dropdown.selectOption({ label: 'Option 2' });
  await page.pause();

  await dropdown.selectOption({ index: 1 }); // index 0 is the disabled placeholder

  await page.close();
});