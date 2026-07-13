import { Page } from '@playwright/test';

export class WaitHelpers {
  static async waitForNetworkIdle(page: Page, timeout = 30000) {
    await page.waitForLoadState('networkidle', { timeout });
  }

  static async waitForDOMContentLoaded(page: Page, timeout = 30000) {
    await page.waitForLoadState('domcontentloaded', { timeout });
  }

  static async waitForLoad(page: Page, timeout = 30000) {
    await page.waitForLoadState('load', { timeout });
  }

  static async waitForTimeout(ms: number) {
    await new Promise(resolve => setTimeout(resolve, ms));
  }

  static async waitForCondition(
    condition: () => Promise<boolean>,
    timeout = 5000,
    interval = 100
  ): Promise<void> {
    const startTime = Date.now();
    while (Date.now() - startTime < timeout) {
      if (await condition()) {
        return;
      }
      await this.waitForTimeout(interval);
    }
    throw new Error(`Condition not met within ${timeout}ms`);
  }
}
