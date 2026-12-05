const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../page/loginpage');
const { Cart } = require('../page/cart');

test('standard_user adds two products to the cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const cart = new Cart(page);

  // log in
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory\.html/);

  // add two products
  await cart.addTwoProducts();

  // the cart shows 2
  await expect(cart.cartBadge).toHaveText('2');

  // both product names appear on the cart page
  await cart.openCart();
  await expect(page).toHaveURL(/cart\.html/);
  await expect(cart.itemNames).toHaveText([
    'Sauce Labs Backpack',
    'Sauce Labs Bike Light',
  ]);
});