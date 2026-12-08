import { Browser } from "webdriverio";
import { BaseScreen } from "../common/BaseScreen";

export class AndroidLoginScreen extends BaseScreen {
    constructor(driver: Browser) {
        super(driver);
    }

    async enterUsername(username: string): Promise<void> {
        await this.enterText("username", username);
    }

    async enterPassword(password: string): Promise<void> {
        await this.enterText("password", password);
    }

    async clickLoginButton(): Promise<void> {
        await this.tapElement("login");
    }
}