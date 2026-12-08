import { Browser } from "webdriverio";

export class BaseScreen {
    protected driver: Browser;

    constructor(driver: Browser) {
        this.driver = driver;
    }

    async tapElement(accessibilityId: string): Promise<void> {
        const element = await this.driver.$("~" + accessibilityId);
        await element.waitForDisplayed({ timeout: 10000 });
        await element.click();
    }

    async enterText(accessibilityId: string, value: string): Promise<void> {
        const element = await this.driver.$("~" + accessibilityId);
        await element.waitForDisplayed({ timeout: 10000 });
        await element.setValue(value);
    }

    async isElementDisplayed(accessibilityId: string): Promise<boolean> {
        const element = await this.driver.$("~" + accessibilityId);
        return await element.isDisplayed();
    }
}