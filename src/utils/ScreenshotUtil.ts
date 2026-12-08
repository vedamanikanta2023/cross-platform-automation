
import { Page } from "@playwright/test";
import * as fs from "fs";
import * as path from "path";

export class ScreenshotUtil {

    static async takeScreenshot(
        page: Page,
        screenshotName: string
    ): Promise<string> {

        const screenshotDirectory = path.resolve(
            process.cwd(),
            "screenshots"
        );

        if (!fs.existsSync(screenshotDirectory)) {
            fs.mkdirSync(screenshotDirectory, {
                recursive: true
            });
        }

        const screenshotPath = path.join(
            screenshotDirectory,
            `${screenshotName}.png`
        );

        await page.screenshot({
            path: screenshotPath,
            fullPage: true
        });

        console.log("Screenshot saved:", screenshotPath);

        return screenshotPath;
    }
}
