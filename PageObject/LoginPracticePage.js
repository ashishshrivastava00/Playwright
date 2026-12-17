class LoginPracticePage {
  constructor(page) {
    this.page = page;
    this.username = page.getByRole('textbox', { name: 'Username:' });
    this.password = page.getByRole('textbox', { name: 'Password:' });
    this.termsCheckbox = page.getByRole('checkbox', {
      name: 'I Agree to the terms and conditions',
    });
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
  }

  async goTo() {
    // Step 1: Open the practice login page.
    await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  }

  async login(username, password) {
    // Step 2: Enter the username and password.
    await this.username.fill(username);
    await this.password.fill(password);

    // Step 3: Accept the terms and submit the login form.
    await this.termsCheckbox.check();
    await this.signInButton.click();
  }
}

module.exports = { LoginPracticePage };
