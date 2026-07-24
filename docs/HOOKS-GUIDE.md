# Hooks Guide

## Overview

Hooks provide reusable functionality for test setup, teardown, and common operations. This framework includes comprehensive hooks for various testing scenarios.

## Available Hooks

### 1. Test Hooks (`test.hooks.ts`)

Standard test lifecycle hooks with built-in logging and screenshot capture.

#### Usage

```typescript
import { testHooks } from '../hooks';

test.describe('My Tests', () => {
  testHooks.beforeEach;
  testHooks.afterEach;
  testHooks.beforeAll;
  testHooks.afterAll;

  test('my test', async ({ page }) => {
    // Test logic
  });
});
```

#### Features

- ✅ Automatic test logging with timestamps
- ✅ Screenshot capture on test failure
- ✅ Test duration tracking
- ✅ Optional cookie clearing after each test
- ✅ Optional auto-navigation to base URL

#### Environment Variables

- `AUTO_NAVIGATE=true` - Navigate to base URL before each test
- `CLEAR_COOKIES=true` - Clear cookies after each test

---

### 2. Authentication Hooks (`authentication.hooks.ts`)

Handle user authentication, session management, and state persistence.

#### Methods

**`loginAndSaveState(page, email, password)`**
```typescript
await AuthenticationHooks.loginAndSaveState(
  page,
  'user@example.com',
  'password123'
);
```

**`hasAuthState()`**
```typescript
if (AuthenticationHooks.hasAuthState()) {
  // Authentication state exists
}
```

**`clearAuthState()`**
```typescript
AuthenticationHooks.clearAuthState();
```

**`verifyAuthenticated(page)`**
```typescript
const isAuth = await AuthenticationHooks.verifyAuthenticated(page);
```

**`reAuthenticateIfNeeded(page, email, password)`**
```typescript
await AuthenticationHooks.reAuthenticateIfNeeded(
  page,
  'user@example.com',
  'password123'
);
```

#### Example

```typescript
test.beforeEach(async ({ page }) => {
  await AuthenticationHooks.reAuthenticateIfNeeded(
    page,
    process.env.TEST_USER_EMAIL!,
    process.env.TEST_USER_PASSWORD!
  );
});
```

---

### 3. Network Hooks (`network.hooks.ts`)

Monitor, mock, and control network activity during tests.

#### Methods

**Log Network Activity**
```typescript
await NetworkHooks.logRequests(page);
await NetworkHooks.logResponses(page);
```

**Block Resources**
```typescript
await NetworkHooks.blockResources(page, ['image', 'font', 'stylesheet']);
```

**Mock API Responses**
```typescript
await NetworkHooks.mockAPIResponse(
  page,
  '**/api/products',
  { products: [] },
  200
);
```

**Wait for API Calls**
```typescript
await NetworkHooks.waitForAPICall(page, '/api/login');
```

**Get Network Statistics**
```typescript
const stats = NetworkHooks.getNetworkStats();
console.log(stats.totalRequests);
console.log(stats.failedRequests);
```

**Get Requests by Pattern**
```typescript
const apiRequests = NetworkHooks.getRequestsByPattern(/api\/products/);
```

**Get Responses by Status**
```typescript
const errors = NetworkHooks.getResponsesByStatus(500);
```

#### Example

```typescript
test('should handle API calls', async ({ page }) => {
  await NetworkHooks.logRequests(page);
  await NetworkHooks.logResponses(page);

  await page.goto('/products');
  await NetworkHooks.waitForAPICall(page, '/api/products');

  const stats = NetworkHooks.getNetworkStats();
  expect(stats.failedRequests).toBe(0);

  NetworkHooks.clearLogs();
});
```

---

### 4. Browser Hooks (`browser.hooks.ts`)

Capture browser events, configure browser behavior, and collect performance metrics.

#### Methods

**Capture Console Logs**
```typescript
BrowserHooks.captureConsoleLogs(page);
```

**Capture Page Errors**
```typescript
BrowserHooks.capturePageErrors(page);
```

**Capture Request Failures**
```typescript
BrowserHooks.captureRequestFailures(page);
```

**Handle Dialogs**
```typescript
BrowserHooks.setupDialogHandler(page, true); // true = accept, false = dismiss
```

**Handle Downloads**
```typescript
await BrowserHooks.setupDownloadHandler(page, './downloads');
```

**Clear Browser Data**
```typescript
await BrowserHooks.clearBrowserData(context);
```

**Set Geolocation**
```typescript
await BrowserHooks.setGeolocation(context, 40.7128, -74.0060); // NYC
```

**Set Timezone**
```typescript
await BrowserHooks.setTimezone(context, 'America/New_York');
```

**Offline Mode**
```typescript
await BrowserHooks.setOfflineMode(context, true);
```

**Performance Metrics**
```typescript
const metrics = await BrowserHooks.getPerformanceMetrics(page);
console.log(metrics.loadComplete);
console.log(metrics.firstContentfulPaint);
```

#### Example

```typescript
test('should capture browser events', async ({ page }) => {
  BrowserHooks.captureConsoleLogs(page);
  BrowserHooks.capturePageErrors(page);
  BrowserHooks.setupDialogHandler(page, true);

  await page.goto('/products');

  const metrics = await BrowserHooks.getPerformanceMetrics(page);
  expect(metrics.loadComplete).toBeLessThan(5000);
});
```

---

### 5. Data Cleanup Hooks (`data-cleanup.hooks.ts`)

Manage test artifacts, clean up old files, and archive results.

#### Methods

**Clean Test Artifacts**
```typescript
await DataCleanupHooks.cleanTestArtifacts();
```

