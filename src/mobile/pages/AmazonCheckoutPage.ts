import { Browser } from "webdriverio";
import * as fs from "fs";
import * as path from "path";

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

  // Take screenshot
  async takeScreenshot(
    screenshotName = "amazon-delivery-address.png",
  ): Promise<string> {
    const screenshotDirectory = path.resolve(process.cwd(), "screenshots");

    if (!fs.existsSync(screenshotDirectory)) {
      fs.mkdirSync(screenshotDirectory, {
        recursive: true,
      });
    }
    const screenshotPath = path.join(
      screenshotDirectory,
      screenshotName,
    );
    await this.driver.saveScreenshot(screenshotPath);
    console.log("Screenshot saved:", screenshotPath);
    return screenshotPath;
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
