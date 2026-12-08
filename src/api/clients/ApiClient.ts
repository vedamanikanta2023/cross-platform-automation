import { APIRequestContext, APIResponse } from "@playwright/test";

export class ApiClient {
    private request: APIRequestContext;

    constructor(request: APIRequestContext) {
        this.request = request;
    }

    async get(url: string): Promise<APIResponse> {
        return await this.request.get(url);
    }
}