**Clean Old Screenshots**
```typescript
await DataCleanupHooks.cleanOldScreenshots(7); // Days old
```

**Clean Auth State**
```typescript
await DataCleanupHooks.cleanAuthState();
```

**Archive Test Results**
```typescript
await DataCleanupHooks.archiveTestResults('release-1.0');
```

**Get Disk Usage**
```typescript
const usage = DataCleanupHooks.getDiskUsage();
console.log(usage); // { screenshots: 15.5, 'test-results': 120.3 }
```

#### Example

```typescript
test.afterAll(async () => {
  // Archive results before cleaning
  await DataCleanupHooks.archiveTestResults('nightly-run');
  
  // Clean old screenshots
  await DataCleanupHooks.cleanOldScreenshots(7);
  
  // Check disk usage
  const usage = DataCleanupHooks.getDiskUsage();
  console.log('Disk usage (MB):', usage);
});
```

---

## Common Patterns

### Pattern 1: Complete Network Monitoring

```typescript
test.describe('E-commerce Flow', () => {
  test.beforeEach(async ({ page }) => {
    await NetworkHooks.logRequests(page);
    await NetworkHooks.logResponses(page);
    await NetworkHooks.blockResources(page, ['image', 'font']);
  });

  test('checkout flow', async ({ page }) => {
    await page.goto('/checkout');
    await NetworkHooks.waitForAPICall(page, '/api/payment');
    
    const stats = NetworkHooks.getNetworkStats();
    expect(stats.failedRequests).toBe(0);
  });

  test.afterEach(() => {
    NetworkHooks.clearLogs();
  });
});
```

### Pattern 2: Session Management

```typescript
test.describe('Authenticated Tests', () => {
  test.beforeEach(async ({ page }) => {
    await AuthenticationHooks.reAuthenticateIfNeeded(
      page,
      process.env.TEST_USER_EMAIL!,
      process.env.TEST_USER_PASSWORD!
    );
  });

  test('view profile', async ({ page }) => {
    const isAuth = await AuthenticationHooks.verifyAuthenticated(page);
    expect(isAuth).toBeTruthy();
  });
});
```

### Pattern 3: Performance Testing

```typescript
test('page load performance', async ({ page }) => {
  BrowserHooks.captureConsoleLogs(page);
  
  await page.goto('/products');
  
  const metrics = await BrowserHooks.getPerformanceMetrics(page);
  
  expect(metrics.loadComplete).toBeLessThan(3000);
  expect(metrics.firstContentfulPaint).toBeLessThan(1500);
});
```

### Pattern 4: API Mocking

```typescript
test('test with mocked data', async ({ page }) => {
  // Mock products API
  await NetworkHooks.mockAPIResponse(
    page,
    '**/api/products',
    {
      products: [
        { id: 1, name: 'Test Product', price: 99.99 }
      ]
    }
  );

  await page.goto('/products');
  
  // Verify mocked data is displayed
  await expect(page.getByText('Test Product')).toBeVisible();
});
```

### Pattern 5: Cleanup Strategy

```typescript
test.describe('Suite with cleanup', () => {
  test.beforeAll(async () => {
    // Clean before starting
    await DataCleanupHooks.cleanTestArtifacts();
  });

  // ... tests here ...

  test.afterAll(async () => {
    // Archive results
    await DataCleanupHooks.archiveTestResults();
    
    // Clean old files
    await DataCleanupHooks.cleanOldScreenshots(7);
  });
});
```

---

## Best Practices

### 1. Use Hooks Selectively
Don't enable all hooks for all tests. Only use what you need.

```typescript
// ❌ Bad - Too much overhead
test.beforeEach(async ({ page, context }) => {
  await NetworkHooks.logRequests(page);
  await NetworkHooks.logResponses(page);
  BrowserHooks.captureConsoleLogs(page);
  BrowserHooks.capturePageErrors(page);
  await BrowserHooks.setGeolocation(context, 0, 0);
});

// ✅ Good - Only what's needed
test.beforeEach(async ({ page }) => {
  await NetworkHooks.logRequests(page);
});
```

### 2. Clean Up After Tests
Always clear logs and temporary data.

```typescript
test.afterEach(() => {
  NetworkHooks.clearLogs();
});
```

### 3. Use Environment Variables
Make hooks configurable via environment variables.

```typescript
if (process.env.ENABLE_NETWORK_LOGGING === 'true') {
  await NetworkHooks.logRequests(page);
}
```

### 4. Archive Before Cleaning
Always archive important results before cleanup.

```typescript
await DataCleanupHooks.archiveTestResults('important-run');
await DataCleanupHooks.cleanTestArtifacts();
```

---

## Troubleshooting

### Network hooks not capturing requests
Ensure hooks are set up **before** navigation:

```typescript
// ✅ Correct order
await NetworkHooks.logRequests(page);
await page.goto('/products');

// ❌ Wrong order
await page.goto('/products');
await NetworkHooks.logRequests(page); // Too late!
```

### Performance metrics showing 0
Ensure page has fully loaded:

```typescript
await page.goto('/products');
await page.waitForLoadState('load');
const metrics = await BrowserHooks.getPerformanceMetrics(page);
```

### Disk cleanup not working
Check file permissions and paths:

```typescript
const usage = DataCleanupHooks.getDiskUsage();
console.log(usage); // Verify directories exist
```

---

## Configuration

Add to your `.env` file:

```bash
# Test Hooks
AUTO_NAVIGATE=false
CLEAR_COOKIES=false
DEBUG=false

# Network Hooks
ENABLE_NETWORK_LOGGING=false

# Cleanup
ARCHIVE_RESULTS=true
CLEAN_OLD_FILES=true
```
