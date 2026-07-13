import { Logger } from '../src/utils/logger';

async function globalTeardown() {
  Logger.info('Starting global test teardown...');

  // Add any global cleanup tasks here
  // e.g., clearing test data, closing connections, etc.
}

export default globalTeardown;
