import { Logger } from '../src/utils/logger';
// Avoid the hooks barrel here: it registers per-test hooks on import.
import { DataCleanupHooks } from '../src/hooks/data-cleanup.hooks';

async function globalSetup() {
  Logger.info('Starting global test setup...');
  Logger.info(`Environment: ${process.env.TEST_ENV || 'dev'}`);
  Logger.info(`Base URL: ${process.env.BASE_URL || 'default'}`);

  // Clean old test artifacts if enabled
  if (process.env.CLEAN_BEFORE_RUN === 'true') {
    Logger.info('Cleaning old test artifacts...');
    await DataCleanupHooks.cleanOldScreenshots(7);
    Logger.info('Cleanup complete');
  }

  // Check disk usage
  const usage = DataCleanupHooks.getDiskUsage();
  Logger.info('Current disk usage (MB):', usage);

  // Add any global setup tasks here
  // e.g., database seeding, test data preparation, etc.
}

export default globalSetup;
