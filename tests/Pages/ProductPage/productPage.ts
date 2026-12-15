
import BasePage from "../BasePage";
export default class ProductPage extends BasePage {

    private readonly addToCartButton = this.page.locator('[id="add-to-cart-sauce-labs-backpack"]');
    private readonly shoppingCartButton = this.page.locator('[id="shopping_cart_container"]');

    async clickOnAddToCartButton() {
        await this.clickOnElement(this.addToCartButton);
    }
    async clickOnShoppingCartButton() {
        await this.clickOnElement(this.shoppingCartButton);
    }

}