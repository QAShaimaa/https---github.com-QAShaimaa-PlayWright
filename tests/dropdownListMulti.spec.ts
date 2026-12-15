import { expect, test } from '@playwright/test';

test('dropdown Multi-select', async ({ page }) => {
  const dropdown = page.locator('#dropdown');

  await page.goto('https://www.testmuai.com/selenium-playground/select-dropdown-demo/');

  await page.selectOption('#multi-select', [
    { value: 'California' },
    { value: 'Florida' },
    { value: 'New Jersey' },
    { value: 'New York' },
    { value: 'Ohio' },
    { value: 'Texas' },
    { value: 'Washington' }
  ]);

  await page.close();
});