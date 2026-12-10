
import { Page, TestInfo } from "@playwright/test";
import { Browser } from "webdriverio";
import * as fs from "fs";
import * as path from "path";

export class ScreenshotUtil {
    static async takeScreenshot(
        source: Page | Browser,
        screenshotName: string,
        testInfo: TestInfo
    ): Promise<string> {
        const screenshotDirectory = path.resolve(
            process.cwd(),
            "screenshots"
        );

        fs.mkdirSync(screenshotDirectory, {
            recursive: true
        });

        const screenshotPath = path.join(
            screenshotDirectory,
            `${screenshotName}.png`
        );

        if ("takeScreenshot" in source) {
            const screenshotBase64 = await source.takeScreenshot();
            fs.writeFileSync(
                screenshotPath,
                Buffer.from(screenshotBase64, "base64")
            );
        } else {
            await source.screenshot({
                path: screenshotPath,
                fullPage: true
            });
        }

        await testInfo.attach(screenshotName, {
            path: screenshotPath,
            contentType: "image/png"
        });

        console.log("Screenshot saved:", screenshotPath);

        return screenshotPath;
    }
}
