import { Page } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { Logger } from '../utils/logger';
import * as fs from 'fs';
import * as path from 'path';

export class AuthenticationHooks {
  private static AUTH_FILE = 'playwright/.auth/user.json';

  /**
   * Login and save authentication state
   */
  static async loginAndSaveState(
    page: Page,
    email: string,
    password: string
  ): Promise<void> {
    Logger.info('Performing login and saving authentication state');

    const loginPage = new LoginPage(page);
    await loginPage.open('/');
    await loginPage.login(email, password);

    // Ensure directory exists
    const authDir = path.dirname(this.AUTH_FILE);
    if (!fs.existsSync(authDir)) {
      fs.mkdirSync(authDir, { recursive: true });
    }

    // Save storage state
    await page.context().storageState({ path: this.AUTH_FILE });
    Logger.info('Authentication state saved successfully');
  }

  /**
   * Check if authentication state exists
   */
  static hasAuthState(): boolean {
    return fs.existsSync(this.AUTH_FILE);
  }

  /**
   * Clear authentication state
   */
  static clearAuthState(): void {
    if (this.hasAuthState()) {
      fs.unlinkSync(this.AUTH_FILE);
      Logger.info('Authentication state cleared');
    }
  }

  /**
   * Verify user is authenticated
   */
  static async verifyAuthenticated(page: Page): Promise<boolean> {
    try {
      // Check for authenticated elements (customize based on your app)
      const isAuthenticated = await page.locator('.inventory_container').isVisible({
        timeout: 5000,
      });
      return isAuthenticated;
    } catch {
      return false;
    }
  }

  /**
   * Re-authenticate if session expired
   */
  static async reAuthenticateIfNeeded(
    page: Page,
    email: string,
    password: string
  ): Promise<void> {
    const isAuthenticated = await this.verifyAuthenticated(page);

    if (!isAuthenticated) {
      Logger.warn('Session expired, re-authenticating...');
      await this.loginAndSaveState(page, email, password);
    }
  }
}
