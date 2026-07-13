import { Logger } from '../src/utils/logger';

async function globalSetup() {
  Logger.info('Starting global test setup...');
  Logger.info(`Environment: ${process.env.TEST_ENV || 'dev'}`);
  Logger.info(`Base URL: ${process.env.BASE_URL || 'default'}`);

  // Add any global setup tasks here
  // e.g., database seeding, test data preparation, etc.
}

export default globalSetup;
