
import { test, expect } from "@playwright/test";
import fs from "fs";
import path from "path";

test("TC_API_001 - Save first API object to JSON file", async ({ request }) => {
    let firstObject: unknown;

    await test.step("Fetch the objects from the API", async () => {
        const response = await request.get(
            "https://api.restful-api.dev/objects"
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();
        expect(Array.isArray(responseBody)).toBe(true);
        expect(responseBody.length).toBeGreaterThan(0);

        firstObject = responseBody[2];
    });

    await test.step("Save the selected API object to test data", async () => {
        const filePath = path.join(
            process.cwd(),
            "test-data",
            "first-api-object.json"
        );

        fs.mkdirSync(path.dirname(filePath), { recursive: true });
        fs.writeFileSync(
            filePath,
            JSON.stringify(firstObject, null, 4),
            "utf-8"
        );

        console.log("First API object saved successfully:", filePath);
    });
});
