const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../page/loginpage');

test('unauthorized access to inventory is refused', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto('https://www.saucedemo.com/inventory.html');

  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(loginPage.loginButton).toBeVisible();

  // await page.pause();
});