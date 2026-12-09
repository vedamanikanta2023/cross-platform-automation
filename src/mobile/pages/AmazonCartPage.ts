import { Browser } from "webdriverio";

export class AmazonCartPage {
  private driver: Browser;

  constructor(driver: Browser) {
    this.driver = driver;
  }

  // Click Cart icon
  async openCart(): Promise<void> {
    const cartButton = await this.driver.$(
      '//android.widget.TextView[@resource-id="in.amazon.mShop.android.shopping:id/cart_count"]/ancestor::*[@clickable="true"][1]',
    );
    await cartButton.waitForDisplayed({
      timeout: 20000,
    });
    await cartButton.click();
    console.log("Cart icon clicked.");
  }

  // Verify Shopping Cart page

  async verifyCartPage(): Promise<boolean> {
    console.log("Verifying Amazon Cart page...");
    // Scenario 1: Cart contains one or more items.
    const proceedToBuyButton = await this.driver.$("id=sc-buy-box-ptc-button");
    console.log("proceed button.", proceedToBuyButton, "end proceed button");
    // Scenario 2: Cart is empty.
    const emptyCartMessage = await this.driver.$(
      'android=new UiSelector().text("Your Shopping Cart is empty.")',
    );
    if (await proceedToBuyButton.isDisplayed()) {
      console.log("Cart page verified successfully.");
      console.log("Cart contains items.");
      console.log("Proceed to Buy option is available.");
      return true;
    }

    if (await emptyCartMessage.isDisplayed()) {
      console.log("Cart page verified successfully.");
      console.log("Cart is empty.");
      return true;
    }

    throw new Error(
      "Cart page verification failed. Neither Proceed to Buy nor Empty Cart message was found.",
    );
  }

  async verifyProductVisible(productName: string): Promise<void> {
    const product = await this.driver.$(
      `android=new UiSelector().textContains(${JSON.stringify(productName)})`,
    );
    await product.waitForDisplayed({ timeout: 20000 });
  }

  async clickProceedToBuy(): Promise<void> {
    const proceedButton = await this.driver.$(
      '//*[@resource-id="mobile-ptc-button-celWidget"]',
    );
    await proceedButton.waitForDisplayed({
      timeout: 20000,
    });
    await proceedButton.click();
    console.log("Proceed to Buy clicked.");
  }
}
