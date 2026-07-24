import { test, expect } from '../../src/fixtures/ecommerce.fixture';
import { NetworkHooks, BrowserHooks } from '../../src/hooks';

/**
 * Examples demonstrating hook usage
 */
test.describe('Hooks Usage Examples', () => {
  test.beforeEach(async ({ page }) => {
    // Enable network request/response logging
    await NetworkHooks.logRequests(page);
    await NetworkHooks.logResponses(page);

    // Capture console logs and errors
    BrowserHooks.captureConsoleLogs(page);
    BrowserHooks.capturePageErrors(page);
  });

  test('example: using network hooks to wait for API call', async ({ page, productsPage }) => {
    await productsPage.open('/inventory.html');

    // Wait for specific API call
    await NetworkHooks.waitForAPICall(page, '/api/products');

    await productsPage.verifyLoaded();
  });

  test('example: blocking images to speed up test', async ({ page, productsPage }) => {
    // Block images and fonts for faster loading
    await NetworkHooks.blockResources(page, ['image', 'font']);

    await productsPage.open('/inventory.html');
    await productsPage.verifyLoaded();
  });

  test('example: mocking API response', async ({ page }) => {
    // Mock API response
    await NetworkHooks.mockAPIResponse(
      page,
      '**/api/products',
      { products: [{ id: 1, name: 'Mocked Product' }] },
      200
    );

    await page.goto('/inventory.html');
    // Your test logic here
  });

  test('example: capturing performance metrics', async ({ page, productsPage }) => {
    await productsPage.open('/inventory.html');
    await productsPage.verifyLoaded();

    const metrics = await BrowserHooks.getPerformanceMetrics(page);

    expect(metrics.loadComplete).toBeGreaterThan(0);
    expect(metrics.firstContentfulPaint).toBeGreaterThan(0);
  });

  test.afterEach(async () => {
    // Get network statistics
    const stats = NetworkHooks.getNetworkStats();
    console.log('Network Stats:', stats);

    // Clear network logs
    NetworkHooks.clearLogs();
  });
});
