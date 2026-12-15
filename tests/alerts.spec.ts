import { expect, test } from '@playwright/test';

test('alert', async ({ page }) => {
  const dropdown = page.locator('#dropdown');

  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
  page.on('dialog', async (dialog) => {
    const message = dialog.message();
    expect(message).toEqual('I am a JS Alert');
    await dialog.accept();
    await expect(page.locator('//p[@id="result"]')).toHaveText("You successfully clicked an alert");

  });
  await page.locator("button[onclick='jsAlert()']").click();

  await page.close();
});

test('confirm alert', async ({ page }) => {
  const dropdown = page.locator('#dropdown');

  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
  page.on('dialog', async (dialog) => {
    const message = dialog.message();
    expect(message).toEqual('I am a JS Confirm');
    await dialog.accept();
    await expect(page.locator('//p[@id="result"]')).toHaveText("You clicked: Ok");

  });
  await page.locator("button[onclick='jsConfirm()']").click();

  await page.close();
});

test('cancel', async ({ page }) => {
  const dropdown = page.locator('#dropdown');

  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
  page.on('dialog', async (dialog) => {
    const message = dialog.message();
    expect(message).toEqual('I am a JS Confirm');
    await dialog.dismiss();
    await expect(page.locator('//p[@id="result"]')).toHaveText("You clicked: Cancel");

  });
  await page.locator("button[onclick='jsConfirm()']").click();

  await page.close();
});

test.only('accept prompt alert', async ({ page }) => {
  const dropdown = page.locator('#dropdown');

  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
  page.on('dialog', async (dialog) => {
    const message = dialog.message();
    expect(message).toEqual('I am a JS Prompt');
    await dialog.accept("Shaimaa");
    await expect(page.locator('//p[@id="result"]')).toHaveText("You entered: Shaimaa");

  });
  await page.locator("[onclick='jsPrompt()']").click();

  await page.close();
});

test.only('dismiss prompt alert', async ({ page }) => {
  const dropdown = page.locator('#dropdown');

  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
  page.on('dialog', async (dialog) => {
    const message = dialog.message();
    expect(message).toEqual('I am a JS Prompt');
    await dialog.dismiss();
    await expect(page.locator('//p[@id="result"]')).toHaveText("You entered: null");

  });
  await page.locator("[onclick='jsPrompt()']").click();

  await page.close();
});