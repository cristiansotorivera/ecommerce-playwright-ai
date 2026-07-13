import { USERS } from './users/users';
import { PRODUCTS } from './products/products';

export class TestDataManager {
  static getUser(userType: keyof typeof USERS) {
    return USERS[userType];
  }

  static getProduct(productType: keyof typeof PRODUCTS) {
    return PRODUCTS[productType];
  }

  static getAllUsers() {
    return Object.values(USERS);
  }

  static getAllProducts() {
    return Object.values(PRODUCTS);
  }

  static getRandomUser() {
    const users = this.getAllUsers();
    return users[Math.floor(Math.random() * users.length)];
  }

  static getRandomProduct() {
    const products = this.getAllProducts();
    return products[Math.floor(Math.random() * products.length)];
  }

  static generateRandomEmail(): string {
    const timestamp = Date.now();
    return `test_${timestamp}@example.com`;
  }

  static generateRandomString(length = 10): string {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }
}
