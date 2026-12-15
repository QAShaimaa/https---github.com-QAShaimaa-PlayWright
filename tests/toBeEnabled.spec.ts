import {expect, test} from '@playwright/test';

test ('to be enabled', async ({page}) => {

await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
await expect(page.locator('//*[@id="input-example"]/input')).toBeDisabled();
await page.locator('//*[@id="input-example"]/button').click();
await expect(page.locator('//*[@id="input-example"]/input')).toBeEnabled();


await page.close



});