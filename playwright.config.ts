import { defineConfig } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config();

export default defineConfig({
  testDir: "./tests",
  timeout: 60000,
  expect: { timeout: 10000 },
  fullyParallel: false,
  workers: process.env.CI ? 2 : 1,
  reporter: [
    ["list"],
    ["allure-playwright", { resultsDir: "allure-results", detail: true }],
  ],
  use: {
    baseURL: process.env.WEB_BASE_URL || "https://www.amazon.in",
    headless: false,
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
    video: "retain-on-failure",
    launchOptions: {
      slowMo: 1000,
    },
  },
  projects: [
     {
        name: "api",
        testMatch: "**/api/save-first-object.spec.ts",
    },
    {
        name: "web",
        testMatch: "**/web/amazon-login-cart.spec.ts",
        dependencies: ["api"],
    },
    {
        name: "android",
        testMatch: "**/mobile-native/android/amazon-checkout.spec.ts",
        dependencies: ["web"],
    },
    // { name: "web", testMatch: "web/**/*.spec.ts" },
    // { name: "api", testMatch: "api/**/*.spec.ts" },
    // { name: "android", testMatch: "mobile-native/android/**/*.spec.ts" },
    // { name: "ios", testMatch: "mobile-native/ios/**/*.spec.ts" },
  ],
});
