import { test as base } from "@playwright/test";
import { Browser } from "webdriverio";
import { MobileDriverFactory } from "../mobile/drivers/MobileDriverFactory";

type MobileFixtures = {
    mobileDriver: Browser;
};

export const test = base.extend<MobileFixtures>({
    mobileDriver: async ({}, use) => {
        const driver = await MobileDriverFactory.createDriver();
        try {
            await use(driver);
        } finally {
            await driver.deleteSession();
        }
    }
});

export { expect } from "@playwright/test";