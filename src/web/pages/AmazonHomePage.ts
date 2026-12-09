import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class AmazonHomePage extends BasePage {
  private searchBox: Locator;
  private searchButton: Locator;
  private readonly searchResults: Locator;
  private products: Locator;

  constructor(page: Page) {
    super(page);
    this.searchBox = page.getByRole("searchbox", { name: /search/i });
    this.searchButton = page.getByRole("button", { name: /search/i });
    this.products = page.locator(
    'div[data-component-type="s-search-result"]'
);
    this.searchResults = page.locator(
      '[data-component-type="s-search-result"]',
    );
  }

  async openApplication(): Promise<void> {
    await this.openUrl("https://www.amazon.in/");
  }

  async searchProduct(productName: string): Promise<void> {
    await this.searchBox.fill(productName);
    await this.searchBox.press("Enter");
    await this.searchResults.first().waitFor({
      state: "visible",
    });
  }

  
async addFirstProductToCart(): Promise<void> {

    await this.searchResults.first().waitFor({
        state: "visible",
        timeout: 15000,
    });

    // Select the 3rd product (index 2)
    const selectedProduct = this.products.nth(2);

    await selectedProduct.waitFor({
        state: "visible",
        timeout: 15000,
    });

    await selectedProduct.scrollIntoViewIfNeeded();

    const addToCartButton = selectedProduct.getByRole("button", {
        name: /add to cart/i,
    });
    console.log('123',selectedProduct,'selected')
    await addToCartButton.click();
    // const productTitle = selectedProduct.locator("h2[aria-label]").first();

    // const productName = (await productTitle.getAttribute("aria-label"))?.trim();

    // if (!productName) {
    //     throw new Error("Product name could not be identified.");
    // }

    // await addToCartButton.click();

    // console.log("Added 3rd product to cart:", productName);

    // return productName;
}

}
