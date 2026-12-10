import { Browser } from "webdriverio";

export class AmazonCheckoutPage {
  private driver: Browser;

  constructor(driver: Browser) {
    this.driver = driver;
  }

  // Verify Delivering to section
  async verifyDeliveringTo(): Promise<boolean> {
    const deliveringText = await this.driver.$(
      'android=new UiSelector().textContains("Delivering to")',
    );
    await deliveringText.waitForDisplayed({
      timeout: 20000,
    });
    console.log("Delivering to section verified.");
    return await deliveringText.isDisplayed();
  }

  // Click Continue
  async clickContinue(): Promise<void> {
    const continueButton = await this.driver.$(
      'android=new UiSelector().resourceId("checkout-primary-continue-button-id")',
    );
    await continueButton.waitForDisplayed({
      timeout: 20000,
    });
    await continueButton.click();
    console.log("Continue button clicked.");
  }
}
