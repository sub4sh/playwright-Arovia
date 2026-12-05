class LoginPage {
  constructor(page) {
    this.page = page;
     this.page = page;
    this.usernameField = page.locator('[data-test="username"]');
    this.passwordField = page.getByPlaceholder('Password');
    this.loginButton= page.getByRole('button', { name: 'Login' })
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(username, password) {
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
    await this.loginButton.click();
   

    // await this.page.pause();
  }
}

module.exports = { LoginPage };
