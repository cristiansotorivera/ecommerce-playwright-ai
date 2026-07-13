import { test, expect } from '../../../src/fixtures/ecommerce.fixture';
import { PRODUCTS } from '../../../src/data/products/products';

test.describe('@smoke @checkout Checkout Flow', () => {
  test('authenticated user can complete checkout process', async ({
    productsPage,
    cartPage,
    page,
  }) => {
    await productsPage.open('/inventory.html');
    await productsPage.verifyLoaded();

    // Add product to cart
    await productsPage.addProductToCart(PRODUCTS.backpack.addToCartTestId);
    await productsPage.openCart();

    // Verify cart
    await cartPage.verifyLoaded();
    await cartPage.verifyProductIsInCart(PRODUCTS.backpack.name);

    // Proceed to checkout
    await page.locator('[data-test="checkout"]').click();

    // Fill checkout information
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('12345');
    await page.locator('[data-test="continue"]').click();

    // Verify checkout overview
    await expect(page.getByText('Checkout: Overview')).toBeVisible();
    await expect(page.getByText(PRODUCTS.backpack.name)).toBeVisible();

    // Complete checkout
    await page.locator('[data-test="finish"]').click();

    // Verify order confirmation
    await expect(page.getByText('Thank you for your order!')).toBeVisible();
  });
});
