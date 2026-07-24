import { test, expect } from '../../src/fixtures/ecommerce.fixture';
import { BrowserHooks } from '../../src/hooks';

test.describe('Advanced Hook Examples', () => {
  test('example: handling browser dialogs', async ({ page, productsPage }) => {
    // Setup dialog handler to auto-accept alerts
    BrowserHooks.setupDialogHandler(page, true);

    await productsPage.open('/inventory.html');

    // If page shows alert, it will be auto-accepted
    await page.evaluate(() => {
      alert('This alert will be auto-accepted');
    });
  });

  test('example: capturing request failures', async ({ page, productsPage }) => {
    // Capture failed requests
    BrowserHooks.captureRequestFailures(page);

    await productsPage.open('/inventory.html');
    await productsPage.verifyLoaded();

    // Any failed requests will be logged
  });

  test('example: setting geolocation', async ({ context, page }) => {
    // Set geolocation to New York
    await BrowserHooks.setGeolocation(context, 40.7128, -74.006);

    await page.goto('/');
    // Your location-based test logic here
  });

  test('example: offline mode testing', async ({ context, page }) => {
    await page.goto('/inventory.html');

    // Enable offline mode
    await BrowserHooks.setOfflineMode(context, true);

    // Test offline behavior
    const isOnline = await page.evaluate(() => navigator.onLine);
    expect(isOnline).toBe(false);

    // Disable offline mode
    await BrowserHooks.setOfflineMode(context, false);
  });
});
