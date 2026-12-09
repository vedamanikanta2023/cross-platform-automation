import { expect, test } from "@playwright/test";
import { AmazonLoginPage } from "../../src/web/pages/AmazonLoginPage";
import { AmazonHomePage } from "../../src/web/pages/AmazonHomePage";
import { AmazonProductPage } from "../../src/web/pages/AmazonProductPage";
import { MobileDriverFactory } from "../../src/mobile/drivers/MobileDriverFactory";
import { AmazonCartPage } from "../../src/mobile/pages/AmazonCartPage";
import { AmazonCheckoutPage } from "../../src/mobile/pages/AmazonCheckoutPage";
import { ScreenshotUtil } from "../../src/utils/ScreenshotUtil";
import fs from "fs";
import path from "path";

test("TC_WEB_004 - Login, Search and Add Product to Cart", async ({ page }, testInfo) => {
 // Read API response JSON file
    const filePath = path.join(
        process.cwd(),
        "test-data",
        "first-api-object.json"
    );

    if (!fs.existsSync(filePath)) {
        console.log("API JSON file not found. Please execute API test first.");
    }

    const apiData = JSON.parse(
        fs.readFileSync(filePath, "utf-8")
    );

    // Get search term from API response
    const searchTerm = apiData.name || 'laptop';
  // Get credentials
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
  const homePage = new AmazonHomePage(page);
  await ScreenshotUtil.takeScreenshot(page, "amazon-login-completed", testInfo);
  await homePage.searchProduct(searchTerm);
  await homePage.addFirstProductToCart();
  await ScreenshotUtil.takeScreenshot(page, "amazon-product-added-to-cart", testInfo);
  const productPage = new AmazonProductPage(page);
  await productPage.verifyProductAddedToCart();
  console.log("WEB: Product added to cart successfully.");
});
