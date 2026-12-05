const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../page/loginpage');
const { LogoutPage } = require('../page/LogOutPage');


// After logout the user must return to the login page, so the session is closed.
test('logout returns the user to the login page', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const logoutPage = new LogoutPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory\.html/);

  await logoutPage.logout();
  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(loginPage.loginButton).toBeVisible();
});