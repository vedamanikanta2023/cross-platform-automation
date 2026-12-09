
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

    async getCartCount(): Promise<number> {
        await expect(this.cartCount).toBeVisible();
        const count = Number((await this.cartCount.innerText()).trim());
        if (!Number.isInteger(count)) {
            throw new Error(`Unexpected Amazon cart count: ${count}`);
        }
        return count;
    }

    async verifyProductAddedToCart(previousCount = 0): Promise<void> {
        await expect.poll(() => this.getCartCount(), {
            timeout: 15000
        }).toBeGreaterThan(previousCount);
    }
}
