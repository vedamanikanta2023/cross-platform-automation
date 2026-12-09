
import { APIRequestContext, APIResponse } from "@playwright/test";

export class ObjectsApi {

    private request: APIRequestContext;

    private baseUrl = "https://api.restful-api.dev";

    constructor(request: APIRequestContext) {
        this.request = request;
    }

    // GET all objects
    async getAllObjects(): Promise<APIResponse> {

        const response = await this.request.get(
            `${this.baseUrl}/objects`,
            {
                headers: {
                    "Accept": "application/json"
                }
            }
        );

        return response;
    }
}
