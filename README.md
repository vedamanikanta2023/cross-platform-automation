# Cross-platform Automation Framework

Beginner-friendly starter framework using TypeScript, Playwright Test, WebdriverIO standalone and Appium.

## Included
- Desktop Web POM with an Amazon search example
- API client and GET object example
- Separate Android and iOS Screen Object classes
- Appium local/cloud driver factory starter
- Excel header-and-row reader
- Dynamic JSON path reader
- Playwright + Allure configuration
- Windows and macOS setup notes

## Install
Install Node.js LTS, VS Code and Git. For Android, install Android Studio/SDK and the Appium UiAutomator2 driver. For local iOS, use macOS, Xcode and the Appium XCUITest driver.

In the project directory:
```bash
npm install
npx playwright install
```

Copy `.env.example` to `.env`. Windows PowerShell:
```powershell
Copy-Item .env.example .env
```
macOS:
```bash
cp .env.example .env
```

## Run Web and API examples
```bash
npm run test:web
npm run test:api
npx playwright test --grep "TC_WEB_001"
npm run test:list
```

## Android local
1. Start an emulator or connect a device.
2. Check `adb devices`.
3. Run `appium driver install uiautomator2`.
4. Start Appium with `appium`.
5. Set `ANDROID_UDID`, `ANDROID_APP_PACKAGE` and `ANDROID_APP_ACTIVITY` in `.env`.
6. Open the app on the device. The sample test expects accessibility ID `username`. Replace sample IDs with your app's real IDs.

```bash
npm run test:android
```

## API → Web → Android Amazon flow
1. Configure `AMAZON_MAIL` and `AMAZON_PSWRD` in `.env`, and make sure the web and Android app use the same Amazon India account.
2. Connect an Android emulator/device with the Amazon app installed and signed in; configure the Android capabilities in `.env`.
3. Start Appium in a separate terminal with `appium`.
4. Run the sequential API, web-cart, and Android-checkout test:

```bash
npm run test:flow
```

The test saves the first API object to `test-data/first-api-object.json`, attaches flow screenshots to Allure, and advances checkout through **Continue** without placing an order.

## iOS local (Mac only)
Install Xcode and command line tools, then run:
```bash
appium driver install xcuitest
```
Start a simulator/device and Appium. Configure iOS values in `.env`. WebDriverAgent and signing may require additional setup.
```bash
npm run test:ios
```

## LambdaTest
Set `MOBILE_EXECUTION=lambdatest`, add `LT_USERNAME` and `LT_ACCESS_KEY`, configure the supported device name/version and uploaded app ID. Verify exact capabilities and endpoint details against your LambdaTest account documentation before running.

## Allure
Use `ScreenshotUtil.takeScreenshot(source, name, testInfo)` to capture Playwright web pages or WebdriverIO mobile sessions. The utility saves the PNG in `screenshots/` and attaches it to the current Allure test result.

Web and Android flow screenshots are attached to their corresponding Allure test results and saved in `screenshots/`.

```bash
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report
```
A Java runtime may be required by Allure CLI.

## Windows and Mac
The same source project runs on Windows and macOS. Keep machine-specific values in `.env`, which is ignored by Git. Local iOS automation requires macOS/Xcode; Windows can run iOS through a supported cloud provider.

## Starter limitations
This is a starter scaffold, not a completed production framework. Mobile examples need a running Appium server, a real app and the actual accessibility IDs. LambdaTest capabilities must be validated against your account. Mobile Web, hybrid context switching, physical-device allocation/locking, and cross-platform business workflows are planned follow-on modules. Start mobile runs with one worker to avoid device conflicts.
