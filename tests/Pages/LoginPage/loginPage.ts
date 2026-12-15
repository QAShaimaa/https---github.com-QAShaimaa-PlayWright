import { Locator, Page } from '@playwright/test';

import BasePage from "../basePage";
export default class LoginPage extends BasePage {

private readonly usernameInput = this.page.locator('[id="user-name"]');
private readonly passwordInput = this.page.locator('[id="password"]');
private readonly loginButton = this.page.locator('[id="login-button"]');

async enterUserName(username: string) {
    await this.typeText(this.usernameInput, username);
}
async enterPassword(password: string) {
    await this.typeText(this.passwordInput, password);
}
async clickOnLoginButton() {
    await this.clickOnElement(this.loginButton);


}
}