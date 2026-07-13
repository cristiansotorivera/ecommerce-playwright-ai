# Getting Started

## Prerequisites

- Node.js 18+ 
- npm or yarn
- Git

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ecommerce-playwright-ai
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install
```

4. Create `.env` file:
```bash
BASE_URL=https://www.saucedemo.com
API_BASE_URL=https://www.saucedemo.com
TEST_USER_EMAIL=standard_user
TEST_USER_PASSWORD=secret_sauce
TEST_ENV=dev
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run specific test suites
```bash
npm run test:smoke      # Smoke tests
npm run test:cart       # Cart tests
npm run test:checkout   # Checkout tests
npm run test:regression # Regression tests
npm run test:api        # API tests
```

### Run tests in specific browsers
```bash
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

### Run tests in headed mode
```bash
npm run test:headed
```

### Debug tests
```bash
npm run test:debug
```

## View Reports

```bash
npm run report
```

## Code Quality

### Lint code
```bash
npm run lint
```

### Format code
```bash
npm run format
```

### Type check
```bash
npm run type-check
```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `BASE_URL` | Application base URL | `https://www.saucedemo.com` |
| `API_BASE_URL` | API base URL | `https://www.saucedemo.com` |
| `TEST_USER_EMAIL` | Test user email/username | `standard_user` |
| `TEST_USER_PASSWORD` | Test user password | `secret_sauce` |
| `TEST_ENV` | Environment (dev/qa/stage/prod) | `dev` |
| `DEBUG` | Enable debug logging | `true` |
| `HEADLESS` | Run in headless mode | `true` |

## Writing Your First Test

1. Create a new test file in `tests/ui/`:
```typescript
import { test, expect } from '../../src/fixtures/ecommerce.fixture';

test.describe('My Feature', () => {
  test('should do something', async ({ productsPage }) => {
    await productsPage.open('/inventory.html');
    await productsPage.verifyLoaded();
    
    // Your test logic here
  });
});
```

2. Run the test:
```bash
npm test -- my-feature.spec.ts
```

## Troubleshooting

### Tests failing due to timeout
- Increase timeout in `playwright.config.ts`
- Check network connectivity
- Verify application is accessible

### Browser not launching
- Run `npx playwright install` again
- Check system requirements

### Authentication issues
- Verify `.env` credentials
- Check `playwright/.auth/user.json` exists after setup

## Next Steps

- Read [ARCHITECTURE.md](./ARCHITECTURE.md) for framework design
- Check [BEST-PRACTICES.md](./BEST-PRACTICES.md) for coding guidelines
- Explore [MCP-USAGE.md](./MCP-USAGE.md) for AI integration
