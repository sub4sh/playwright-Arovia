class Cart {
  constructor(page) {
    this.page = page;
    this.clickcart = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    this.clickcart2 = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.itemNames = page.locator('[data-test="inventory-item-name"]');
  }

  async addTwoProducts() {
    await this.clickcart.click();
    await this.clickcart2.click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}

module.exports = { Cart };