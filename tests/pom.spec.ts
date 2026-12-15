import { expect, test } from "./fixtures";
import* as testData from './testData/testData.json';

test.beforeAll(async()=>{
console.log('I came first')
})
test.beforeEach(async()=>{
console.log('before each test')
})

test.afterEach(async()=>{
console.log('after each test')

})
test.afterAll(async()=>{
console.log('I came last')

})


test('E2E', async ({ page, loginPage, productPage }) => {
    await page.goto('https://www.saucedemo.com/');
    await loginPage.enterUserName(testData.username);
    await loginPage.enterPassword(testData.password);
    await loginPage.takeScreenshot('./tests/screenshots/loginPage.png');
    await loginPage.clickOnLoginButton();
    await productPage.clickOnAddToCartButton();
    await productPage.takeScreenshot('./tests/screenshots/productPage.png');
    await productPage.clickOnShoppingCartButton();
    await page.waitForTimeout(3000);
    await productPage.takeScreenshot('./tests/screenshots/cartPage.png');
    await page.close();
});
test('E2E2', async ({ page, loginPage, productPage }) => {
    await page.goto('https://www.saucedemo.com/');
    await loginPage.enterUserName(testData.username);
    await loginPage.enterPassword(testData.password);
    await loginPage.takeScreenshot('./tests/screenshots/loginPage.png');
    await loginPage.clickOnLoginButton();
    await productPage.clickOnAddToCartButton();
    await productPage.takeScreenshot('./tests/screenshots/productPage.png');
    await productPage.clickOnShoppingCartButton();
    await page.waitForTimeout(3000);
    await productPage.takeScreenshot('./tests/screenshots/cartPage.png');
    await page.close();
});


