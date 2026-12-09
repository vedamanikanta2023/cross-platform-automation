import test, { expect } from "@playwright/test";
import { MobileDriverFactory } from "../../../src/mobile/drivers/MobileDriverFactory";
import { AmazonCartPage } from "../../../src/mobile/pages/AmazonCartPage";
import { AmazonCheckoutPage } from "../../../src/mobile/pages/AmazonCheckoutPage";

test("TC_ANDROID_001 - Amazon Cart to Checkout", async ({}, testInfo) => {
  let mobileDriver;

  try {
    // Step 1: Create Android Appium session
    mobileDriver = await MobileDriverFactory.createDriver();
    console.log("Amazon Android application launched.");
    const cartPage = new AmazonCartPage(mobileDriver);
    const checkoutPage = new AmazonCheckoutPage(mobileDriver);
    await cartPage.openCart();
    await mobileDriver.pause(10000);
    await cartPage.clickProceedToBuy();
    const deliveryDisplayed = await checkoutPage.verifyDeliveringTo();
    expect(deliveryDisplayed).toBe(true);
    const screenshotPath = await checkoutPage.takeScreenshot();
    await testInfo.attach("amazon-delivery-address", {
      path: screenshotPath,
      contentType: "image/png",
    });
    await checkoutPage.clickContinue();
    console.log("Amazon checkout flow completed successfully.");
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
