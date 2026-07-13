# Framework Architecture

## Overview

This framework follows the **Page Object Model (POM)** pattern with custom fixtures for better test organization and reusability.

## Directory Structure

```
ecommerce-playwright-ai/
├── src/
│   ├── pages/          # Page Object Models
│   ├── components/     # Reusable UI components
│   ├── fixtures/       # Custom test fixtures
│   ├── api/           # API clients
│   ├── data/          # Test data
│   ├── utils/         # Utility functions
│   └── config/        # Configuration management
├── tests/
│   ├── ui/            # UI tests
│   │   ├── smoke/     # Smoke tests
│   │   └── regression/ # Regression tests
│   └── api/           # API tests
└── mcp/               # MCP server implementation
```

## Design Patterns

### Page Object Model
- Each page is a class extending `BasePage`
- Locators are defined as class properties
- Actions are methods that interact with the page
- Assertions are kept in tests, not page objects

### Fixtures
- Custom fixtures provide page objects and components
- Fixtures handle setup and teardown automatically
- Type-safe with TypeScript

### Component Pattern
- Reusable UI elements (header, footer, modals)
- Shared across multiple pages
- Injected via fixtures

## Test Organization

### Tags
- `@smoke` - Critical user flows
- `@cart` - Cart functionality
- `@checkout` - Checkout scenarios
- `@regression` - Full test coverage
- `@api` - API tests

### Naming Convention
- Test files: `feature.spec.ts` or `feature.smoke.spec.ts`
- Page objects: `feature.page.ts`
- Components: `name.component.ts`
- Fixtures: `name.fixture.ts`

## Configuration Management

Environment-specific configurations are managed through:
- `src/config/environment.config.ts` - Environment manager
- `.env` files for secrets
- `playwright.config.ts` for Playwright settings

## Best Practices

1. **Single Responsibility** - Each page/component has one clear purpose
2. **DRY (Don't Repeat Yourself)** - Reuse code via utilities and base classes
3. **Explicit Waits** - Always wait for elements before interaction
4. **Meaningful Names** - Descriptive variable and function names
5. **Type Safety** - Leverage TypeScript for compile-time checks
