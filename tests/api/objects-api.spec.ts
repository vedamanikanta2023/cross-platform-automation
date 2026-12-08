import { test, expect } from "@playwright/test";
import { ObjectsApi } from "../../src/api/endpoints/ObjectsApi";

test("TC_API_001 - Get an object by ID", async ({ request }) => {
    const objectsApi = new ObjectsApi(request, "https://api.restful-api.dev");
    const objectResponse = await objectsApi.getObjectById("7");

    expect(objectResponse.id).toBe("7");
    expect(objectResponse.name).toBeTruthy();
    console.log("Object name returned by API: " + objectResponse.name);
});