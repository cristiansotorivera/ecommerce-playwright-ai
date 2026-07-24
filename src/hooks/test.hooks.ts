import { test as base } from '@playwright/test';
import { Logger } from '../utils/logger';
import { ScreenshotHelper } from '../utils/screenshot-helper';

/**
 * Test hooks for common setup/teardown operations
 */
export const testHooks = {
  /**
   * Before each test hook
   */
  beforeEach: base.beforeEach(async ({ page }, testInfo) => {
    Logger.info(`Starting test: ${testInfo.title}`);
    Logger.info(`Test file: ${testInfo.file}`);
    Logger.info(`Project: ${testInfo.project.name}`);

    // Navigate to base URL before each test
    if (process.env.AUTO_NAVIGATE === 'true') {
      await page.goto('/');
    }
  }),

  /**
   * After each test hook
   */
  afterEach: base.afterEach(async ({ page }, testInfo) => {
    Logger.info(`Finished test: ${testInfo.title}`);
    Logger.info(`Status: ${testInfo.status}`);
    Logger.info(`Duration: ${testInfo.duration}ms`);

    // Take screenshot on failure
    if (testInfo.status === 'failed') {
      Logger.error(`Test failed: ${testInfo.title}`, testInfo.errors);

      try {
        await ScreenshotHelper.takeScreenshot(
          page,
          `failure-${testInfo.title.replace(/\s+/g, '-')}`
        );
      } catch (error) {
        Logger.error('Failed to take failure screenshot', error);
      }
    }

    // Clear cookies after each test if enabled
    if (process.env.CLEAR_COOKIES === 'true') {
      await page.context().clearCookies();
    }
  }),

  /**
   * Before all tests hook
   */
  beforeAll: base.beforeAll(async () => {
    Logger.info('Starting test suite execution');
    Logger.info(`Environment: ${process.env.TEST_ENV || 'dev'}`);
    Logger.info(`Base URL: ${process.env.BASE_URL}`);
  }),

  /**
   * After all tests hook
   */
  afterAll: base.afterAll(async () => {
    Logger.info('Completed test suite execution');
  }),
};
