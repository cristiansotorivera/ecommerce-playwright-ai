import * as dotenv from 'dotenv';

dotenv.config();

export type Environment = 'dev' | 'qa' | 'stage' | 'prod';

export interface EnvironmentConfig {
  baseURL: string;
  apiBaseURL: string;
  timeout: number;
  retries: number;
}

const environments: Record<Environment, EnvironmentConfig> = {
  dev: {
    baseURL: process.env.DEV_BASE_URL || 'https://www.saucedemo.com',
    apiBaseURL: process.env.DEV_API_BASE_URL || 'https://www.saucedemo.com',
    timeout: 30000,
    retries: 0,
  },
  qa: {
    baseURL: process.env.QA_BASE_URL || 'https://www.saucedemo.com',
    apiBaseURL: process.env.QA_API_BASE_URL || 'https://www.saucedemo.com',
    timeout: 30000,
    retries: 1,
  },
  stage: {
    baseURL: process.env.STAGE_BASE_URL || 'https://www.saucedemo.com',
    apiBaseURL: process.env.STAGE_API_BASE_URL || 'https://www.saucedemo.com',
    timeout: 45000,
    retries: 2,
  },
  prod: {
    baseURL: process.env.PROD_BASE_URL || 'https://www.saucedemo.com',
    apiBaseURL: process.env.PROD_API_BASE_URL || 'https://www.saucedemo.com',
    timeout: 60000,
    retries: 2,
  },
};

export class EnvironmentManager {
  private static instance: EnvironmentManager;
  private currentEnv: Environment;

  private constructor() {
    this.currentEnv = (process.env.TEST_ENV as Environment) || 'dev';
  }

  static getInstance(): EnvironmentManager {
    if (!EnvironmentManager.instance) {
      EnvironmentManager.instance = new EnvironmentManager();
    }
    return EnvironmentManager.instance;
  }

  getConfig(): EnvironmentConfig {
    return environments[this.currentEnv];
  }

  getCurrentEnvironment(): Environment {
    return this.currentEnv;
  }

  getBaseURL(): string {
    return this.getConfig().baseURL;
  }

  getAPIBaseURL(): string {
    return this.getConfig().apiBaseURL;
  }

  getTimeout(): number {
    return this.getConfig().timeout;
  }

  getRetries(): number {
    return this.getConfig().retries;
  }
}

export const envConfig = EnvironmentManager.getInstance();
