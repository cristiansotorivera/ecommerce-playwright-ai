import { Page } from '@playwright/test';
import { Logger } from './logger';

export class ScreenshotHelper {
  static async takeScreenshot(page: Page, name: string) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `screenshots/${name}-${timestamp}.png`;

    try {
      await page.screenshot({ path: filename, fullPage: true });
      Logger.info(`Screenshot saved: ${filename}`);
      return filename;
    } catch (error) {
      Logger.error(`Failed to take screenshot: ${name}`, error);
      throw error;
    }
  }

  static async takeElementScreenshot(page: Page, selector: string, name: string) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `screenshots/${name}-${timestamp}.png`;

    try {
      const element = page.locator(selector);
      await element.screenshot({ path: filename });
      Logger.info(`Element screenshot saved: ${filename}`);
      return filename;
    } catch (error) {
      Logger.error(`Failed to take element screenshot: ${name}`, error);
      throw error;
    }
  }
}
