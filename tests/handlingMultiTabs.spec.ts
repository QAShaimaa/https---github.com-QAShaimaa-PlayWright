import { expect, test } from '@playwright/test';

test('tabs', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/windows');

  const [broswerTab] = await Promise.all([
    page.waitForEvent('popup'),
    page.locator('a[href="/windows/new"]').click()
  ]);
  await broswerTab.waitForLoadState();
  const pages = broswerTab.context().pages();
  const defaultPage = pages[0];
  await expect(defaultPage.locator('h3')).toContainText('Opening a new window');

  const latestTab = pages[pages.length - 1];
  await expect(latestTab.locator('h3')).toContainText('New Window');
  defaultPage.close();
  latestTab.close();


});
