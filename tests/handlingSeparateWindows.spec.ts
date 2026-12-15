import { expect, test } from '@playwright/test';

test('separate windows', async ({ page }) => {

  await page.goto('https://demo.automationtesting.in/Windows.html');
  await page.locator('//a[normalize-space()="Open New Seperate Windows"]').click();

    const [newTab] = await Promise.all([
        page.context().waitForEvent('page'),
        await page.locator('[onclick="newwindow()"]').click()

    ])
    await newTab.waitForLoadState();
    await newTab.locator('//*[@id="main_navbar"]/ul/li[2]/a').click();
    await expect(newTab.locator('[class="d-1"]')).toContainText('Downloads');

    await page.locator('[href="Index.html"]').click();
    await expect(page.locator('[id="btn1"]')).toHaveText('Sign In');

    page.close();
    await newTab.close();
  });
