import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class AmazonHomePage extends BasePage {
  private searchBox: Locator;
  private searchButton: Locator;
  private readonly searchResults: Locator;

  constructor(page: Page) {
    super(page);
    this.searchBox = page.getByRole("searchbox", { name: /search/i });
    this.searchButton = page.getByRole("button", { name: /search/i });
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
    // Get only the first search result
    const firstProduct = this.searchResults.first();

    // Wait for the first product to appear
    await firstProduct.waitFor({
      state: "visible",
      timeout: 15000,
    });
    // Locate Add to Cart button inside the first result
    const addToCartButton = firstProduct.getByRole("button", {
      name: /add to cart/i,
    });

    // Check whether Add to Cart is available
    if (await addToCartButton.isVisible()) {
      console.log("First product is available to add to cart.");
      // Click Add to Cart directly
      await addToCartButton.click();
      console.log("First product added to cart.");
    } else {
      throw new Error(
        "Add to Cart button is not available for the first product.",
      );
    }
  }
}
