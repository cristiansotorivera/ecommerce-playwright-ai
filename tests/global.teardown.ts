import { Logger } from '../src/utils/logger';
// Avoid the hooks barrel here: it registers per-test hooks on import.
import { DataCleanupHooks } from '../src/hooks/data-cleanup.hooks';

async function globalTeardown() {
  Logger.info('Starting global test teardown...');

  // Archive test results if enabled
  if (process.env.ARCHIVE_RESULTS === 'true') {
    const timestamp = new Date().toISOString().split('T')[0];
    Logger.info('Archiving test results...');
    await DataCleanupHooks.archiveTestResults(timestamp);
    Logger.info('Results archived');
  }

  // Final disk usage report
  const usage = DataCleanupHooks.getDiskUsage();
  Logger.info('Final disk usage (MB):', usage);

  // Add any global cleanup tasks here
  // e.g., clearing test data, closing connections, etc.
}

export default globalTeardown;
