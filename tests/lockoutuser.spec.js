const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../page/loginpage');

// tells getByTestId to read the site's data-test attribute
// test.use({ testIdAttribute: 'data-test' });

test('locked_out_user login', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('locked_out_user', 'secret_sauce');

  // error message is shown
  await expect(loginPage.errorMessage).toBeVisible();
  await expect(loginPage.errorMessage).toContainText('locked out');

  // user stays on the login page
  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(loginPage.loginButton).toBeVisible();
  // await page.pause();
});