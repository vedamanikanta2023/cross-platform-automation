
import { test, expect } from "@playwright/test";
import fs from "fs";
import path from "path";

test("TC_API_001 - Save first API object to JSON file", async ({ request }) => {

    // Step 1: Send GET request
    const response = await request.get(
        "https://api.restful-api.dev/objects"
    );

    // Step 2: Verify API response
    expect(response.status()).toBe(200);

    // Step 3: Read response body
    const responseBody = await response.json();

    // Step 4: Verify response contains data
    expect(Array.isArray(responseBody)).toBe(true);
    expect(responseBody.length).toBeGreaterThan(0);

    // Step 5: Get the first object from API response
    const firstObject = responseBody[2];

    // Step 6: Create JSON file path
    const filePath = path.join(
        process.cwd(),
        "test-data",
        "first-api-object.json"
    );

    // Step 7: Create folder if it does not exist
    fs.mkdirSync(path.dirname(filePath), { recursive: true });

    // Step 8: Save first object into JSON file
    fs.writeFileSync(
        filePath,
        JSON.stringify(firstObject, null, 4),
        "utf-8"
    );

    console.log("First API object saved successfully:", filePath);

});
