import { Page, BrowserContext } from '@playwright/test';
import { Logger } from '../utils/logger';

export class BrowserHooks {
  /**
   * Setup console message capture
   */
  static captureConsoleLogs(page: Page): void {
    page.on('console', msg => {
      const type = msg.type();
      const text = msg.text();

      if (process.env.DEBUG === 'true') {
        Logger.debug(`Browser console [${type}]: ${text}`);
      }

      // Log errors and warnings
      if (type === 'error') {
        Logger.error(`Browser console error: ${text}`);
      } else if (type === 'warning') {
        Logger.warn(`Browser console warning: ${text}`);
      }
    });
  }

  /**
   * Setup page error capture
   */
  static capturePageErrors(page: Page): void {
    page.on('pageerror', error => {
      Logger.error('Page error detected:', error);
    });
  }

  /**
   * Setup request failure capture
   */
  static captureRequestFailures(page: Page): void {
    page.on('requestfailed', request => {
      Logger.error(`Request failed: ${request.url()}`, request.failure()?.errorText);
    });
  }

  /**
   * Setup dialog handler (alerts, confirms, prompts)
   */
  static setupDialogHandler(page: Page, acceptDialogs = true): void {
    page.on('dialog', async dialog => {
      Logger.info(`Dialog detected: ${dialog.type()} - ${dialog.message()}`);

      if (acceptDialogs) {
        await dialog.accept();
      } else {
        await dialog.dismiss();
      }
    });
  }

  /**
   * Setup download handler
   */
  static async setupDownloadHandler(page: Page, downloadPath = './downloads'): Promise<void> {
    page.on('download', async download => {
      const fileName = download.suggestedFilename();
      Logger.info(`Download started: ${fileName}`);

      const filePath = `${downloadPath}/${fileName}`;
      await download.saveAs(filePath);
      Logger.info(`Download saved: ${filePath}`);
    });
  }

  /**
   * Clear browser data
   */
  static async clearBrowserData(context: BrowserContext): Promise<void> {
    await context.clearCookies();
    await context.clearPermissions();
    Logger.info('Browser data cleared (cookies, permissions)');
  }

  /**
   * Set geolocation
   */
  static async setGeolocation(
    context: BrowserContext,
    latitude: number,
    longitude: number
  ): Promise<void> {
    await context.setGeolocation({ latitude, longitude });
    Logger.info(`Geolocation set: ${latitude}, ${longitude}`);
  }

  /**
   * Set timezone
   */
  static async setTimezone(context: BrowserContext, timezone: string): Promise<void> {
    await context.addInitScript(`
      Object.defineProperty(Intl.DateTimeFormat.prototype, 'resolvedOptions', {
        value: function() { return { timeZone: '${timezone}' }; }
      });
    `);
    Logger.info(`Timezone set: ${timezone}`);
  }

  /**
   * Emulate offline mode
   */
  static async setOfflineMode(context: BrowserContext, offline = true): Promise<void> {
    await context.setOffline(offline);
    Logger.info(`Offline mode: ${offline ? 'enabled' : 'disabled'}`);
  }

  /**
   * Capture performance metrics
   */
  static async getPerformanceMetrics(page: Page): Promise<any> {
    const metrics = await page.evaluate(() => {
      const navigation = performance.getEntriesByType('navigation')[0] as any;
      const paint = performance.getEntriesByType('paint');

      return {
        domContentLoaded: navigation?.domContentLoadedEventEnd || 0,
        loadComplete: navigation?.loadEventEnd || 0,
        firstPaint: paint.find((p: any) => p.name === 'first-paint')?.startTime || 0,
        firstContentfulPaint:
          paint.find((p: any) => p.name === 'first-contentful-paint')?.startTime || 0,
      };
    });

    Logger.info('Performance metrics captured', metrics);
    return metrics;
  }
}
