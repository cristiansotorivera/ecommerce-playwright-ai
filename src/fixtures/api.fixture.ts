import { test as base } from '@playwright/test';
import { BaseAPI } from '../api/base.api';

type APIFixtures = {
  api: BaseAPI;
};

export const apiTest = base.extend<APIFixtures>({
  api: async ({ request }, use) => {
    await use(new BaseAPI(request));
  },
});

export { expect } from '@playwright/test';
