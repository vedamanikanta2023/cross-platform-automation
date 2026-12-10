import test, { expect } from "@playwright/test";
import { MobileDriverFactory } from "../../../src/mobile/drivers/MobileDriverFactory";
import { AmazonCartPage } from "../../../src/mobile/pages/AmazonCartPage";
import { AmazonCheckoutPage } from "../../../src/mobile/pages/AmazonCheckoutPage";
import { ScreenshotUtil } from "../../../src/utils/ScreenshotUtil";

test("TC_ANDROID_001 - Amazon Cart to Checkout", async ({}, testInfo) => {
  let mobileDriver:
    | Awaited<ReturnType<typeof MobileDriverFactory.createDriver>>
    | undefined;

  try {
    const driver = await test.step("Launch the Amazon Android app", async () => {
      const androidDriver = await MobileDriverFactory.createDriver();
      await ScreenshotUtil.takeScreenshot(
        androidDriver,
        "amazon-android-app-launched",
        testInfo,
      );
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
      await ScreenshotUtil.takeScreenshot(
        driver,
        "amazon-delivery-address",
        testInfo,
      );
    });

    await test.step("Continue through checkout", async () => {
      await checkoutPage.clickContinue();
      console.log("Amazon checkout flow completed successfully.");
      await ScreenshotUtil.takeScreenshot(driver, "payment page", testInfo);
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
