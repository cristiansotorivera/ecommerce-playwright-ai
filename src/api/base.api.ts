import { APIRequestContext, APIResponse } from '@playwright/test';

export class BaseAPI {
  constructor(protected readonly request: APIRequestContext) {}

  async get(url: string, options?: any): Promise<APIResponse> {
    return this.request.get(url, options);
  }

  async post(url: string, options?: any): Promise<APIResponse> {
    return this.request.post(url, options);
  }

  async put(url: string, options?: any): Promise<APIResponse> {
    return this.request.put(url, options);
  }

  async patch(url: string, options?: any): Promise<APIResponse> {
    return this.request.patch(url, options);
  }

  async delete(url: string, options?: any): Promise<APIResponse> {
    return this.request.delete(url, options);
  }

  async verifyStatusCode(response: APIResponse, expectedStatus: number) {
    if (response.status() !== expectedStatus) {
      throw new Error(
        `Expected status ${expectedStatus}, but got ${response.status()}`
      );
    }
  }

  async getResponseBody<T>(response: APIResponse): Promise<T> {
    return response.json();
  }
}
