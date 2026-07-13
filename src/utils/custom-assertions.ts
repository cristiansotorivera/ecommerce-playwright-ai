import { expect, Locator, Page } from '@playwright/test';

export class CustomAssertions {
  static async assertElementVisible(locator: Locator, message?: string) {
    await expect(locator, message).toBeVisible();
  }

  static async assertElementHidden(locator: Locator, message?: string) {
    await expect(locator, message).toBeHidden();
  }

  static async assertElementEnabled(locator: Locator, message?: string) {
    await expect(locator, message).toBeEnabled();
  }

  static async assertElementDisabled(locator: Locator, message?: string) {
    await expect(locator, message).toBeDisabled();
  }

  static async assertTextEquals(locator: Locator, expectedText: string, message?: string) {
    await expect(locator, message).toHaveText(expectedText);
  }

  static async assertTextContains(locator: Locator, expectedText: string, message?: string) {
    await expect(locator, message).toContainText(expectedText);
  }

  static async assertElementCount(locator: Locator, count: number, message?: string) {
    await expect(locator, message).toHaveCount(count);
  }

  static async assertURLContains(page: Page, expectedURL: string, message?: string) {
    await expect(page, message).toHaveURL(new RegExp(expectedURL));
  }

  static async assertURLEquals(page: Page, expectedURL: string, message?: string) {
    await expect(page, message).toHaveURL(expectedURL);
  }

  static async assertAttributeValue(
    locator: Locator,
    attribute: string,
    expectedValue: string,
    message?: string
  ) {
    await expect(locator, message).toHaveAttribute(attribute, expectedValue);
  }

  static async assertElementHasClass(
    locator: Locator,
    className: string,
    message?: string
  ) {
    await expect(locator, message).toHaveClass(new RegExp(className));
  }
}
