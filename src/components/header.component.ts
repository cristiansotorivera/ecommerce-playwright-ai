import { Page, Locator } from '@playwright/test';

export class HeaderComponent {
  readonly cartLink: Locator;
  readonly menuButton: Locator;
  readonly cartBadge: Locator;

  constructor(private readonly page: Page) {
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async openCart() {
    await this.cartLink.click();
  }

  async getCartItemCount(): Promise<string> {
    return (await this.cartBadge.textContent()) || '0';
  }

  async openMenu() {
    await this.menuButton.click();
  }
}
