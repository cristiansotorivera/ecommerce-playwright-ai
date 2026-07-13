import { apiTest as test, expect } from '../../src/fixtures/api.fixture';

test.describe('@api Example API Tests', () => {
  test('should return 200 status for valid request', async ({ api }) => {
    const response = await api.get('/');

    await api.verifyStatusCode(response, 200);
    expect(response.ok()).toBeTruthy();
  });

  test('should handle POST requests', async ({ api }) => {
    const payload = {
      username: 'test_user',
      password: 'test_password',
    };

    const response = await api.post('/api/login', {
      data: payload,
    });

    expect(response.status()).toBeLessThan(500);
  });
});
