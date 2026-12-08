import { test,expect } from "../../../src/fixtures/mobile.fixture";
import { IOSLoginScreen } from "../../../src/mobile/screens/ios/IOSLoginScreen";

test("TC_IOS_001 - Verify iOS login screen is available", async ({ mobileDriver }) => {
    const loginScreen = new IOSLoginScreen(mobileDriver);
    const usernameFieldDisplayed = await loginScreen.isElementDisplayed("username");
    expect(usernameFieldDisplayed).toBe(true);
});