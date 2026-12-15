import { expect, test } from '@playwright/test';

test('frames', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/nested_frames');
await expect(page.frame({ name: 'frame-bottom' })!.locator('body')).toHaveText('BOTTOM');

  await page.close();
});
