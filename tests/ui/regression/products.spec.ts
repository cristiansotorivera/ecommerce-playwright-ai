import { test, expect } from '../../../src/fixtures/ecommerce.fixture';
import { TestDataManager } from '../../../src/data/test-data.manager';

test.describe('@regression Product Management', () => {
  test('should display all products on products page', async ({ productsPage, page }) => {
    await productsPage.open('/inventory.html');
    await productsPage.verifyLoaded();

    const productItems = page.locator('.inventory_item');
    const count = await productItems.count();

    expect(count).toBeGreaterThan(0);
  });

  test('should be able to sort products by price', async ({ productsPage, page }) => {
    await productsPage.open('/inventory.html');
    await productsPage.verifyLoaded();

    const sortDropdown = page.locator('[data-test="product-sort-container"]');
    await sortDropdown.selectOption('lohi');

    const firstProductPrice = page.locator('.inventory_item_price').first();
    await expect(firstProductPrice).toBeVisible();
  });

  test('should add multiple products to cart', async ({ productsPage, header, page }) => {
    await productsPage.open('/inventory.html');
    await productsPage.verifyLoaded();

    const products = TestDataManager.getAllProducts();
    const productsToAdd = products.slice(0, 3);

    for (const product of productsToAdd) {
      await productsPage.addProductToCart(product.addToCartTestId);
    }

    const cartBadge = await header.getCartItemCount();
    expect(cartBadge).toBe('3');
  });
});
