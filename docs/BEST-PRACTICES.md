# Best Practices

## Test Writing

### 1. Use Descriptive Test Names
```typescript
// ❌ Bad
test('test1', async ({ page }) => {});

// ✅ Good
test('authenticated user can add backpack to cart', async ({ productsPage, cartPage }) => {});
```

### 2. Use Test Tags
```typescript
test('@smoke @cart user can checkout with single item', async ({ page }) => {});
```

### 3. Keep Tests Independent
Each test should be able to run independently and in any order.

```typescript
// ✅ Good - Each test sets up its own state
test.describe('Cart Tests', () => {
  test('add single item', async ({ productsPage }) => {
    await productsPage.open('/inventory.html');
    // Test logic
  });

  test('add multiple items', async ({ productsPage }) => {
    await productsPage.open('/inventory.html');
    // Test logic
  });
});
```

### 4. Use Page Objects
```typescript
// ❌ Bad - Locators in test
test('login', async ({ page }) => {
  await page.locator('#username').fill('user');
  await page.locator('#password').fill('pass');
  await page.locator('#login-button').click();
});

// ✅ Good - Using page object
test('login', async ({ loginPage }) => {
  await loginPage.login('user', 'pass');
});
```

### 5. Use Custom Assertions
```typescript
import { CustomAssertions } from '../utils/custom-assertions';

test('element is visible', async ({ page }) => {
  const element = page.locator('.my-element');
  await CustomAssertions.assertElementVisible(element, 'Element should be visible');
});
```

## Page Objects

### 1. Extend BasePage
```typescript
export class ProductsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }
}
```

### 2. Define Locators as Properties
```typescript
export class ProductsPage extends BasePage {
  readonly title: Locator;
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.getByText('Products');
    this.addToCartButton = page.locator('[data-test="add-to-cart"]');
  }
}
```

### 3. Create Action Methods
```typescript
async addProductToCart(productId: string) {
  await this.page.locator(`[data-test="${productId}"]`).click();
}
```

### 4. Avoid Assertions in Page Objects
```typescript
// ❌ Bad - Assertion in page object
async verifyTitle() {
  await expect(this.title).toBeVisible(); // Don't do this
}

// ✅ Good - Return elements for assertions in tests
getTitle() {
  return this.title;
}

// In test:
await expect(productsPage.getTitle()).toBeVisible();
```

## Fixtures

### 1. Use Typed Fixtures
```typescript
type MyFixtures = {
  loginPage: LoginPage;
  productsPage: ProductsPage;
};

export const test = base.extend<MyFixtures>({ ... });
```

### 2. Lazy Initialization
```typescript
export const test = base.extend<EcommerceFixtures>({
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },
});
```

## Test Data

### 1. Use Test Data Manager
```typescript
import { TestDataManager } from '../data/test-data.manager';

test('test with random product', async ({ productsPage }) => {
  const product = TestDataManager.getRandomProduct();
  await productsPage.addProductToCart(product.addToCartTestId);
});
```

### 2. Avoid Hard-Coded Values
```typescript
// ❌ Bad
await page.fill('#username', 'test@example.com');

// ✅ Good
import { USERS } from '../data/users/users';
await page.fill('#username', USERS.standard.email);
```

## Waiting Strategies

### 1. Use Auto-Waiting
Playwright auto-waits for elements by default. Trust it.

```typescript
// ✅ Good - Auto-waits
await page.click('.button');

// ❌ Bad - Unnecessary explicit wait
await page.waitForSelector('.button');
await page.click('.button');
```

### 2. Wait for Network
```typescript
await page.waitForLoadState('networkidle');
```

### 3. Wait for Specific Elements
```typescript
await page.locator('.spinner').waitFor({ state: 'hidden' });
```

## Error Handling

### 1. Use Try-Catch for Expected Errors
```typescript
test('handle login error', async ({ loginPage }) => {
  try {
    await loginPage.login('invalid', 'credentials');
  } catch (error) {
    // Handle expected error
  }
});
```

### 2. Take Screenshots on Failure
Playwright does this automatically with `screenshot: 'only-on-failure'` config.

## Performance

### 1. Run Tests in Parallel
Already enabled in `playwright.config.ts` with `fullyParallel: true`.

### 2. Reuse Authentication
Use setup project to authenticate once and reuse the session.

### 3. Use API for Setup
```typescript
test.beforeEach(async ({ request }) => {
  // Create test data via API
  await request.post('/api/products', { data: testProduct });
});
```

## CI/CD

### 1. Use Retries in CI
```typescript
retries: process.env.CI ? 2 : 0,
```

### 2. Limit Workers in CI
```typescript
workers: process.env.CI ? 2 : undefined,
```

### 3. Generate Reports
```typescript
reporter: [
  ['html', { open: 'never' }],
  ['json', { outputFile: 'results.json' }],
  ['junit', { outputFile: 'junit.xml' }],
],
```

## Code Quality

### 1. Use TypeScript Strictly
Enable strict mode in `tsconfig.json`.

### 2. Lint Your Code
```bash
npm run lint
npm run format
```

### 3. Type Check
```bash
npm run type-check
```

## Common Pitfalls

### ❌ Don't Use `page.waitForTimeout()`
Use explicit waits for specific conditions instead.

### ❌ Don't Chain Multiple Actions Without Waits
```typescript
// Bad
await page.click('.button');
await page.fill('.input', 'text'); // Might fail

// Good
await page.click('.button');
await page.waitForSelector('.input');
await page.fill('.input', 'text');
```

### ❌ Don't Test Third-Party Code
Focus on your application's functionality.

### ❌ Don't Make Tests Dependent on Each Other
Each test should be able to run independently.
