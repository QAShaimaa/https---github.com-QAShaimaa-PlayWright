import {expect, test} from '@playwright/test';

test ('to have text', async ({page}) => {

await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
await expect(page.locator('//*[@id="input-example"]/button')).not.toHaveText('Remove');

await page.close



});