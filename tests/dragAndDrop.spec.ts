import { test } from '@playwright/test';

test('dragAndDrop', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/drag_and_drop');
  const boxA = page.locator('[id="column-a"]');
  const boxB = page.locator('[id="column-b"]');

  await boxA.hover();
  await page.mouse.down();
  await boxB.hover();
  await page.mouse.up();

  await page.waitForTimeout(2000);

  await boxB.dragTo(boxA);
  await page.waitForTimeout(2000);

  await page.close();
});
