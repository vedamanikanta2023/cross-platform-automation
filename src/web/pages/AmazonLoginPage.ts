import { Page, Locator } from "@playwright/test";
import { keyboard, Key } from "@nut-tree-fork/nut-js";

export class AmazonLoginPage {
  private readonly accountLists: Locator;
  private readonly signInButton: Locator;
  private readonly emailInput: Locator;
  private readonly continueButton: Locator;
  private readonly passwordInput: Locator;
  private readonly submitButton: Locator;

  private readonly passkeyCloseButton: Locator;

  constructor(private readonly page: Page) {
    this.accountLists = page.locator("#nav-link-accountList");
    this.signInButton = page.locator("#nav-flyout-ya-signin");
    this.emailInput = page.locator("#ap_email_login");
    this.continueButton = page.locator("#continue");
    this.passwordInput = page.locator("#ap_password");
    this.submitButton = page.locator("#signInSubmit");
    this.passkeyCloseButton = page.locator(
      'button[aria-label="Close"], .a-popover-header .a-button-close',
    );
  }

  async navigateToLoginPage(): Promise<void> {
    await this.accountLists.hover();

    await this.signInButton.waitFor({
      state: "visible",
      timeout: 15000,
    });

    await this.signInButton.click();

    await this.emailInput.waitFor({
      state: "visible",
      timeout: 15000,
    });
  }

  async isLoginPageDisplayed(): Promise<boolean> {
    return await this.emailInput.isVisible();
  }

  
  // Enter email and continue
  async enterEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.continueButton.click();
console.log("=====before espace")
 // Give the Passkey dialog time to appear
    await this.page.waitForTimeout(5000);
await this.closePasskeyPopup();
    // Press Escape to dismiss the browser-native Passkey dialog
    // await this.page.keyboard.press("Escape");

console.log("=====after espace")

        // await this.closePasskeyPopupIfDisplayed();

  }

  
  async  closePasskeyPopup() {

    console.log("====---------=closePasskeyPopup")

    await new Promise(resolve => setTimeout(resolve, 2000));

    // Press Escape
    await keyboard.pressKey(Key.Escape);

    await new Promise(resolve => setTimeout(resolve, 1000));

}

  // Check and close passkey popup if displayed
  async closePasskeyPopupIfDisplayed(): Promise<void> {
    console.log("Checking for Passkey popup...");

    // Give the Passkey dialog time to appear
    await this.page.waitForTimeout(5000);

    // Press Escape to dismiss the browser-native Passkey dialog
    await this.page.keyboard.press("Escape");

    console.log("Escape key pressed to close Passkey dialog.");

    // Wait for the password field
    // await this.passwordInput.waitFor({
    //   state: "visible",
    //   timeout: 15000,
    // });
  }

  // Enter password and submit login
  async enterPassword(password: string): Promise<void> {
    // Handle optional passkey popup
    await this.closePasskeyPopupIfDisplayed();

    await this.passwordInput.waitFor({
      state: "visible",
    });

    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  // Complete login flow
  async login(email: string, password: string): Promise<void> {
    await this.enterEmail(email);
    await this.enterPassword(password);
  }
}
