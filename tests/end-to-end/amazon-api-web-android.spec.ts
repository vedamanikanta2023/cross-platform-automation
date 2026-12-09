import { expect, test } from "@playwright/test";
import fs from "fs";
import path from "path";
import { AmazonLoginPage } from "../../src/web/pages/AmazonLoginPage";
import { AmazonHomePage } from "../../src/web/pages/AmazonHomePage";
import { AmazonProductPage } from "../../src/web/pages/AmazonProductPage";
import { MobileDriverFactory } from "../../src/mobile/drivers/MobileDriverFactory";
import { AmazonCartPage } from "../../src/mobile/pages/AmazonCartPage";
import { AmazonCheckoutPage } from "../../src/mobile/pages/AmazonCheckoutPage";
import { ScreenshotUtil } from "../../src/utils/ScreenshotUtil";

const apiObjectPath = path.join(
  process.cwd(),
  "test-data",
  "first-api-object.json",
);

test("API → Amazon web → Amazon Android checkout flow", async ({
  page,
  request,
}, testInfo) => {
  let mobileDriver:
    | Awaited<ReturnType<typeof MobileDriverFactory.createDriver>>
    | undefined;
  let apiSearchTerm = "";

  try {
    await test.step("API - fetch and save the first object", async () => {
      const response = await request.get("https://api.restful-api.dev/objects");
      expect(response.status()).toBe(200);

      const responseBody: unknown = await response.json();
      if (!Array.isArray(responseBody) || responseBody.length === 0) {
        throw new Error("The objects API returned no objects.");
      }

      const firstObject: unknown = responseBody[0];
      if (
        typeof firstObject !== "object" ||
        firstObject === null ||
        !("name" in firstObject) ||
        typeof firstObject.name !== "string" ||
        firstObject.name.trim() === ""
      ) {
        throw new Error("The first API object does not contain a valid name.");
      }

      fs.mkdirSync(path.dirname(apiObjectPath), { recursive: true });
      fs.writeFileSync(
        apiObjectPath,
        JSON.stringify(firstObject, null, 2),
        "utf-8",
      );
    });

    await test.step("Web - log in, search, and add an available product", async () => {
      const savedObject: unknown = JSON.parse(
        fs.readFileSync(apiObjectPath, "utf-8"),
      );
      if (
        typeof savedObject !== "object" ||
        savedObject === null ||
        !("name" in savedObject) ||
        typeof savedObject.name !== "string" ||
        savedObject.name.trim() === ""
      ) {
        throw new Error("The saved API object does not contain a valid name.");
      }
      apiSearchTerm = savedObject.name.trim();

      const email = process.env.AMAZON_MAIL;
      const password = process.env.AMAZON_PSWRD;
      if (!email || !password) {
        throw new Error("Missing Amazon credentials in .env");
      }

      await page.goto("https://www.amazon.in/");
      const loginPage = new AmazonLoginPage(page);
      const continueShoppingButton = page.getByRole("button", {
        name: "Continue shopping",
      });
      try {
        await continueShoppingButton.waitFor({
          state: "visible",
          timeout: 20000,
        });
        await continueShoppingButton.click();
        console.log("Continue shopping button clicked.");
      } catch {
        console.log(
          "Continue shopping button not found. Skipping and continuing to the next step.",
        );
      }
      await loginPage.navigateToLoginPage();
      await loginPage.login(email, password);

      await ScreenshotUtil.takeScreenshot(
        page,
        "flow-amazon-login-completed",
        testInfo,
      );

      const homePage = new AmazonHomePage(page);
      await homePage.searchProduct(apiSearchTerm);
      const previousCartCount = await new AmazonProductPage(
        page,
      ).getCartCount();
      await homePage.addFirstProductToCart();
      await new AmazonProductPage(page).verifyProductAddedToCart(
        previousCartCount,
      );
      await ScreenshotUtil.takeScreenshot(
        page,
        "flow-amazon-product-added-to-cart",
        testInfo,
      );
      testInfo.annotations.push({
        type: "Amazon search term",
        description: apiSearchTerm,
      });
    });

    await test.step("Android - verify the web-added product in the cart", async () => {
      mobileDriver = await MobileDriverFactory.createDriver();
      const cartPage = new AmazonCartPage(mobileDriver);
      await cartPage.openCart();
      await cartPage.verifyCartPage();
      if (!apiSearchTerm) {
        throw new Error(
          "The API product name was not loaded; Android cart verification cannot continue.",
        );
      }
      await cartPage.verifyProductVisible(apiSearchTerm);
      await cartPage.clickProceedToBuy();
    });

    await test.step("Checkout - verify delivery details and continue", async () => {
      if (!mobileDriver) {
        throw new Error("Android driver was not initialized.");
      }

      const checkoutPage = new AmazonCheckoutPage(mobileDriver);
      expect(await checkoutPage.verifyDeliveringTo()).toBe(true);
      const screenshotPath = await checkoutPage.takeScreenshot(
        "flow-amazon-delivery-address.png",
      );
      await testInfo.attach("flow-amazon-delivery-address", {
        path: screenshotPath,
        contentType: "image/png",
      });
      await checkoutPage.clickContinue();
    });
  } finally {
    if (mobileDriver) {
      await mobileDriver.deleteSession();
    }
  }
});
