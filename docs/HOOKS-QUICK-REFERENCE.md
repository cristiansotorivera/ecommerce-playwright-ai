# Hooks Quick Reference

## Import

```typescript
import {
  testHooks,
  AuthenticationHooks,
  NetworkHooks,
  BrowserHooks,
  DataCleanupHooks
} from '../src/hooks';
```

---

## Test Hooks

```typescript
// Use in test suites
testHooks.beforeEach;
testHooks.afterEach;
testHooks.beforeAll;
testHooks.afterAll;
```

**Environment Variables:**
- `AUTO_NAVIGATE=true` - Auto navigate to base URL
- `CLEAR_COOKIES=true` - Clear cookies after each test

---

## Authentication Hooks

| Method | Purpose |
|--------|---------|
| `loginAndSaveState(page, email, password)` | Login and save auth state |
| `hasAuthState()` | Check if auth state exists |
| `clearAuthState()` | Delete auth state |
| `verifyAuthenticated(page)` | Check if user is authenticated |
| `reAuthenticateIfNeeded(page, email, password)` | Re-login if session expired |

**Quick Example:**
```typescript
await AuthenticationHooks.reAuthenticateIfNeeded(page, 'user@test.com', 'pass');
```

---

## Network Hooks

| Method | Purpose |
|--------|---------|
| `logRequests(page)` | Log all HTTP requests |
| `logResponses(page)` | Log all HTTP responses |
| `blockResources(page, types)` | Block images/fonts/etc |
| `mockAPIResponse(page, url, data, status)` | Mock API endpoint |
| `waitForAPICall(page, urlPattern)` | Wait for specific API call |
| `getNetworkStats()` | Get request/response stats |
| `getRequestsByPattern(pattern)` | Filter requests by URL pattern |
| `getResponsesByStatus(code)` | Filter responses by status code |
| `clearLogs()` | Clear all network logs |

**Quick Example:**
```typescript
await NetworkHooks.logRequests(page);
await NetworkHooks.blockResources(page, ['image', 'font']);
await NetworkHooks.waitForAPICall(page, '/api/products');
const stats = NetworkHooks.getNetworkStats();
NetworkHooks.clearLogs();
```

---

## Browser Hooks

| Method | Purpose |
|--------|---------|
| `captureConsoleLogs(page)` | Capture browser console output |
| `capturePageErrors(page)` | Capture page errors |
| `captureRequestFailures(page)` | Log failed requests |
| `setupDialogHandler(page, accept)` | Handle alerts/confirms |
| `setupDownloadHandler(page, path)` | Handle file downloads |
| `clearBrowserData(context)` | Clear cookies/permissions |
| `setGeolocation(context, lat, lng)` | Set location |
| `setTimezone(context, tz)` | Set timezone |
| `setOfflineMode(context, offline)` | Toggle offline mode |
| `getPerformanceMetrics(page)` | Get performance data |

**Quick Example:**
```typescript
BrowserHooks.captureConsoleLogs(page);
BrowserHooks.capturePageErrors(page);
const metrics = await BrowserHooks.getPerformanceMetrics(page);
```

---

## Data Cleanup Hooks

| Method | Purpose |
|--------|---------|
| `cleanTestArtifacts()` | Delete screenshots/reports |
| `cleanOldScreenshots(days)` | Delete old screenshots |
| `cleanAuthState()` | Delete auth state |
| `archiveTestResults(name)` | Archive test results |
| `getDiskUsage()` | Get disk usage stats |

**Quick Example:**
```typescript
await DataCleanupHooks.archiveTestResults('release-1.0');
await DataCleanupHooks.cleanOldScreenshots(7);
const usage = DataCleanupHooks.getDiskUsage();
```

---

## Common Patterns

### Pattern: Network Monitoring
```typescript
test.beforeEach(async ({ page }) => {
  await NetworkHooks.logRequests(page);
  await NetworkHooks.logResponses(page);
});

test('my test', async ({ page }) => {
  await page.goto('/products');
  const stats = NetworkHooks.getNetworkStats();
  expect(stats.failedRequests).toBe(0);
});

test.afterEach(() => NetworkHooks.clearLogs());
```

### Pattern: Performance Testing
```typescript
test('performance', async ({ page }) => {
  await page.goto('/products');
  const metrics = await BrowserHooks.getPerformanceMetrics(page);
  expect(metrics.loadComplete).toBeLessThan(3000);
});
```

### Pattern: API Mocking
```typescript
test('mock API', async ({ page }) => {
  await NetworkHooks.mockAPIResponse(
    page,
    '**/api/products',
    { products: [{ id: 1, name: 'Test' }] }
  );
  await page.goto('/products');
});
```

### Pattern: Session Management
```typescript
test.beforeEach(async ({ page }) => {
  await AuthenticationHooks.reAuthenticateIfNeeded(
    page,
    process.env.TEST_USER_EMAIL!,
    process.env.TEST_USER_PASSWORD!
  );
});
```

### Pattern: Cleanup
```typescript
test.afterAll(async () => {
  await DataCleanupHooks.archiveTestResults();
  await DataCleanupHooks.cleanOldScreenshots(7);
});
```

---

## Environment Variables

Add to `.env`:

```bash
# Test Hooks
AUTO_NAVIGATE=false
CLEAR_COOKIES=false
DEBUG=false

# Cleanup
CLEAN_BEFORE_RUN=true
ARCHIVE_RESULTS=true
```

---

## Tips

✅ **DO:**
- Set up network hooks before navigation
- Clear logs after each test
- Archive before cleaning
- Use DEBUG=true for troubleshooting

❌ **DON'T:**
- Enable all hooks for all tests
- Forget to clear logs
- Clean before archiving
- Use hooks after page load

---

For detailed documentation, see [HOOKS-GUIDE.md](./HOOKS-GUIDE.md)
