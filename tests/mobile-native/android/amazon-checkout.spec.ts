import test, { expect } from "@playwright/test";
import { MobileDriverFactory } from "../../../src/mobile/drivers/MobileDriverFactory";
import { AmazonCartPage } from "../../../src/mobile/pages/AmazonCartPage";
import { AmazonCheckoutPage } from "../../../src/mobile/pages/AmazonCheckoutPage";

test("TC_ANDROID_001 - Amazon Cart to Checkout", async ({}, testInfo) => {
  let mobileDriver:
    | Awaited<ReturnType<typeof MobileDriverFactory.createDriver>>
    | undefined;

  try {
    const driver = await test.step("Launch the Amazon Android app", async () => {
      const androidDriver = await MobileDriverFactory.createDriver();
      const screenshotBase64 = await androidDriver.takeScreenshot();
await testInfo.attach("amazon-android-app-launched", {
    body: Buffer.from(screenshotBase64, "base64"),
    contentType: "image/png",
});
      console.log("Amazon Android application launched.");
      return androidDriver;
    });
    mobileDriver = driver;
    const cartPage = new AmazonCartPage(driver);
    const checkoutPage = new AmazonCheckoutPage(driver);
    await test.step("Open the cart and proceed to buy", async () => {
      await cartPage.openCart();
      await driver.pause(10000);
      await cartPage.clickProceedToBuy();
    });

    await test.step("Verify delivery details and attach a screenshot", async () => {
      const deliveryDisplayed = await checkoutPage.verifyDeliveringTo();
      expect(deliveryDisplayed).toBe(true);
      const screenshotPath = await checkoutPage.takeScreenshot();
      await testInfo.attach("amazon-delivery-address", {
        path: screenshotPath,
        contentType: "image/png",
      });
    });

    await test.step("Continue through checkout", async () => {
      await checkoutPage.clickContinue();
      console.log("Amazon checkout flow completed successfully.");
       const screenshotPath = await checkoutPage.takeScreenshot();
      await testInfo.attach("payment page", {
        path: screenshotPath,
        contentType: "image/png",
      });
    });
  } catch (error) {
    console.error("Amazon checkout test failed:", error);
    throw error;
  } finally {
    // Step 9: Close Appium session
    if (mobileDriver) {
      await mobileDriver.deleteSession();
      console.log("Appium session closed.");
    }
  }
});
