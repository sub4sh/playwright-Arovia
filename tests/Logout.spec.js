const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../page/loginpage');
const { LogoutPage } = require('../page/LogOutPage');


test('after logout the inventory page is not accessible', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const logoutPage = new LogoutPage(page);

  // log in
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory\.html/);

  // log out
  await logoutPage.logout();
  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(loginPage.loginButton).toBeVisible();

  await page.goto('https://www.saucedemo.com/inventory.html');
  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(loginPage.errorMessage).toContainText('You can only access');
});