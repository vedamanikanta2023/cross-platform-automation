import { expect, test } from "@playwright/test";
import { AmazonLoginPage } from "../../src/web/pages/AmazonLoginPage";
import { AmazonHomePage } from "../../src/web/pages/AmazonHomePage";
import { AmazonProductPage } from "../../src/web/pages/AmazonProductPage";
import { MobileDriverFactory } from "../../src/mobile/drivers/MobileDriverFactory";
import { AmazonCartPage } from "../../src/mobile/pages/AmazonCartPage";
import { AmazonCheckoutPage } from "../../src/mobile/pages/AmazonCheckoutPage";
import { ScreenshotUtil } from "../../src/utils/ScreenshotUtil";

test("TC_WEB_004 - Login, Search and Add Product to Cart", async ({ page }, testInfo) => {

  // Get credentials
  const email = process.env.AMAZON_MAIL;
  const password = process.env.AMAZON_PSWRD;

  if (!email || !password) {
    throw new Error("Missing Amazon credentials in .env");
  }

  await page.goto("https://www.amazon.in/");
  const loginPage = new AmazonLoginPage(page);
  await loginPage.navigateToLoginPage();
  await loginPage.login(email, password);
  const homePage = new AmazonHomePage(page);
  await ScreenshotUtil.takeScreenshot(page, "amazon-login-completed", testInfo);
  await homePage.searchProduct("laptop");
  await homePage.addFirstProductToCart();
  await ScreenshotUtil.takeScreenshot(page, "amazon-product-added-to-cart", testInfo);
  const productPage = new AmazonProductPage(page);
  await productPage.verifyProductAddedToCart();
  console.log("WEB: Product added to cart successfully.");
});
