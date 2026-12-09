import { remote } from "webdriverio";
import { EnvironmentConfig } from "../../config/environment.config";

type RemoteOptions = Parameters<typeof remote>[0];

export class MobileDriverFactory {
    static async createDriver() {
        const platform = EnvironmentConfig.getValue("MOBILE_PLATFORM", "android").toLowerCase();
        const execution = EnvironmentConfig.getValue("MOBILE_EXECUTION", "local").toLowerCase();

        let options: RemoteOptions;

        if (execution === "lambdatest") {
            options = this.getLambdaTestOptions(platform);
        } else {
            options = this.getLocalOptions(platform);
        }

        return await remote(options);
    }

    private static getLocalOptions(platform: string): RemoteOptions {
        const options: RemoteOptions = {
            protocol: "http",
            hostname: EnvironmentConfig.getValue("APPIUM_HOST", "127.0.0.1"),
            port: EnvironmentConfig.getNumber("APPIUM_PORT", 4723),
            path: EnvironmentConfig.getValue("APPIUM_PATH", "/"),
            capabilities: {}
        };

        if (platform === "android") {
            options.capabilities = {
                platformName: "Android",
                "appium:automationName": "UiAutomator2",
                "appium:deviceName": EnvironmentConfig.getValue("ANDROID_DEVICE_NAME", "Android Emulator"),
                "appium:udid": EnvironmentConfig.getValue("ANDROID_UDID", "emulator-5554"),
                "appium:noReset": true
            };

            const appPackage = EnvironmentConfig.getValue("ANDROID_APP_PACKAGE");
            const appActivity = EnvironmentConfig.getValue("ANDROID_APP_ACTIVITY");
            if (appPackage !== "" && appActivity !== "") {
                options.capabilities["appium:appPackage"] = appPackage;
                options.capabilities["appium:appActivity"] = appActivity;
            }
        } else if (platform === "ios") {
            options.capabilities = {
                platformName: "iOS",
                "appium:automationName": "XCUITest",
                "appium:deviceName": EnvironmentConfig.getValue("IOS_DEVICE_NAME", "iPhone Simulator"),
                "appium:noReset": true
            };

            const version = EnvironmentConfig.getValue("IOS_PLATFORM_VERSION");
            const udid = EnvironmentConfig.getValue("IOS_UDID");
            const bundleId = EnvironmentConfig.getValue("IOS_BUNDLE_ID");
            const appPath = EnvironmentConfig.getValue("IOS_APP_PATH");

            if (version !== "") { options.capabilities["appium:platformVersion"] = version; }
            if (udid !== "") { options.capabilities["appium:udid"] = udid; }
            if (bundleId !== "") { options.capabilities["appium:bundleId"] = bundleId; }
            if (appPath !== "") { options.capabilities["appium:app"] = appPath; }
        } else {
            throw new Error("Unsupported mobile platform: " + platform);
        }

        return options;
    }

    private static getLambdaTestOptions(platform: string): RemoteOptions {
        const username = EnvironmentConfig.getValue("LT_USERNAME");
        const accessKey = EnvironmentConfig.getValue("LT_ACCESS_KEY");
        if (username === "" || accessKey === "") {
            throw new Error("Please add LT_USERNAME and LT_ACCESS_KEY to .env.");
        }

        let capabilities: Record<string, unknown>;

        if (platform === "android") {
            capabilities = {
                platformName: "Android",
                "appium:automationName": "UiAutomator2",
                "appium:deviceName": EnvironmentConfig.getValue("LT_ANDROID_DEVICE_NAME"),
                "appium:platformVersion": EnvironmentConfig.getValue("LT_ANDROID_PLATFORM_VERSION"),
                "appium:app": EnvironmentConfig.getValue("LT_APP_ID"),
                "lt:options": {
                    username: username,
                    accessKey: accessKey,
                    project: "Cross Platform Automation",
                    build: "Local Development",
                    name: "Android mobile test"
                }
            };
        } else if (platform === "ios") {
            capabilities = {
                platformName: "iOS",
                "appium:automationName": "XCUITest",
                "appium:deviceName": EnvironmentConfig.getValue("LT_IOS_DEVICE_NAME"),
                "appium:platformVersion": EnvironmentConfig.getValue("LT_IOS_PLATFORM_VERSION"),
                "appium:app": EnvironmentConfig.getValue("LT_APP_ID"),
                "lt:options": {
                    username: username,
                    accessKey: accessKey,
                    project: "Cross Platform Automation",
                    build: "Local Development",
                    name: "iOS mobile test"
                }
            };
        } else {
            throw new Error("Unsupported mobile platform: " + platform);
        }

        return {
            protocol: "https",
            hostname: "mobile-hub.lambdatest.com",
            port: 443,
            path: "/wd/hub",
            capabilities: capabilities
        };
    }
}