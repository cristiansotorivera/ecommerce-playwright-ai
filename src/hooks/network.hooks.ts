import { Page, Route, Request } from '@playwright/test';
import { Logger } from '../utils/logger';

export class NetworkHooks {
  private static requestLogs: Array<{ url: string; method: string; timestamp: number }> = [];
  private static responseLogs: Array<{ url: string; status: number; timestamp: number }> = [];

  /**
   * Log all network requests
   */
  static async logRequests(page: Page): Promise<void> {
    page.on('request', (request: Request) => {
      const log = {
        url: request.url(),
        method: request.method(),
        timestamp: Date.now(),
      };
      this.requestLogs.push(log);

      if (process.env.DEBUG === 'true') {
        Logger.debug(`Request: ${log.method} ${log.url}`);
      }
    });
  }

  /**
   * Log all network responses
   */
  static async logResponses(page: Page): Promise<void> {
    page.on('response', async response => {
      const log = {
        url: response.url(),
        status: response.status(),
        timestamp: Date.now(),
      };
      this.responseLogs.push(log);

      if (process.env.DEBUG === 'true') {
        Logger.debug(`Response: ${log.status} ${log.url}`);
      }
    });
  }

  /**
   * Block specific resources (images, fonts, etc.)
   */
  static async blockResources(
    page: Page,
    resourceTypes: Array<'image' | 'font' | 'stylesheet' | 'media'>
  ): Promise<void> {
    await page.route('**/*', (route: Route) => {
      const request = route.request();
      if (resourceTypes.includes(request.resourceType() as any)) {
        route.abort();
      } else {
        route.continue();
      }
    });

    Logger.info(`Blocking resource types: ${resourceTypes.join(', ')}`);
  }

  /**
   * Mock API response
   */
  static async mockAPIResponse(
    page: Page,
    urlPattern: string,
    mockData: any,
    status = 200
  ): Promise<void> {
    await page.route(urlPattern, route => {
      route.fulfill({
        status,
        contentType: 'application/json',
        body: JSON.stringify(mockData),
      });
    });

    Logger.info(`Mocked API response for: ${urlPattern}`);
  }

  /**
   * Wait for specific API call
   */
  static async waitForAPICall(page: Page, urlPattern: string | RegExp): Promise<void> {
    await page.waitForResponse(
      response => {
        const url = response.url();
        if (typeof urlPattern === 'string') {
          return url.includes(urlPattern);
        }
        return urlPattern.test(url);
      },
      { timeout: 30000 }
    );

    Logger.info(`Detected API call: ${urlPattern}`);
  }

  /**
   * Get all requests for a specific URL pattern
   */
  static getRequestsByPattern(pattern: string | RegExp): typeof this.requestLogs {
    return this.requestLogs.filter(log => {
      if (typeof pattern === 'string') {
        return log.url.includes(pattern);
      }
      return pattern.test(log.url);
    });
  }

  /**
   * Get all responses with specific status code
   */
  static getResponsesByStatus(status: number): typeof this.responseLogs {
    return this.responseLogs.filter(log => log.status === status);
  }

  /**
   * Clear logs
   */
  static clearLogs(): void {
    this.requestLogs = [];
    this.responseLogs = [];
  }

  /**
   * Get network statistics
   */
  static getNetworkStats(): {
    totalRequests: number;
    totalResponses: number;
    failedRequests: number;
    successfulRequests: number;
  } {
    const failedResponses = this.responseLogs.filter(log => log.status >= 400);
    const successfulResponses = this.responseLogs.filter(
      log => log.status >= 200 && log.status < 400
    );

    return {
      totalRequests: this.requestLogs.length,
      totalResponses: this.responseLogs.length,
      failedRequests: failedResponses.length,
      successfulRequests: successfulResponses.length,
    };
  }
}
