import { APIRequestContext } from "@playwright/test";

const API_BASE_URL = 'http://10.0.0.92:8006';

export class itemsApi {
    constructor(private readonly request: APIRequestContext) {}
        
        async getItems() {
            return this.request.get( `${API_BASE_URL}/api/v1/master-file/items`,);
        }
        async getItemById(id: number){
            return this.request.get(`${API_BASE_URL}/api/v1/master-file/items/${id}`,)
    }
}