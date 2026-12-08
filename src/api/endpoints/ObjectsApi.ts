import { APIRequestContext } from "@playwright/test";
import { ApiClient } from "../clients/ApiClient";

export class ObjectsApi {
    private apiClient: ApiClient;
    private baseUrl: string;

    constructor(request: APIRequestContext, baseUrl: string) {
        this.apiClient = new ApiClient(request);
        this.baseUrl = baseUrl;
    }

    async getObjectById(objectId: string) {
        const response = await this.apiClient.get(this.baseUrl + "/objects/" + objectId);
        if (!response.ok()) {
            throw new Error("Get object API failed. HTTP status: " + response.status());
        }
        return await response.json();
    }
}