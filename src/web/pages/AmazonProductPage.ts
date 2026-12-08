
import { Page, Locator, expect } from "@playwright/test";

export class AmazonProductPage {
    private readonly addToCartButton: Locator;
    private readonly cartCount: Locator;
    private readonly cartConfirmation: Locator;

    constructor(private readonly page: Page) {
        this.addToCartButton = page.locator("#add-to-cart-button");
        this.cartCount = page.locator("#nav-cart-count");
        this.cartConfirmation = page.locator(
            "#NATC_SMART_WAGON_CONF_MSG_SUCCESS"
        );
    }

    async addProductToCart(): Promise<void> {
        await this.addToCartButton.waitFor({
            state: "visible"
        });
        await this.addToCartButton.click();
    }

    async verifyProductAddedToCart(): Promise<void> {
        await expect(this.cartCount).not.toHaveText("0", {
            timeout: 15000
        });
    }
}
